import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const productmoduleHandler = new Hono()
  .get('/productmodule', (c) => { throw new Error('Not implemented') })
  .post(
    '/productmodule',
    sValidator(
      'form',
      z.object({
        active: z
          .stringbool()
          .meta({
            description:
              "If set to 'false', the Product Module is disabled. Licensees can not obtain any new Licenses for this Product Module.",
          }),
        licenseTemplate: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['TIMEVOLUME', 'FEATURE']).default('TIMEVOLUME')),
          )
          .meta({ description: "License Template. Mandatory for 'Try &amp; Buy' licensing model." })
          .exactOptional(),
        licensingModel: z
          .string()
          .meta({
            description:
              'Licensing model applied to this Product Module. Defines what License Templates can be configured for the Product Module and how Licenses for this Product Module are processed during validation.',
          }),
        maxCheckoutValidity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              "Maximum checkout validity (days). Mandatory for 'Floating' licensing model.",
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Product Module name that is visible to the end customers in NetLicensing Shop.',
          }),
        nodeSecretMode: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['PREDEFINED', 'CLIENT']).default('PREDEFINED')),
          )
          .meta({ description: "Secret Mode. Mandatory for 'Node-Locked' licensing model." })
          .exactOptional(),
        number: z
          .string()
          .meta({
            description:
              'Unique number (across all Products of a Vendor) that identifies the Product Module. Vendor can assign this number when creating a Product Module or let NetLicensing generate one. Read-only after creation of the first Licensee for the Product.',
          })
          .exactOptional(),
        productNumber: z
          .string()
          .meta({
            description:
              'Unique number (across all Products of a Vendor) that identifies the Product Module. Vendor can assign this number when creating a Product Module or let NetLicensing generate one. Read-only after creation of the first Licensee for the Product.',
          }),
        redThreshold: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              "Remaining time volume for red level. Mandatory for 'Rental' licensing model.",
          })
          .exactOptional(),
        yellowThreshold: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              "Remaining time volume for yellow level. Mandatory for 'Rental' licensing model.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/productmodule/:productModuleNumber',
    sValidator('param', z.object({ productModuleNumber: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/productmodule/:productModuleNumber',
    sValidator('param', z.object({ productModuleNumber: z.string() })),
    sValidator(
      'form',
      z.object({
        active: z
          .stringbool()
          .meta({
            description:
              "If set to 'false', the Product Module is disabled. Licensees can not obtain any new Licenses for this Product Module.",
          })
          .exactOptional(),
        licenseTemplate: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['TIMEVOLUME', 'FEATURE']).default('TIMEVOLUME')),
          )
          .meta({ description: "License Template. Mandatory for 'Try &amp; Buy' licensing model." })
          .exactOptional(),
        licensingModel: z
          .string()
          .meta({
            description:
              'Licensing model applied to this Product Module. Defines what License Templates can be configured for the Product Module and how Licenses for this Product Module are processed during validation.',
          })
          .exactOptional(),
        maxCheckoutValidity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              "Maximum checkout validity (days). Mandatory for 'Floating' licensing model.",
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Product Module name that is visible to the end customers in NetLicensing Shop.',
          })
          .exactOptional(),
        nodeSecretMode: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['PREDEFINED', 'CLIENT']).default('PREDEFINED')),
          )
          .meta({ description: "Secret Mode. Mandatory for 'Node-Locked' licensing model." })
          .exactOptional(),
        number: z
          .string()
          .meta({ description: 'New Product Module number (update).' })
          .exactOptional(),
        redThreshold: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              "Remaining time volume for red level. Mandatory for 'Rental' licensing model.",
          })
          .exactOptional(),
        yellowThreshold: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              "Remaining time volume for yellow level. Mandatory for 'Rental' licensing model.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/productmodule/:productModuleNumber',
    sValidator('param', z.object({ productModuleNumber: z.string() })),
    sValidator('query', z.object({ forceCascade: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
