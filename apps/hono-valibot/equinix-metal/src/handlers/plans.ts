import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  FindOrganizationDevicesCategoriesParameterInnerSchema,
  FindPlansTypeParameterSchema,
} from '../components'

export const plansHandler = new Hono().get(
  '/plans',
  sValidator(
    'query',
    v.partial(
      v.object({
        categories: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(FindOrganizationDevicesCategoriesParameterInnerSchema),
        ),
        type: FindPlansTypeParameterSchema,
        slug: v.pipe(v.string(), v.metadata({ examples: ['c3.small.x86'] })),
        include: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        exclude: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
