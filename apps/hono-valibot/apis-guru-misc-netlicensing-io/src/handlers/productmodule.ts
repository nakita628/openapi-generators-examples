import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const productmoduleHandler = new Hono()
  .get('/productmodule', (c) => { throw new Error('Not implemented') })
  .post(
    '/productmodule',
    sValidator(
      'form',
      v.object({
        active: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description(
            "If set to 'false', the Product Module is disabled. Licensees can not obtain any new Licenses for this Product Module.",
          ),
        ),
        licenseTemplate: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.optional(v.picklist(['TIMEVOLUME', 'FEATURE']), 'TIMEVOLUME')),
            ),
            v.description("License Template. Mandatory for 'Try &amp; Buy' licensing model."),
          ),
        ),
        licensingModel: v.pipe(
          v.string(),
          v.description(
            'Licensing model applied to this Product Module. Defines what License Templates can be configured for the Product Module and how Licenses for this Product Module are processed during validation.',
          ),
        ),
        maxCheckoutValidity: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description(
              "Maximum checkout validity (days). Mandatory for 'Floating' licensing model.",
            ),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Product Module name that is visible to the end customers in NetLicensing Shop.',
          ),
        ),
        nodeSecretMode: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.optional(v.picklist(['PREDEFINED', 'CLIENT']), 'PREDEFINED')),
            ),
            v.description("Secret Mode. Mandatory for 'Node-Locked' licensing model."),
          ),
        ),
        number: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique number (across all Products of a Vendor) that identifies the Product Module. Vendor can assign this number when creating a Product Module or let NetLicensing generate one. Read-only after creation of the first Licensee for the Product.',
            ),
          ),
        ),
        productNumber: v.pipe(
          v.string(),
          v.description(
            'Unique number (across all Products of a Vendor) that identifies the Product Module. Vendor can assign this number when creating a Product Module or let NetLicensing generate one. Read-only after creation of the first Licensee for the Product.',
          ),
        ),
        redThreshold: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description(
              "Remaining time volume for red level. Mandatory for 'Rental' licensing model.",
            ),
          ),
        ),
        yellowThreshold: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description(
              "Remaining time volume for yellow level. Mandatory for 'Rental' licensing model.",
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/productmodule/:productModuleNumber',
    sValidator('param', v.object({ productModuleNumber: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/productmodule/:productModuleNumber',
    sValidator('param', v.object({ productModuleNumber: v.string() })),
    sValidator(
      'form',
      v.partial(
        v.object({
          active: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              "If set to 'false', the Product Module is disabled. Licensees can not obtain any new Licenses for this Product Module.",
            ),
          ),
          licenseTemplate: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.optional(v.picklist(['TIMEVOLUME', 'FEATURE']), 'TIMEVOLUME')),
            ),
            v.description("License Template. Mandatory for 'Try &amp; Buy' licensing model."),
          ),
          licensingModel: v.pipe(
            v.string(),
            v.description(
              'Licensing model applied to this Product Module. Defines what License Templates can be configured for the Product Module and how Licenses for this Product Module are processed during validation.',
            ),
          ),
          maxCheckoutValidity: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description(
              "Maximum checkout validity (days). Mandatory for 'Floating' licensing model.",
            ),
          ),
          name: v.pipe(
            v.string(),
            v.description(
              'Product Module name that is visible to the end customers in NetLicensing Shop.',
            ),
          ),
          nodeSecretMode: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.optional(v.picklist(['PREDEFINED', 'CLIENT']), 'PREDEFINED')),
            ),
            v.description("Secret Mode. Mandatory for 'Node-Locked' licensing model."),
          ),
          number: v.pipe(v.string(), v.description('New Product Module number (update).')),
          redThreshold: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description(
              "Remaining time volume for red level. Mandatory for 'Rental' licensing model.",
            ),
          ),
          yellowThreshold: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description(
              "Remaining time volume for yellow level. Mandatory for 'Rental' licensing model.",
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/productmodule/:productModuleNumber',
    sValidator('param', v.object({ productModuleNumber: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          forceCascade: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
