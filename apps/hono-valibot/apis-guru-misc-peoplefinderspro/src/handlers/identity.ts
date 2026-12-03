import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const identityHandler = new Hono().post(
  '/identity/verify_id',
  sValidator(
    'header',
    v.partial(
      v.object({
        'galaxy-ap-name': v.string(),
        'galaxy-ap-password': v.string(),
        'galaxy-search-type': v.string(),
      }),
    ),
  ),
  sValidator(
    'json',
    v.pipe(
      v.partial(
        v.object({
          Address: v.partial(v.object({ addressLine1: v.string(), addressLine2: v.string() })),
          Age: v.number(),
          Dob: v.string(),
          Email: v.string(),
          FirstName: v.string(),
          LastName: v.string(),
          MiddleName: v.string(),
          PhoneNumber: v.string(),
        }),
      ),
      v.metadata({
        examples: [
          {
            Address: { addressLine1: '', addressLine2: '' },
            Age: 0,
            Dob: '',
            Email: '',
            FirstName: '',
            LastName: '',
            MiddleName: '',
            PhoneNumber: '',
          },
        ],
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
