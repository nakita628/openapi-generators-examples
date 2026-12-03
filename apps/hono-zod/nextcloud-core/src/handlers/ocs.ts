import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const ocsHandler = new Hono()
  .get(
    '/ocs/v2.php/core/getapppassword',
    sValidator(
      'header',
      z.object({
        'user-agent': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/core/apppassword',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/core/apppassword/rotate',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/core/apppassword/confirm',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({ password: z.string().min(1).meta({ description: 'The password of the user' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/core/getapppassword-onetime',
    sValidator(
      'header',
      z.object({
        'user-agent': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/core/autocomplete/get',
    sValidator(
      'query',
      z.object({
        search: z.string(),
        itemType: z.string().nullable().exactOptional(),
        itemId: z.string().nullable().exactOptional(),
        sorter: z.string().nullable().default(null).exactOptional(),
        'shareTypes[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.coerce.bigint().pipe(z.int64().min(0n))),
          )
          .default([])
          .exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n)).default(10n).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64().min(0n)).default(0n).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/collaboration/resources/collections/:collectionId',
    sValidator('param', z.object({ collectionId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/collaboration/resources/collections/:collectionId',
    sValidator('param', z.object({ collectionId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator('json', z.object({ collectionName: z.string().meta({ description: 'New name' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/collaboration/resources/collections/:collectionId',
    sValidator('param', z.object({ collectionId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        resourceType: z.string().meta({ description: 'Name of the resource' }),
        resourceId: z.string().meta({ description: 'ID of the resource' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/collaboration/resources/collections/:collectionId',
    sValidator('param', z.object({ collectionId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ resourceType: z.string(), resourceId: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/collaboration/resources/collections/search/:filter',
    sValidator('param', z.object({ filter: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/collaboration/resources/:resourceType/:resourceId',
    sValidator('param', z.object({ resourceType: z.string(), resourceId: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/collaboration/resources/:baseResourceType/:baseResourceId',
    sValidator('param', z.object({ baseResourceType: z.string(), baseResourceId: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({ name: z.string().meta({ description: 'Name of the collection' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/hovercard/v1/:userId',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/core/navigation/apps',
    sValidator('query', z.object({ absolute: z.stringbool().default(false).exactOptional() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/core/navigation/settings',
    sValidator('query', z.object({ absolute: z.stringbool().default(false).exactOptional() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/cloud/capabilities',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/profile/:targetUserId',
    sValidator('param', z.object({ targetUserId: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/profile/:targetUserId',
    sValidator('param', z.object({ targetUserId: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        paramId: z.string().meta({ description: 'ID of the parameter' }),
        visibility: z.string().meta({ description: 'New visibility' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/references/extract',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        text: z.string().meta({ description: 'Text to extract from' }),
        resolve: z
          .boolean()
          .default(false)
          .meta({ description: 'Resolve the references' })
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(1n)
          .meta({ description: 'Maximum amount of references to extract' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/references/extractPublic',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        text: z.string().meta({ description: 'Text to extract from' }),
        sharingToken: z.string().meta({ description: 'Token of the public share' }),
        resolve: z
          .boolean()
          .default(false)
          .meta({ description: 'Resolve the references' })
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(1n)
          .meta({ description: 'Maximum amount of references to extract, limited to 15' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/references/resolve',
    sValidator('query', z.object({ reference: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/references/resolve',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        references: z.array(z.string()).meta({ description: 'References to resolve' }),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(1n)
          .meta({ description: 'Maximum amount of references to resolve' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/references/resolvePublic',
    sValidator('query', z.object({ reference: z.string(), sharingToken: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/references/resolvePublic',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        references: z.array(z.string()).meta({ description: 'References to resolve' }),
        sharingToken: z.string().meta({ description: 'Token of the public share' }),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(1n)
          .meta({ description: 'Maximum amount of references to resolve, limited to 15' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/references/providers',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/references/provider/:providerId',
    sValidator('param', z.object({ providerId: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        timestamp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .default(null)
          .meta({ description: 'Timestamp of the last usage' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/taskprocessing/tasktypes',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/taskprocessing/schedule',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        input: z.record(z.string(), z.object({})).meta({ description: "Task's input parameters" }),
        type: z.string().meta({ description: 'Type of the task' }),
        appId: z.string().meta({ description: 'ID of the app that will execute the task' }),
        customId: z
          .string()
          .default('')
          .meta({ description: 'An arbitrary identifier for the task' })
          .exactOptional(),
        webhookUri: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'URI to be requested when the task finishes' })
          .exactOptional(),
        webhookMethod: z
          .string()
          .nullable()
          .default(null)
          .meta({
            description:
              'Method used for the webhook request (HTTP:GET, HTTP:POST, HTTP:PUT, HTTP:DELETE or AppAPI:APP_ID:GET, AppAPI:APP_ID:POST...)',
          })
          .exactOptional(),
        includeWatermark: z
          .boolean()
          .default(true)
          .meta({ description: 'Whether to include a watermark in the output file or not' })
          .exactOptional(),
        preferStreaming: z
          .boolean()
          .default(false)
          .meta({
            description: 'Whether to prefer getting a progressive output from the provider or not',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/taskprocessing/task/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/taskprocessing/task/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/taskprocessing/tasks/app/:appId',
    sValidator('param', z.object({ appId: z.string() })),
    sValidator(
      'query',
      z.object({ customId: z.string().nullable().default(null).exactOptional() }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/taskprocessing/tasks',
    sValidator(
      'query',
      z.object({
        taskType: z.string().nullable().exactOptional(),
        customId: z.string().nullable().default(null).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/taskprocessing/tasks/:taskId/file/:fileId',
    sValidator(
      'param',
      z.object({
        taskId: z.coerce.bigint().pipe(z.int64()),
        fileId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/taskprocessing/tasks/:taskId/cancel',
    sValidator('param', z.object({ taskId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/taskprocessing/tasks/:taskId/queue_position',
    sValidator('param', z.object({ taskId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/teams/:teamId/resources',
    sValidator('param', z.object({ teamId: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/teams/resources/:providerId/:resourceId',
    sValidator('param', z.object({ providerId: z.string(), resourceId: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/textprocessing/tasktypes',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/textprocessing/schedule',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        input: z.string().meta({ description: 'Input text' }),
        type: z.string().meta({ description: 'Type of the task' }),
        appId: z.string().meta({ description: 'ID of the app that will execute the task' }),
        identifier: z
          .string()
          .default('')
          .meta({ description: 'An arbitrary identifier for the task' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/textprocessing/task/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/textprocessing/task/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/textprocessing/tasks/app/:appId',
    sValidator('param', z.object({ appId: z.string() })),
    sValidator(
      'query',
      z.object({ identifier: z.string().nullable().default(null).exactOptional() }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/text2image/is_available',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/text2image/schedule',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        input: z.string().meta({ description: 'Input text' }),
        appId: z.string().meta({ description: 'ID of the app that will execute the task' }),
        identifier: z
          .string()
          .default('')
          .meta({ description: 'An arbitrary identifier for the task' })
          .exactOptional(),
        numberOfImages: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(8n)
          .meta({ description: 'The number of images to generate' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/text2image/task/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/text2image/task/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/text2image/task/:id/image/:index',
    sValidator(
      'param',
      z.object({ id: z.coerce.bigint().pipe(z.int64()), index: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/text2image/tasks/app/:appId',
    sValidator('param', z.object({ appId: z.string() })),
    sValidator(
      'query',
      z.object({ identifier: z.string().nullable().default(null).exactOptional() }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/translation/languages',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/translation/translate',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        text: z.string().meta({ description: 'Text to be translated' }),
        fromLanguage: z
          .string()
          .nullable()
          .meta({ description: 'Language to translate from' })
          .exactOptional(),
        toLanguage: z.string().meta({ description: 'Language to translate to' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/search/providers',
    sValidator('query', z.object({ from: z.string().default('').exactOptional() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/search/providers/:providerId/search',
    sValidator('param', z.object({ providerId: z.string() })),
    sValidator(
      'query',
      z.object({
        term: z.string().default('').exactOptional(),
        sortOrder: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce.bigint().pipe(z.int64()).nullable().default(null),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce.bigint().pipe(z.int64()).nullable().default(null),
          )
          .exactOptional(),
        cursor: z
          .union([z.coerce.bigint().pipe(z.int64()), z.string()])
          .nullable()
          .default(null)
          .exactOptional(),
        from: z.string().default('').exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/taskprocessing/tasks_consumer/tasktypes',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/taskprocessing/tasks_consumer/schedule',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        input: z.record(z.string(), z.object({})).meta({ description: "Task's input parameters" }),
        type: z.string().meta({ description: 'Type of the task' }),
        appId: z.string().meta({ description: 'ID of the app that will execute the task' }),
        customId: z
          .string()
          .default('')
          .meta({ description: 'An arbitrary identifier for the task' })
          .exactOptional(),
        webhookUri: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'URI to be requested when the task finishes' })
          .exactOptional(),
        webhookMethod: z
          .string()
          .nullable()
          .default(null)
          .meta({
            description:
              'Method used for the webhook request (HTTP:GET, HTTP:POST, HTTP:PUT, HTTP:DELETE or AppAPI:APP_ID:GET, AppAPI:APP_ID:POST...)',
          })
          .exactOptional(),
        includeWatermark: z
          .boolean()
          .default(true)
          .meta({ description: 'Whether to include a watermark in the output file or not' })
          .exactOptional(),
        preferStreaming: z
          .boolean()
          .default(false)
          .meta({
            description: 'Whether to prefer getting a progressive output from the provider or not',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/taskprocessing/tasks_consumer/task/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/taskprocessing/tasks_consumer/task/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/taskprocessing/tasks_provider/:taskId/file/:fileId',
    sValidator(
      'param',
      z.object({
        taskId: z.coerce.bigint().pipe(z.int64()),
        fileId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/taskprocessing/tasks_provider/:taskId/file',
    sValidator('param', z.object({ taskId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/taskprocessing/tasks_provider/:taskId/progress',
    sValidator('param', z.object({ taskId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator('json', z.object({ progress: z.number().meta({ description: 'The progress' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/taskprocessing/tasks_provider/:taskId/result',
    sValidator('param', z.object({ taskId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        output: z
          .record(z.string(), z.object({}))
          .nullable()
          .default(null)
          .meta({ description: 'The resulting task output, files are represented by their IDs' })
          .exactOptional(),
        errorMessage: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'An error message if the task failed' })
          .exactOptional(),
        userFacingErrorMessage: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'An error message that will be shown to the user' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/taskprocessing/tasks_provider/:taskId/stream-result',
    sValidator('param', z.object({ taskId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        output: z
          .record(z.string(), z.object({}))
          .meta({
            description: 'The intermediate task output, files are represented by their IDs',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/taskprocessing/tasks_consumer/tasks/:taskId/cancel',
    sValidator('param', z.object({ taskId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/taskprocessing/tasks_provider/next',
    sValidator(
      'query',
      z.object({
        'providerIds[]': z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        'taskTypeIds[]': z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/taskprocessing/tasks_provider/next_batch',
    sValidator(
      'query',
      z.object({
        'providerIds[]': z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        'taskTypeIds[]': z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        numberOfTasks: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/taskprocessing/queue_stats',
    sValidator(
      'query',
      z.object({
        'taskTypeIds[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default([])
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/twofactor/state',
    sValidator('query', z.object({ user: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/twofactor/enable',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        user: z.string().meta({ description: 'system user identifier' }),
        providers: z
          .array(z.string())
          .default([])
          .meta({ description: 'collection of TFA provider ids' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/twofactor/disable',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        user: z.string().meta({ description: 'system user identifier' }),
        providers: z
          .array(z.string())
          .default([])
          .meta({ description: 'collection of TFA provider ids' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
