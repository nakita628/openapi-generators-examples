import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TemplateFieldSchema } from '../components'

export const ocsHandler = new Hono()
  .get(
    '/ocs/v2.php/apps/files/api/v1/directEditing',
    sValidator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/files/api/v1/directEditing/templates/:editorId/:creatorId',
    sValidator(
      'param',
      type({
        editorId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        creatorId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/files/api/v1/directEditing/open',
    sValidator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'json',
      type({
        path: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Path of the file'),
        'editorId?': type('string | null').describe('ID of the editor'),
        'fileId?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe('ID of the file'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/files/api/v1/directEditing/create',
    sValidator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'json',
      type({
        path: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Path of the file'),
        editorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('ID of the editor'),
        creatorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('ID of the creator'),
        'templateId?': type('string | null').describe('ID of the template'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/files/api/v1/templates',
    sValidator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/files/api/v1/templates/fields/:fileId',
    sValidator(
      'param',
      type({
        fileId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/files/api/v1/templates/create',
    sValidator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'json',
      type({
        filePath: type('string').describe('Path of the file'),
        'templatePath?': type('string').describe('Name of the template'),
        'templateType?': type('string').describe('Type of the template'),
        'templateFields?': type(TemplateFieldSchema).array().describe('Fields of the template'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/files/api/v1/templates/path',
    sValidator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'json',
      type({
        'templatePath?': type('string').describe('Path of the template directory'),
        'copySystemTemplates?': type('boolean').describe(
          'Whether to copy the system templates to the template directory',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/files/api/v1/transferownership',
    sValidator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'json',
      type({
        recipient: type('string').describe('Username of the recipient'),
        path: type('string').describe('Path of the file'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/files/api/v1/transferownership/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    sValidator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/files/api/v1/transferownership/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    sValidator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/files/api/v1/openlocaleditor',
    sValidator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'json',
      type({
        path: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Path of the file'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/files/api/v1/openlocaleditor/:token',
    sValidator(
      'param',
      type({
        token: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'json',
      type({
        path: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Path of the file'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/files/api/v1/folder-tree',
    sValidator(
      'query',
      type({
        'path?': 'string',
        'depth?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'withParents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/files/api/v1/convert',
    sValidator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'json',
      type({
        fileId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('ID of the file to be converted'),
        targetMimeType: type('string').describe(
          'The MIME type to which you want to convert the file',
        ),
        'destination?': type('string | null').describe(
          'The target path of the converted file. Written to a temporary file if left empty',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/files/api/v1/opened',
    sValidator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'json',
      type({
        fileId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('ID of the opened file or folder'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
