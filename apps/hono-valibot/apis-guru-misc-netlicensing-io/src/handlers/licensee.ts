import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const licenseeHandler = new Hono()
  .get('/licensee', (c) => { throw new Error('Not implemented') })
  .post(
    '/licensee',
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
            "If set to 'false', the Licensee is disabled. Licensee can not obtain new Licenses, and validation is disabled",
          ),
        ),
        markedForTransfer: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Mark Licensee for transfer.'),
          ),
        ),
        name: v.optional(v.string()),
        number: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique number (across all Products of a Vendor) that identifies the Licensee. Vendor can assign this number when creating a Licensee or let NetLicensing generate one. Read-only after creation of the first License for the Licensee',
            ),
          ),
        ),
        productNumber: v.pipe(
          v.string(),
          v.description("'productNumber' to assign new Licensee object"),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/licensee/:licenseeNumber',
    sValidator('param', v.object({ licenseeNumber: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/licensee/:licenseeNumber',
    sValidator('param', v.object({ licenseeNumber: v.string() })),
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
              "If set to 'false', the Licensee is disabled. Licensee can not obtain new Licenses, and validation is disabled",
            ),
          ),
          markedForTransfer: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Mark Licensee for transfer.'),
          ),
          name: v.string(),
          number: v.pipe(v.string(), v.description('New Licensee number (update).')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/licensee/:licenseeNumber',
    sValidator('param', v.object({ licenseeNumber: v.string() })),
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
  .post(
    '/licensee/:licenseeNumber/transfer',
    sValidator('param', v.object({ licenseeNumber: v.string() })),
    sValidator(
      'form',
      v.object({
        sourceLicenseeNumber: v.pipe(
          v.string(),
          v.description('Licensee number which Licenses to be transferred'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/licensee/:licenseeNumber/validate',
    sValidator('param', v.object({ licenseeNumber: v.string() })),
    sValidator(
      'form',
      v.partial(
        v.object({
          action: v.pipe(
            v.picklist(['checkOut', 'checkIn']),
            v.description(
              "'Floating' licensing model: check-out or check-in session action, to allocate or return it from/to the pool of available sessions",
            ),
          ),
          licenseeName: v.pipe(
            v.string(),
            v.description(
              'Human-readable name for the auto-created Licensee (will be set as custom Licensee property)',
            ),
          ),
          nodeSecret: v.pipe(
            v.string(),
            v.description("'Node-Locked' licensing model: specifies unique secret"),
          ),
          productModuleNumber: v.pipe(
            v.string(),
            v.description("'Node-Locked' licensing model: product module number"),
          ),
          productNumber: v.pipe(
            v.string(),
            v.description(
              "Product number, must be provided when 'Licensee auto-create' is enabled (see also Product JavaDoc). Identifies the Product to which new Licensee should be added",
            ),
          ),
          sessionId: v.pipe(
            v.string(),
            v.description("'Floating' licensing model: specifies unique session identifier"),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
