import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TransactionalTemplateVersionCreateSchema } from '../components'

export const templatesHandler = new Hono()
  .get(
    '/templates',
    sValidator(
      'query',
      z.object({
        generations: z
          .enum(['legacy', 'dynamic', 'legacy,dynamic'])
          .default('legacy')
          .exactOptional(),
        page_size: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(1).max(200),
        ),
        page_token: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates',
    sValidator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          generation: z
            .enum(['legacy', 'dynamic'])
            .default('legacy')
            .meta({ description: 'Defines whether the template supports dynamic replacement.' })
            .exactOptional(),
          name: z
            .string()
            .max(100)
            .meta({ description: 'The name for the new transactional template.' }),
        })
        .meta({ examples: [{ generation: 'dynamic', name: 'example_name' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:template_id',
    sValidator('param', z.object({ template_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/:template_id',
    sValidator('param', z.object({ template_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          name: z
            .string()
            .max(100)
            .meta({ description: 'The name for the new transactional template.' })
            .exactOptional(),
        })
        .meta({ examples: [{ name: 'example_name' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/templates/:template_id',
    sValidator('param', z.object({ template_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/templates/:template_id',
    sValidator('param', z.object({ template_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          name: z
            .string()
            .max(100)
            .meta({ description: 'The name of the transactional template.' })
            .exactOptional(),
        })
        .meta({ examples: [{ name: 'new_example_name' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/:template_id/versions',
    sValidator('param', z.object({ template_id: z.uuid() })),
    sValidator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', TransactionalTemplateVersionCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:template_id/versions/:version_id',
    sValidator('param', z.object({ template_id: z.uuid(), version_id: z.uuid() })),
    sValidator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/templates/:template_id/versions/:version_id',
    sValidator('param', z.object({ template_id: z.uuid(), version_id: z.uuid() })),
    sValidator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/templates/:template_id/versions/:version_id',
    sValidator('param', z.object({ template_id: z.uuid(), version_id: z.uuid() })),
    sValidator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', TransactionalTemplateVersionCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/:template_id/versions/:version_id/activate',
    sValidator('param', z.object({ template_id: z.uuid(), version_id: z.uuid() })),
    sValidator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
