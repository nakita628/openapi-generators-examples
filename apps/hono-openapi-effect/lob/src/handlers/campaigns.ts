import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  MetadataSchema,
  ResourceDescriptionSchema,
  CmpScheduleTypeSchema,
  CmpUseTypeSchema,
  CampaignWritableSchema,
  CmpIdSchema,
  CampaignUpdatableSchema,
  AllCampaignsResponse,
  CampaignsErrorResponse,
  CampaignDeletedResponse,
} from '../components'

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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [10] }),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'before/after': Schema.optionalKey(
            Schema.Struct({
              before: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                }),
              ),
              after: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                }),
              ),
            }).check(
              Schema.makeFilter((input) =>
                Schema.is(Schema.Union([Schema.Unknown, Schema.Unknown]))(input),
              ),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-lang-output': Schema.optionalKey(Schema.Literals(['native', 'match'])),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CampaignWritableSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          billing_group_id: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isPattern(/^bg_[a-zA-Z0-9]+$/))).annotate({
              description: 'Unique identifier prefixed with `bg_`.',
            }),
          ),
          name: Schema.String.annotate({ description: 'Name of the campaign.' }),
          description: Schema.optionalKey(ResourceDescriptionSchema),
          schedule_type: CmpScheduleTypeSchema,
          target_delivery_date: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'If `schedule_type` is `target_delivery_date`, provide a targeted delivery date for mail pieces in this campaign.',
            }),
          ),
          send_date: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'If `schedule_type` is `scheduled_send_date`, provide a date to send this campaign.',
            }),
          ),
          cancel_window_campaign_minutes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ).annotate({
              description: 'A window, in minutes, within which the campaign can be canceled.',
            }),
          ),
          metadata: Schema.optionalKey(MetadataSchema),
          use_type: CmpUseTypeSchema,
          auto_cancel_if_ncoa: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  'Whether or not a mail piece should be automatically canceled and not sent if the address is updated via NCOA.',
              }),
          ),
          print_speed: Schema.NullOr(Schema.Literal('core'))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('core')))
            .annotate({
              description:
                'A string designating the mail speed type:\n* `core` - 2 production business days\n',
            }),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ cmp_id: CmpIdSchema }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ cmp_id: CmpIdSchema }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ cmp_id: CmpIdSchema }))),
    validator('json', Schema.toStandardSchemaV1(CampaignUpdatableSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(ResourceDescriptionSchema),
          schedule_type: Schema.optionalKey(CmpScheduleTypeSchema),
          target_delivery_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'If `schedule_type` is `target_delivery_date`, provide a targeted delivery date for mail pieces in this campaign.',
            }),
          ),
          send_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'If `schedule_type` is `scheduled_send_date`, provide a date to send this campaign.',
            }),
          ),
          cancel_window_campaign_minutes: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({
                description: 'A window, in minutes, within which the campaign can be canceled.',
              }),
          ),
          metadata: Schema.optionalKey(MetadataSchema),
          is_draft: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  'Whether or not the campaign is still a draft. Can either be excluded or `false`.',
              }),
          ),
          use_type: Schema.optionalKey(CmpUseTypeSchema),
          auto_cancel_if_ncoa: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  'Whether or not a mail piece should be automatically canceled and not sent if the address is updated via NCOA.',
              }),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ cmp_id: CmpIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
