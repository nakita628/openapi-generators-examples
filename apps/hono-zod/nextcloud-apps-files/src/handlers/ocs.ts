import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TemplateFieldSchema } from '../components'

export const ocsHandler = new Hono()
  .get(
    '/ocs/v2.php/apps/files/api/v1/directEditing',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/files/api/v1/directEditing/templates/:editorId/:creatorId',
    sValidator('param', z.object({ editorId: z.string().min(1), creatorId: z.string().min(1) })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/files/api/v1/directEditing/open',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        path: z.string().min(1).meta({ description: 'Path of the file' }),
        editorId: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'ID of the editor' })
          .exactOptional(),
        fileId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .default(null)
          .meta({ description: 'ID of the file' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/files/api/v1/directEditing/create',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        path: z.string().min(1).meta({ description: 'Path of the file' }),
        editorId: z.string().min(1).meta({ description: 'ID of the editor' }),
        creatorId: z.string().min(1).meta({ description: 'ID of the creator' }),
        templateId: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'ID of the template' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/files/api/v1/templates',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/files/api/v1/templates/fields/:fileId',
    sValidator('param', z.object({ fileId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/files/api/v1/templates/create',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        filePath: z.string().meta({ description: 'Path of the file' }),
        templatePath: z
          .string()
          .default('')
          .meta({ description: 'Name of the template' })
          .exactOptional(),
        templateType: z
          .string()
          .default('user')
          .meta({ description: 'Type of the template' })
          .exactOptional(),
        templateFields: z
          .array(TemplateFieldSchema)
          .default([])
          .meta({ description: 'Fields of the template' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/files/api/v1/templates/path',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        templatePath: z
          .string()
          .default('')
          .meta({ description: 'Path of the template directory' })
          .exactOptional(),
        copySystemTemplates: z
          .boolean()
          .default(false)
          .meta({ description: 'Whether to copy the system templates to the template directory' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/files/api/v1/transferownership',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        recipient: z.string().meta({ description: 'Username of the recipient' }),
        path: z.string().meta({ description: 'Path of the file' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/files/api/v1/transferownership/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/files/api/v1/transferownership/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/files/api/v1/openlocaleditor',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({ path: z.string().min(1).meta({ description: 'Path of the file' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/files/api/v1/openlocaleditor/:token',
    sValidator('param', z.object({ token: z.string().min(1) })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({ path: z.string().min(1).meta({ description: 'Path of the file' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/files/api/v1/folder-tree',
    sValidator(
      'query',
      z.object({
        path: z.string().default('/').exactOptional(),
        depth: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
        withParents: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/files/api/v1/convert',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        fileId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'ID of the file to be converted' }),
        targetMimeType: z
          .string()
          .meta({ description: 'The MIME type to which you want to convert the file' }),
        destination: z
          .string()
          .nullable()
          .default(null)
          .meta({
            description:
              'The target path of the converted file. Written to a temporary file if left empty',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/files/api/v1/opened',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        fileId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'ID of the opened file or folder' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
