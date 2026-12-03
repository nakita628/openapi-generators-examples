import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const ocsHandler = new Hono()
  .post(
    '/ocs/v2.php/apps/app_api/api/v1/log',
    sValidator(
      'header',
      z.object({
        'ex-app-id': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    sValidator(
      'json',
      z.object({
        level: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'Log level (0 - debug, 1 - info, 2 - warning, 3 - error, 4 - fatal)',
          }),
        message: z.string().meta({ description: 'Message to log' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/app_api/api/v1/users',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/app_api/apps/status/:appId',
    sValidator('param', z.object({ appId: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        progress: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Initialization progress in percent (0-100)' }),
        error: z
          .string()
          .default('')
          .meta({ description: 'Error message in case the initialization failed' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/app_api/ex-app/status',
    sValidator(
      'header',
      z.object({
        'ex-app-id': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    sValidator(
      'json',
      z.object({
        progress: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Initialization progress in percent (0-100)' }),
        error: z
          .string()
          .default('')
          .meta({ description: 'Error message in case the initialization failed' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/app_api/ex-app/state',
    sValidator(
      'header',
      z.object({
        'ex-app-id': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/app_api/api/v1/info/nextcloud_url/absolute',
    sValidator('query', z.object({ url: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/app_api/api/v1/ex-app/config',
    sValidator(
      'header',
      z.object({
        'ex-app-id': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    sValidator(
      'json',
      z.object({
        configKey: z.string().meta({ description: 'Configuration key' }),
        configValue: z.object({}).meta({ description: 'Configuration value' }),
        sensitive: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .default(null)
          .meta({
            description:
              'Whether the value is sensitive and should be stored encrypted (1) or not (0)',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/app_api/api/v1/ex-app/config',
    sValidator(
      'query',
      z.object({
        'configKeys[]': z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'ex-app-id': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/app_api/api/v1/ex-app/config/get-values',
    sValidator(
      'header',
      z.object({
        'ex-app-id': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    sValidator(
      'json',
      z.object({
        configKeys: z.array(z.string()).meta({ description: 'Configuration keys to retrieve' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/app_api/api/v1/ex-app/preference',
    sValidator(
      'header',
      z.object({
        'ex-app-id': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    sValidator(
      'json',
      z.object({
        configKey: z.string().meta({ description: 'Preference key' }),
        configValue: z.object({}).meta({ description: 'Preference value' }),
        sensitive: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .default(null)
          .meta({
            description:
              'Whether the value is sensitive and should be stored encrypted (1) or not (0)',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/app_api/api/v1/ex-app/preference',
    sValidator(
      'query',
      z.object({
        'configKeys[]': z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'ex-app-id': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/app_api/api/v1/ex-app/preference/get-values',
    sValidator(
      'header',
      z.object({
        'ex-app-id': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    sValidator(
      'json',
      z.object({
        configKeys: z.array(z.string()).meta({ description: 'Preference keys to retrieve' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/app_api/api/v1/notification',
    sValidator(
      'header',
      z.object({
        'ex-app-id': z.string().exactOptional(),
        'authorization-app-api': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    sValidator(
      'json',
      z.object({
        params: z.record(z.string(), z.object({})).meta({ description: 'Notification parameters' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/app_api/api/v1/occ_command',
    sValidator('query', z.object({ name: z.string() })),
    sValidator(
      'header',
      z.object({
        'ex-app-id': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/app_api/api/v1/occ_command',
    sValidator(
      'header',
      z.object({
        'ex-app-id': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    sValidator(
      'json',
      z.object({
        name: z.string().meta({ description: 'Name of the command' }),
        description: z.string().meta({ description: 'Description of the command' }),
        execute_handler: z
          .string()
          .meta({ description: 'Handler route called when the command is executed' }),
        hidden: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .meta({
            description: 'Whether the command is hidden from the command list (1) or not (0)',
          })
          .exactOptional(),
        arguments: z
          .array(z.object({}))
          .default([])
          .meta({ description: 'Command argument definitions' })
          .exactOptional(),
        options: z
          .array(z.object({}))
          .default([])
          .meta({ description: 'Command option definitions' })
          .exactOptional(),
        usages: z
          .array(z.object({}))
          .default([])
          .meta({ description: 'Example usages of the command' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/app_api/api/v1/occ_command',
    sValidator('query', z.object({ name: z.string() })),
    sValidator(
      'header',
      z.object({
        'ex-app-id': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/app_api/api/v1/talk_bot',
    sValidator(
      'header',
      z.object({
        'ex-app-id': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    sValidator(
      'json',
      z.object({
        name: z.string().meta({ description: 'Bot display name' }),
        route: z.string().meta({ description: 'ExApp route that receives bot messages' }),
        description: z.string().meta({ description: 'Description of the bot' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/app_api/api/v1/talk_bot',
    sValidator('query', z.object({ route: z.string() })),
    sValidator(
      'header',
      z.object({
        'ex-app-id': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/app_api/api/v1/talk_proxy/:appId/:route',
    sValidator('param', z.object({ appId: z.string(), route: z.string().regex(/^.+$/) })),
    sValidator(
      'header',
      z.object({
        'x-nextcloud-talk-random': z.string().exactOptional(),
        'x-nextcloud-talk-signature': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/app_api/api/v1/ui/files-actions-menu',
    sValidator('query', z.object({ name: z.string() })),
    sValidator(
      'header',
      z.object({
        'ex-app-id': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/app_api/api/v1/ui/files-actions-menu',
    sValidator(
      'header',
      z.object({
        'ex-app-id': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    sValidator(
      'json',
      z.object({
        name: z.string().meta({ description: 'Unique name of the action' }),
        displayName: z.string().meta({ description: 'Human-readable display name' }),
        actionHandler: z
          .string()
          .meta({ description: 'Handler route called when the action is triggered' }),
        icon: z
          .string()
          .default('')
          .meta({ description: 'Icon to display next to the action' })
          .exactOptional(),
        mime: z
          .string()
          .default('file')
          .meta({ description: 'Mimetype the action applies to' })
          .exactOptional(),
        permissions: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(31n)
          .meta({ description: 'Required permissions on the file' })
          .exactOptional(),
        order: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .meta({ description: 'Ordering of the action in the menu' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/app_api/api/v1/ui/files-actions-menu',
    sValidator('query', z.object({ name: z.string() })),
    sValidator(
      'header',
      z.object({
        'ex-app-id': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/app_api/api/v2/ui/files-actions-menu',
    sValidator(
      'header',
      z.object({
        'ex-app-id': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    sValidator(
      'json',
      z.object({
        name: z.string().meta({ description: 'Unique name of the action' }),
        displayName: z.string().meta({ description: 'Human-readable display name' }),
        actionHandler: z
          .string()
          .meta({ description: 'Handler route called when the action is triggered' }),
        icon: z
          .string()
          .default('')
          .meta({ description: 'Icon to display next to the action' })
          .exactOptional(),
        mime: z
          .string()
          .default('file')
          .meta({ description: 'Mimetype the action applies to' })
          .exactOptional(),
        permissions: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(31n)
          .meta({ description: 'Required permissions on the file' })
          .exactOptional(),
        order: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .meta({ description: 'Ordering of the action in the menu' })
          .exactOptional(),
        defaultAction: z
          .string()
          .default('')
          .meta({
            description: "Whether this is the default action: one of '', 'default' or 'hidden'",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/app_api/api/v1/ui/top-menu',
    sValidator('query', z.object({ name: z.string() })),
    sValidator(
      'header',
      z.object({
        'ex-app-id': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/app_api/api/v1/ui/top-menu',
    sValidator(
      'header',
      z.object({
        'ex-app-id': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    sValidator(
      'json',
      z.object({
        name: z.string().meta({ description: 'Unique name of the menu entry' }),
        displayName: z.string().meta({ description: 'Human-readable display name' }),
        icon: z
          .string()
          .default('')
          .meta({ description: 'Icon to display for the menu entry' })
          .exactOptional(),
        adminRequired: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .meta({
            description: 'Whether the entry is only visible to admins (1) or to everyone (0)',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/app_api/api/v1/ui/top-menu',
    sValidator('query', z.object({ name: z.string() })),
    sValidator(
      'header',
      z.object({
        'ex-app-id': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/app_api/api/v1/ui/initial-state',
    sValidator('query', z.object({ type: z.string(), name: z.string(), key: z.string() })),
    sValidator(
      'header',
      z.object({
        'ex-app-id': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/app_api/api/v1/ui/initial-state',
    sValidator(
      'header',
      z.object({
        'ex-app-id': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    sValidator(
      'json',
      z.object({
        type: z.string().meta({ description: 'Page type the initial state belongs to' }),
        name: z.string().meta({ description: 'Name of the page' }),
        key: z.string().meta({ description: 'Initial state key' }),
        value: z.record(z.string(), z.object({})).meta({ description: 'Initial state value' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/app_api/api/v1/ui/initial-state',
    sValidator('query', z.object({ type: z.string(), name: z.string(), key: z.string() })),
    sValidator(
      'header',
      z.object({
        'ex-app-id': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/app_api/api/v1/ui/script',
    sValidator('query', z.object({ type: z.string(), name: z.string(), path: z.string() })),
    sValidator(
      'header',
      z.object({
        'ex-app-id': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/app_api/api/v1/ui/script',
    sValidator(
      'header',
      z.object({
        'ex-app-id': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    sValidator(
      'json',
      z.object({
        type: z.string().meta({ description: 'Page type the script belongs to' }),
        name: z.string().meta({ description: 'Name of the page' }),
        path: z.string().meta({ description: 'Path to the script file inside the ExApp' }),
        afterAppId: z
          .string()
          .default('')
          .meta({ description: 'Load the script after the script of this app' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/app_api/api/v1/ui/script',
    sValidator('query', z.object({ type: z.string(), name: z.string(), path: z.string() })),
    sValidator(
      'header',
      z.object({
        'ex-app-id': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/app_api/api/v1/ui/style',
    sValidator('query', z.object({ type: z.string(), name: z.string(), path: z.string() })),
    sValidator(
      'header',
      z.object({
        'ex-app-id': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/app_api/api/v1/ui/style',
    sValidator(
      'header',
      z.object({
        'ex-app-id': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    sValidator(
      'json',
      z.object({
        type: z.string().meta({ description: 'Page type the style belongs to' }),
        name: z.string().meta({ description: 'Name of the page' }),
        path: z.string().meta({ description: 'Path to the style file inside the ExApp' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/app_api/api/v1/ui/style',
    sValidator('query', z.object({ type: z.string(), name: z.string(), path: z.string() })),
    sValidator(
      'header',
      z.object({
        'ex-app-id': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/app_api/api/v1/ui/settings',
    sValidator('query', z.object({ formId: z.string() })),
    sValidator(
      'header',
      z.object({
        'ex-app-id': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/app_api/api/v1/ui/settings',
    sValidator(
      'header',
      z.object({
        'ex-app-id': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    sValidator(
      'json',
      z.object({
        formScheme: z
          .record(z.string(), z.object({}))
          .meta({ description: 'Declarative settings form scheme' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/app_api/api/v1/ui/settings',
    sValidator('query', z.object({ formId: z.string() })),
    sValidator(
      'header',
      z.object({
        'ex-app-id': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/app_api/api/v1/ai_provider/task_processing',
    sValidator('query', z.object({ name: z.string() })),
    sValidator(
      'header',
      z.object({
        'ex-app-id': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/app_api/api/v1/ai_provider/task_processing',
    sValidator(
      'header',
      z.object({
        'ex-app-id': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    sValidator(
      'json',
      z.object({
        provider: z
          .record(z.string(), z.object({}))
          .meta({ description: 'Task Processing provider definition' }),
        customTaskType: z
          .record(z.string(), z.object({}))
          .nullable()
          .meta({ description: 'Custom task type definition, or null' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/app_api/api/v1/ai_provider/task_processing',
    sValidator('query', z.object({ name: z.string() })),
    sValidator(
      'header',
      z.object({
        'ex-app-id': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/app_api/api/v1/setup_check',
    sValidator(
      'header',
      z.object({
        'ex-app-id': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/app_api/api/v1/setup_check',
    sValidator(
      'header',
      z.object({
        'ex-app-id': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
