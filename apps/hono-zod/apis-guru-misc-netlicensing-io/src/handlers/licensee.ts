import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const licenseeHandler = new Hono()
  .get('/licensee', (c) => { throw new Error('Not implemented') })
  .post(
    '/licensee',
    sValidator(
      'form',
      z.object({
        active: z
          .stringbool()
          .meta({
            description:
              "If set to 'false', the Licensee is disabled. Licensee can not obtain new Licenses, and validation is disabled",
          }),
        markedForTransfer: z
          .stringbool()
          .meta({ description: 'Mark Licensee for transfer.' })
          .exactOptional(),
        name: z.string().exactOptional(),
        number: z
          .string()
          .meta({
            description:
              'Unique number (across all Products of a Vendor) that identifies the Licensee. Vendor can assign this number when creating a Licensee or let NetLicensing generate one. Read-only after creation of the first License for the Licensee',
          })
          .exactOptional(),
        productNumber: z
          .string()
          .meta({ description: "'productNumber' to assign new Licensee object" }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/licensee/:licenseeNumber',
    sValidator('param', z.object({ licenseeNumber: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/licensee/:licenseeNumber',
    sValidator('param', z.object({ licenseeNumber: z.string() })),
    sValidator(
      'form',
      z.object({
        active: z
          .stringbool()
          .meta({
            description:
              "If set to 'false', the Licensee is disabled. Licensee can not obtain new Licenses, and validation is disabled",
          })
          .exactOptional(),
        markedForTransfer: z
          .stringbool()
          .meta({ description: 'Mark Licensee for transfer.' })
          .exactOptional(),
        name: z.string().exactOptional(),
        number: z.string().meta({ description: 'New Licensee number (update).' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/licensee/:licenseeNumber',
    sValidator('param', z.object({ licenseeNumber: z.string() })),
    sValidator('query', z.object({ forceCascade: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/licensee/:licenseeNumber/transfer',
    sValidator('param', z.object({ licenseeNumber: z.string() })),
    sValidator(
      'form',
      z.object({
        sourceLicenseeNumber: z
          .string()
          .meta({ description: 'Licensee number which Licenses to be transferred' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/licensee/:licenseeNumber/validate',
    sValidator('param', z.object({ licenseeNumber: z.string() })),
    sValidator(
      'form',
      z.object({
        action: z
          .enum(['checkOut', 'checkIn'])
          .meta({
            description:
              "'Floating' licensing model: check-out or check-in session action, to allocate or return it from/to the pool of available sessions",
          })
          .exactOptional(),
        licenseeName: z
          .string()
          .meta({
            description:
              'Human-readable name for the auto-created Licensee (will be set as custom Licensee property)',
          })
          .exactOptional(),
        nodeSecret: z
          .string()
          .meta({ description: "'Node-Locked' licensing model: specifies unique secret" })
          .exactOptional(),
        productModuleNumber: z
          .string()
          .meta({ description: "'Node-Locked' licensing model: product module number" })
          .exactOptional(),
        productNumber: z
          .string()
          .meta({
            description:
              "Product number, must be provided when 'Licensee auto-create' is enabled (see also Product JavaDoc). Identifies the Product to which new Licensee should be added",
          })
          .exactOptional(),
        sessionId: z
          .string()
          .meta({ description: "'Floating' licensing model: specifies unique session identifier" })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
