import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const indexPhpHandler = new Hono()
  .get(
    '/index.php/apps/theming/theme/:themeId.css',
    sValidator('param', v.object({ themeId: v.string() })),
    sValidator(
      'query',
      v.object({
        plain: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        withCustomCss: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/index.php/apps/theming/image/:key',
    sValidator('param', v.object({ key: v.string() })),
    sValidator(
      'query',
      v.object({
        useSvg: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/index.php/apps/theming/manifest/:app',
    sValidator('param', v.object({ app: v.optional(v.string(), 'core') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/index.php/apps/theming/favicon/:app',
    sValidator('param', v.object({ app: v.optional(v.string(), 'core') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/index.php/apps/theming/icon/:app',
    sValidator('param', v.object({ app: v.optional(v.string(), 'core') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/index.php/apps/theming/img/:app/:image',
    sValidator('param', v.object({ app: v.string(), image: v.pipe(v.string(), v.regex(/^.+$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/index.php/apps/theming/background',
    sValidator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/index.php/apps/theming/background/:type',
    sValidator('param', v.object({ type: v.string() })),
    sValidator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        value: v.pipe(v.optional(v.string(), ''), v.description('Path of the background image')),
        color: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('Color for the background'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/index.php/apps/theming/background/custom',
    sValidator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
