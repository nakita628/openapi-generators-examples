import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const licenseHandler = new Hono()
  .get('/license', (c) => { throw new Error('Not implemented') })
  .post(
    '/license',
    sValidator(
      'form',
      z.object({
        active: z.stringbool(),
        currency: z
          .string()
          .meta({
            description:
              'Specifies currency for the License price. Check data types to discover which currencies are supported. Read-only, set from License Template on creation',
          })
          .exactOptional(),
        hidden: z
          .stringbool()
          .meta({
            description:
              "If set to 'true', this License is not shown in NetLicensing Shop as purchased License. Set from License Template on creation, if not specified explicitly",
          })
          .exactOptional(),
        licenseTemplateNumber: z.string(),
        licenseeNumber: z.string(),
        name: z
          .string()
          .meta({
            description:
              'Name for the Licensed item. Set from License Template on creation, if not specified explicitly.',
          })
          .exactOptional(),
        number: z.string().exactOptional(),
        parentfeature: z
          .string()
          .meta({
            description: "Mandatory for 'TIMEVOLUME' License Type and 'RENTAL' licensing model",
          })
          .exactOptional(),
        price: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description:
              'Price for the License. If >0, it must always be accompanied by the currency specification. Read-only, set from License Template on creation',
          })
          .exactOptional(),
        quantity: z
          .string()
          .meta({ description: "Mandatory for 'Pay-per-Use' License Model." })
          .exactOptional(),
        startDate: z.iso
          .datetime({ offset: true })
          .meta({ description: "Mandatory for 'TIMEVOLUME' License Type." })
          .exactOptional(),
        timeVolume: z
          .string()
          .meta({ description: "Mandatory for 'TIMEVOLUME' License Type." })
          .exactOptional(),
        timeVolumePeriod: z
          .string()
          .meta({ description: "For 'TIMEVOLUME' License Type." })
          .exactOptional(),
        usedQuantity: z
          .string()
          .meta({ description: "Mandatory for 'Pay-per-Use' License Model." })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/license/:licenseNumber',
    sValidator('param', z.object({ licenseNumber: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/license/:licenseNumber',
    sValidator('param', z.object({ licenseNumber: z.string() })),
    sValidator(
      'form',
      z.object({
        active: z.stringbool().exactOptional(),
        currency: z
          .string()
          .meta({
            description:
              'Specifies currency for the License price. Check data types to discover which currencies are supported. Read-only, set from License Template on creation',
          })
          .exactOptional(),
        hidden: z
          .stringbool()
          .meta({
            description:
              "If set to 'true', this License is not shown in NetLicensing Shop as purchased License. Set from License Template on creation, if not specified explicitly",
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name for the Licensed item. Set from License Template on creation, if not specified explicitly.',
          })
          .exactOptional(),
        number: z
          .string()
          .meta({
            description:
              'Unique number (across all Products/Licensees of a Vendor) that identifies the License. Vendor can assign this number when creating a License or let NetLicensing generate one. Read-only after corresponding creation Transaction status is set to closed.',
          })
          .exactOptional(),
        parentfeature: z.string().exactOptional(),
        price: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description:
              'Price for the License. If > 0, it must always be accompanied by the currency specification. Read-only, set from License Template on creation',
          })
          .exactOptional(),
        quantity: z
          .string()
          .meta({ description: "Mandatory for 'Pay-per-Use' License Model." })
          .exactOptional(),
        startDate: z.iso
          .datetime({ offset: true })
          .meta({ description: "For 'TIMEVOLUME' License type" })
          .exactOptional(),
        timeVolume: z
          .string()
          .meta({ description: "Mandatory for 'TIMEVOLUME' License Type." })
          .exactOptional(),
        timeVolumePeriod: z
          .string()
          .meta({ description: "For 'TIMEVOLUME' License Type." })
          .exactOptional(),
        usedQuantity: z
          .string()
          .meta({ description: "Mandatory for 'Pay-per-Use' License Model." })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/license/:licenseNumber',
    sValidator('param', z.object({ licenseNumber: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
