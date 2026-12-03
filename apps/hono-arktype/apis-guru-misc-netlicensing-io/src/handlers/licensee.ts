import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const licenseeHandler = new Hono()
  .get('/licensee', (c) => { throw new Error('Not implemented') })
  .post(
    '/licensee',
    sValidator(
      'form',
      type({
        active: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            "If set to 'false', the Licensee is disabled. Licensee can not obtain new Licenses, and validation is disabled",
          ),
        'markedForTransfer?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Mark Licensee for transfer.'),
        'name?': 'string',
        'number?': type('string').describe(
          'Unique number (across all Products of a Vendor) that identifies the Licensee. Vendor can assign this number when creating a Licensee or let NetLicensing generate one. Read-only after creation of the first License for the Licensee',
        ),
        productNumber: type('string').describe("'productNumber' to assign new Licensee object"),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/licensee/:licenseeNumber',
    sValidator('param', type({ licenseeNumber: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/licensee/:licenseeNumber',
    sValidator('param', type({ licenseeNumber: 'string' })),
    sValidator(
      'form',
      type({
        'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            "If set to 'false', the Licensee is disabled. Licensee can not obtain new Licenses, and validation is disabled",
          ),
        'markedForTransfer?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Mark Licensee for transfer.'),
        'name?': 'string',
        'number?': type('string').describe('New Licensee number (update).'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/licensee/:licenseeNumber',
    sValidator('param', type({ licenseeNumber: 'string' })),
    sValidator(
      'query',
      type({
        'forceCascade?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/licensee/:licenseeNumber/transfer',
    sValidator('param', type({ licenseeNumber: 'string' })),
    sValidator(
      'form',
      type({
        sourceLicenseeNumber: type('string').describe(
          'Licensee number which Licenses to be transferred',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/licensee/:licenseeNumber/validate',
    sValidator('param', type({ licenseeNumber: 'string' })),
    sValidator(
      'form',
      type({
        'action?': type("'checkOut' | 'checkIn'").describe(
          "'Floating' licensing model: check-out or check-in session action, to allocate or return it from/to the pool of available sessions",
        ),
        'licenseeName?': type('string').describe(
          'Human-readable name for the auto-created Licensee (will be set as custom Licensee property)',
        ),
        'nodeSecret?': type('string').describe(
          "'Node-Locked' licensing model: specifies unique secret",
        ),
        'productModuleNumber?': type('string').describe(
          "'Node-Locked' licensing model: product module number",
        ),
        'productNumber?': type('string').describe(
          "Product number, must be provided when 'Licensee auto-create' is enabled (see also Product JavaDoc). Identifies the Product to which new Licensee should be added",
        ),
        'sessionId?': type('string').describe(
          "'Floating' licensing model: specifies unique session identifier",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
