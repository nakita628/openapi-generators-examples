import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CreateLibraryDtoSchema,
  UpdateLibraryDtoSchema,
  ValidateLibraryDtoSchema,
} from '../components'

export const librariesHandler = new Hono()
  .get('/libraries', (c) => { throw new Error('Not implemented') })
  .post('/libraries', sValidator('json', CreateLibraryDtoSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/libraries/:id',
    sValidator(
      'param',
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/libraries/:id',
    sValidator(
      'param',
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator('json', UpdateLibraryDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/libraries/:id',
    sValidator(
      'param',
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/libraries/:id/scan',
    sValidator(
      'param',
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/libraries/:id/statistics',
    sValidator(
      'param',
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/libraries/:id/validate',
    sValidator(
      'param',
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator('json', ValidateLibraryDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
