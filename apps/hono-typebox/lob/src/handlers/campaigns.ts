import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  MetadataSchema,
  ResourceDescriptionSchema,
  PrintSpeedSchema,
  CmpScheduleTypeSchema,
  CmpUseTypeSchema,
  CampaignWritableSchema,
  CmpIdSchema,
  CampaignUpdatableSchema,
} from '../components'

export const campaignsHandler = new Hono()
  .get(
    '/campaigns',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        include: Type.Optional(Type.Array(Type.String())),
        'before/after': Type.Optional(
          Type.Intersect([
            Type.Object({
              before: Type.Optional(
                Type.String({
                  description:
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                }),
              ),
              after: Type.Optional(
                Type.String({
                  description:
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                }),
              ),
            }),
            Type.Union([Type.Any(), Type.Any()]),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/campaigns',
    tbValidator(
      'header',
      Type.Object({
        'x-lang-output': Type.Optional(Type.Union([Type.Literal('native'), Type.Literal('match')])),
      }),
    ),
    tbValidator('json', CampaignWritableSchema),
    tbValidator(
      'form',
      Type.Object({
        billing_group_id: Type.Optional(
          Type.Union([
            Type.String({
              pattern: '^bg_[a-zA-Z0-9]+$',
              description: 'Unique identifier prefixed with `bg_`.',
            }),
            Type.Null(),
          ]),
        ),
        name: Type.String({ description: 'Name of the campaign.' }),
        description: Type.Optional(ResourceDescriptionSchema),
        schedule_type: CmpScheduleTypeSchema,
        target_delivery_date: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description:
                'If `schedule_type` is `target_delivery_date`, provide a targeted delivery date for mail pieces in this campaign.',
            }),
            Type.Null(),
          ]),
        ),
        send_date: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description:
                'If `schedule_type` is `scheduled_send_date`, provide a date to send this campaign.',
            }),
            Type.Null(),
          ]),
        ),
        cancel_window_campaign_minutes: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        metadata: Type.Optional(MetadataSchema),
        use_type: CmpUseTypeSchema,
        auto_cancel_if_ncoa: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        print_speed: Type.Optional(PrintSpeedSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/campaigns/:cmp_id', tbValidator('param', Type.Object({ cmp_id: CmpIdSchema })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/campaigns/:cmp_id',
    tbValidator('param', Type.Object({ cmp_id: CmpIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/campaigns/:cmp_id',
    tbValidator('param', Type.Object({ cmp_id: CmpIdSchema })),
    tbValidator('json', CampaignUpdatableSchema),
    tbValidator(
      'form',
      Type.Object({
        name: Type.Optional(Type.String()),
        description: Type.Optional(ResourceDescriptionSchema),
        schedule_type: Type.Optional(CmpScheduleTypeSchema),
        target_delivery_date: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'If `schedule_type` is `target_delivery_date`, provide a targeted delivery date for mail pieces in this campaign.',
          }),
        ),
        send_date: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'If `schedule_type` is `scheduled_send_date`, provide a date to send this campaign.',
          }),
        ),
        cancel_window_campaign_minutes: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        metadata: Type.Optional(MetadataSchema),
        is_draft: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        use_type: Type.Optional(CmpUseTypeSchema),
        auto_cancel_if_ncoa: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/campaigns/:cmp_id/send',
    tbValidator('param', Type.Object({ cmp_id: CmpIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
