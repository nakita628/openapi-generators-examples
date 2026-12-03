import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const resourcesHandler = new Hono()
  .get(
    '/resources',
    sValidator('query', z.object({ resource: z.string(), include: z.string().exactOptional() })),
    sValidator('header', z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/resources',
    sValidator('header', z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() })),
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .meta({ description: 'Name of the folder to create. Required if **path** is not used' })
          .exactOptional(),
        parentResource: z
          .string()
          .meta({
            description:
              'Resource identifier where to create a folder. Required if **path** is not used',
          })
          .exactOptional(),
        path: z
          .string()
          .meta({ description: "Fully-qualified path to the new folder including folder's name" })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/resources',
    sValidator(
      'header',
      z.object({
        'ev-api-key': z.string().meta({ examples: ['exampleaccount-zwSuWUZ8S38h33qPS8v0s'] }),
        'ev-access-token': z
          .string()
          .meta({ examples: ['19853ef63a0bc348024a9e4cfd4a92520d2dfd04e88d8679fb1ed6bc551593d1'] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        resources: z
          .array(z.string())
          .meta({ description: 'Resource identifiers of items to delete.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/resources/compress',
    sValidator('header', z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() })),
    sValidator(
      'json',
      z.object({
        archiveName: z
          .string()
          .meta({
            description:
              'Name of the zip archive to create. If left blank, current date will be used.',
          })
          .exactOptional(),
        parentResource: z
          .string()
          .meta({
            description: 'Resource identifier of the folder where zip archive should be created.',
          })
          .exactOptional(),
        resources: z
          .array(z.string())
          .meta({
            description: 'Resource identifiers for file(s)/folder(s) to include in new zip file',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/resources/copy',
    sValidator('header', z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() })),
    sValidator(
      'json',
      z.object({
        parentResource: z
          .string()
          .meta({ description: 'Resource identifier for folder where items will be copied to.' }),
        resources: z
          .array(z.string())
          .meta({ description: 'Resource identifier(s) of items to be copied to a new location' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/download',
    sValidator(
      'query',
      z.object({
        'resources[]': z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        downloadArchiveName: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/resources/extract',
    sValidator('header', z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() })),
    sValidator(
      'json',
      z.object({
        parentResource: z
          .string()
          .meta({ description: 'Resource identifier for folder files should be extracted to.' }),
        resource: z
          .string()
          .meta({ description: 'Resource identifier of zip archive to be extracted.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/list',
    sValidator(
      'query',
      z.object({
        resource: z.string(),
        sort: z
          .string()
          .meta({ examples: ['name'] })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        type: z.string().exactOptional(),
        name: z.string().exactOptional(),
        include: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/list/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        sort: z
          .string()
          .meta({ examples: ['name'] })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        type: z.string().exactOptional(),
        include: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/resources/move',
    sValidator('header', z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() })),
    sValidator(
      'json',
      z.object({
        parentResource: z
          .string()
          .meta({
            description: 'Resource identifier of folder to move files/folders to.',
            examples: ['/copyhere'],
          }),
        resources: z
          .array(z.string())
          .meta({
            description: 'Array containing file/folder paths to move.',
            examples: [['/testone.jpg', '/folder']],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/preview',
    sValidator(
      'query',
      z.object({
        resource: z.string(),
        size: z.enum(['small', 'medium', 'large']),
        width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'ev-api-key': z.string().meta({ examples: ['exampleaccount-zwSuWUZ8S38h33qPS8v0s'] }),
        'ev-access-token': z
          .string()
          .meta({ examples: ['19853ef63a0bc348024a9e4cfd4a92520d2dfd04e88d8679fb1ed6bc551593d1'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/resources/upload',
    sValidator(
      'query',
      z.object({
        path: z.string(),
        fileSize: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        resume: z.stringbool().default(true).exactOptional(),
        allowOverwrite: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'ev-api-key': z.string(),
        'ev-access-token': z.string(),
        offsetbytes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('form', z.object({ file: z.file().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ include: z.string().exactOptional() })),
    sValidator('header', z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/resources/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/resources/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'ev-access-token': z.string(), 'ev-api-key': z.string() })),
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .meta({
            description: 'The new name for the resource (file or folder).',
            examples: ['my-renamed-file.txt'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
