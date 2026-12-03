import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const identityHandler = new Hono().post(
  '/identity/verify_id',
  sValidator(
    'header',
    z.object({
      'galaxy-ap-name': z.string().exactOptional(),
      'galaxy-ap-password': z.string().exactOptional(),
      'galaxy-search-type': z.string().exactOptional(),
    }),
  ),
  sValidator(
    'json',
    z
      .object({
        Address: z
          .object({
            addressLine1: z.string().exactOptional(),
            addressLine2: z.string().exactOptional(),
          })
          .exactOptional(),
        Age: z.number().exactOptional(),
        Dob: z.string().exactOptional(),
        Email: z.string().exactOptional(),
        FirstName: z.string().exactOptional(),
        LastName: z.string().exactOptional(),
        MiddleName: z.string().exactOptional(),
        PhoneNumber: z.string().exactOptional(),
      })
      .meta({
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
  (c) => { throw new Error('Not implemented') },
)
