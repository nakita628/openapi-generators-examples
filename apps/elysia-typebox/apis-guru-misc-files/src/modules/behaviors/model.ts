import { t, type UnwrapSchema } from 'elysia'
import { BehaviorEntitySchema } from '../../components/schemas'

export const BehaviorsModel = {
  GetBehaviorsQuery: t.Object({
    cursor: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort_by: t.Optional(t.ObjectString({})),
    filter: t.Optional(t.ObjectString({})),
    filter_gt: t.Optional(t.ObjectString({})),
    filter_gteq: t.Optional(t.ObjectString({})),
    filter_like: t.Optional(t.ObjectString({})),
    filter_lt: t.Optional(t.ObjectString({})),
    filter_lteq: t.Optional(t.ObjectString({})),
    behavior: t.Optional(t.String()),
  }),
  GetBehaviorsResponse200: t.Array(BehaviorEntitySchema),
  PostBehaviorsBody: t.Form({
    attachment_file: t.Optional(
      t.File({
        description:
          'Certain behaviors may require a file, for instance, the "watermark" behavior requires a watermark image',
      }),
    ),
    behavior: t.String({ example: 'webhook', description: 'Behavior type.' }),
    description: t.Optional(
      t.String({ example: 'example', description: 'Description for this behavior.' }),
    ),
    name: t.Optional(t.String({ example: 'example', description: 'Name for this behavior.' })),
    path: t.String({ description: 'Folder behaviors path.' }),
    value: t.Optional(
      t.String({
        example: '{"method": "GET"}',
        description:
          'The value of the folder behavior.  Can be a integer, array, or hash depending on the type of folder behavior. See The Behavior Types section for example values for each type of behavior.',
      }),
    ),
  }),
  BehaviorListForPathParams: t.Object({ path: t.String() }),
  BehaviorListForPathQuery: t.Object({
    cursor: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort_by: t.Optional(t.ObjectString({})),
    filter: t.Optional(t.ObjectString({})),
    filter_gt: t.Optional(t.ObjectString({})),
    filter_gteq: t.Optional(t.ObjectString({})),
    filter_like: t.Optional(t.ObjectString({})),
    filter_lt: t.Optional(t.ObjectString({})),
    filter_lteq: t.Optional(t.ObjectString({})),
    recursive: t.Optional(t.String()),
    behavior: t.Optional(t.String()),
  }),
  BehaviorListForPathResponse200: t.Array(BehaviorEntitySchema),
  PostBehaviorsWebhookTestBody: t.Form({
    action: t.Optional(t.String({ example: 'test', description: 'action for test body' })),
    body: t.Optional(
      t.Form(
        {},
        { example: { 'test-param': 'testvalue' }, description: 'Additional body parameters.' },
      ),
    ),
    encoding: t.Optional(
      t.String({
        example: 'RAW',
        description: 'HTTP encoding method.  Can be JSON, XML, or RAW (form data).',
      }),
    ),
    headers: t.Optional(
      t.Form(
        {},
        { example: { 'x-test-header': 'testvalue' }, description: 'Additional request headers.' },
      ),
    ),
    method: t.Optional(t.String({ example: 'GET', description: 'HTTP method(GET or POST).' })),
    url: t.String({
      example: 'https://www.site.com/...',
      description: 'URL for testing the webhook.',
    }),
  }),
  GetBehaviorsIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  DeleteBehaviorsIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  PatchBehaviorsIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  PatchBehaviorsIdBody: t.Form({
    attachment_delete: t.Optional(
      t.BooleanString({ description: 'If true, will delete the file stored in attachment' }),
    ),
    attachment_file: t.Optional(
      t.File({
        description:
          'Certain behaviors may require a file, for instance, the "watermark" behavior requires a watermark image',
      }),
    ),
    behavior: t.Optional(t.String({ example: 'webhook', description: 'Behavior type.' })),
    description: t.Optional(
      t.String({ example: 'example', description: 'Description for this behavior.' }),
    ),
    name: t.Optional(t.String({ example: 'example', description: 'Name for this behavior.' })),
    path: t.Optional(t.String({ description: 'Folder behaviors path.' })),
    value: t.Optional(
      t.String({
        example: '{"method": "GET"}',
        description:
          'The value of the folder behavior.  Can be a integer, array, or hash depending on the type of folder behavior. See The Behavior Types section for example values for each type of behavior.',
      }),
    ),
  }),
} as const

export type BehaviorsModel = {
  [k in keyof typeof BehaviorsModel]: UnwrapSchema<(typeof BehaviorsModel)[k]>
}
