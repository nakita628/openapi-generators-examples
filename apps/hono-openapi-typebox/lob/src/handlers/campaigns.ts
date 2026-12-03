import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  MetadataSchema,
  ResourceDescriptionSchema,
  PrintSpeedSchema,
  CmpScheduleTypeSchema,
  CmpUseTypeSchema,
  CampaignWritableSchema,
  CmpIdSchema,
  CampaignUpdatableSchema,
  AllCampaignsResponse,
  CampaignsErrorResponse,
  CampaignDeletedResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const campaignsHandler = new Hono()
  .get(
    '/campaigns',
    describeRoute({
      operationId: 'campaigns_list',
      summary: 'List',
      description:
        'Returns a list of your campaigns. The campaigns are returned sorted by creation date, with the most recently created campaigns appearing first.',
      tags: ['Campaigns'],
      responses: { '200': AllCampaignsResponse },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/campaigns',
    describeRoute({
      operationId: 'campaign_create',
      summary: 'Create',
      description:
        'Creates a new campaign with the provided properties. See how to launch your first campaign [here](https://help.lob.com/print-and-mail/building-a-mail-strategy/campaign-or-triggered-sends/launch-your-first-campaign).',
      tags: ['Campaigns'],
      responses: {
        '200': {
          description: 'Campaign created successfully',
          content: { $ref: '#/components/mediaTypes/campaign' },
        },
        default: CampaignsErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-lang-output': Type.Optional(
            Type.Union([Type.Literal('native'), Type.Literal('match')]),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CampaignWritableSchema)),
    validator(
      'form',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/campaigns/:cmp_id',
    describeRoute({
      operationId: 'campaign_retrieve',
      summary: 'Retrieve',
      description:
        'Retrieves the details of an existing campaign. You need only supply the unique campaign identifier that was returned upon campaign creation.',
      tags: ['Campaigns'],
      responses: {
        '200': {
          description: 'Returns a campaign object',
          content: { $ref: '#/components/mediaTypes/campaign' },
        },
        default: CampaignsErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ cmp_id: CmpIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/campaigns/:cmp_id',
    describeRoute({
      operationId: 'campaign_delete',
      summary: 'Delete',
      description:
        "Delete an existing campaign. You need only supply the unique identifier that was returned upon campaign creation. Deleting a campaign also deletes any associated mail pieces that have been created but not sent. A campaign's `send_date` matches its associated mail pieces' `send_date`s.",
      tags: ['Campaigns'],
      responses: { '200': CampaignDeletedResponse, default: CampaignsErrorResponse },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ cmp_id: CmpIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/campaigns/:cmp_id',
    describeRoute({
      operationId: 'campaign_update',
      summary: 'Update',
      description:
        'Update the details of an existing campaign. You need only supply the unique identifier that was returned upon campaign creation.',
      tags: ['Campaigns'],
      responses: {
        '200': {
          description: 'Returns a campaign object',
          content: { $ref: '#/components/mediaTypes/campaign' },
        },
        default: CampaignsErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ cmp_id: CmpIdSchema }))),
    validator('json', toStandardSchemaV1(CampaignUpdatableSchema)),
    validator(
      'form',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/campaigns/:cmp_id/send',
    describeRoute({
      operationId: 'campaign_send',
      summary: 'Send Campaign',
      description:
        'Sends a campaign. You need only supply the unique campaign identifier that was returned upon campaign creation.',
      tags: ['Campaigns'],
      responses: {
        '200': {
          description: 'Returns a campaign object',
          content: { $ref: '#/components/mediaTypes/campaign' },
        },
        default: CampaignsErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ cmp_id: CmpIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
