import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateAWireTransferParametersSchema } from '../components'

export const wireTransfersHandler = new Hono()
  .get(
    '/wire_transfers',
    sValidator(
      'query',
      z.object({
        cursor: z
          .string()
          .meta({ description: 'Return the page of entries after this one.' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .meta({
            description:
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          })
          .exactOptional(),
        account_id: z
          .string()
          .meta({
            description: 'Filter Wire Transfers to those belonging to the specified Account.',
          })
          .exactOptional(),
        external_account_id: z
          .string()
          .meta({
            description: 'Filter Wire Transfers to those made to the specified External Account.',
          })
          .exactOptional(),
        'created_at.after': z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
          })
          .exactOptional(),
        'created_at.before': z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
          })
          .exactOptional(),
        'created_at.on_or_after': z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
          })
          .exactOptional(),
        'created_at.on_or_before': z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/wire_transfers', sValidator('json', CreateAWireTransferParametersSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/wire_transfers/:wire_transfer_id',
    sValidator(
      'param',
      z.object({
        wire_transfer_id: z.string().meta({ description: 'The identifier of the Wire Transfer.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wire_transfers/:wire_transfer_id/approve',
    sValidator(
      'param',
      z.object({
        wire_transfer_id: z
          .string()
          .meta({ description: 'The identifier of the Wire Transfer to approve.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wire_transfers/:wire_transfer_id/cancel',
    sValidator(
      'param',
      z.object({
        wire_transfer_id: z
          .string()
          .meta({ description: 'The identifier of the pending Wire Transfer to cancel.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
