import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const hubHandler = new Hono()
  .get(
    '/hub/business-groups/:Id/menus',
    sValidator(
      'param',
      v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hub/documents',
    sValidator(
      'json',
      v.object({
        Accounting: v.optional(
          v.partial(
            v.object({
              AccountedOn: v.pipe(v.string(), v.metadata({ examples: ['20181202'] })),
              Workbook: v.pipe(
                v.picklist([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]),
                v.metadata({ examples: ['fiscal'] }),
              ),
              YearMonth: v.pipe(v.string(), v.metadata({ examples: [201902] })),
            }),
          ),
        ),
        AddContractAllowed: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
        Author: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] }))),
        Comment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['my document'] }))),
        Date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20161203'] }))),
        File: v.partial(
          v.object({
            Content64Encoded: v.pipe(v.string(), v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] })),
            Name: v.pipe(v.string(), v.metadata({ examples: ['Mon Document'] })),
          }),
        ),
        Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
      }),
    ),
    sValidator(
      'form',
      v.object({
        Accounting: v.optional(
          v.partial(
            v.object({
              AccountedOn: v.pipe(v.string(), v.metadata({ examples: ['20181202'] })),
              Workbook: v.pipe(
                v.picklist([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]),
                v.metadata({ examples: ['fiscal'] }),
              ),
              YearMonth: v.pipe(v.string(), v.metadata({ examples: [201902] })),
            }),
          ),
        ),
        Author: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] }))),
        Comment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['my document'] }))),
        Date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20161203'] }))),
        File: v.file(),
        Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/hub/menus', (c) => { throw new Error('Not implemented') })
  .get('/hub/menus/all', (c) => { throw new Error('Not implemented') })
  .post(
    '/hub/payslips',
    sValidator(
      'json',
      v.object({
        Accounting: v.optional(
          v.partial(
            v.object({
              AccountedOn: v.pipe(v.string(), v.metadata({ examples: ['20181202'] })),
              Workbook: v.pipe(
                v.picklist([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]),
                v.metadata({ examples: ['fiscal'] }),
              ),
              YearMonth: v.pipe(v.string(), v.metadata({ examples: [201902] })),
            }),
          ),
        ),
        AddContractAllowed: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
        Author: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] }))),
        Comment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['my document'] }))),
        Date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20161203'] }))),
        File: v.partial(
          v.object({
            Content64Encoded: v.pipe(v.string(), v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] })),
            Name: v.pipe(v.string(), v.metadata({ examples: ['Mon Document'] })),
          }),
        ),
        Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
      }),
    ),
    sValidator(
      'form',
      v.object({
        Accounting: v.optional(
          v.partial(
            v.object({
              AccountedOn: v.pipe(v.string(), v.metadata({ examples: ['20181202'] })),
              Workbook: v.pipe(
                v.picklist([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]),
                v.metadata({ examples: ['fiscal'] }),
              ),
              YearMonth: v.pipe(v.string(), v.metadata({ examples: [201902] })),
            }),
          ),
        ),
        Author: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] }))),
        Comment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['my document'] }))),
        Date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20161203'] }))),
        File: v.file(),
        Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hub/spaces/:spaceId/documents',
    sValidator(
      'param',
      v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
    ),
    sValidator(
      'json',
      v.object({
        Accounting: v.optional(
          v.partial(
            v.object({
              AccountedOn: v.pipe(v.string(), v.metadata({ examples: ['20181202'] })),
              Workbook: v.pipe(
                v.picklist([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]),
                v.metadata({ examples: ['fiscal'] }),
              ),
              YearMonth: v.pipe(v.string(), v.metadata({ examples: [201902] })),
            }),
          ),
        ),
        Author: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] }))),
        Code: v.optional(v.pipe(v.string(), v.metadata({ examples: ['COD'] }))),
        Comment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['my document'] }))),
        Date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20161203'] }))),
        File: v.partial(
          v.object({
            Content64Encoded: v.pipe(v.string(), v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] })),
            Name: v.pipe(v.string(), v.metadata({ examples: ['Mon Document'] })),
          }),
        ),
        Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
      }),
    ),
    sValidator(
      'form',
      v.object({
        Accounting: v.optional(
          v.partial(
            v.object({
              AccountedOn: v.pipe(v.string(), v.metadata({ examples: ['20181202'] })),
              Workbook: v.pipe(
                v.picklist([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]),
                v.metadata({ examples: ['fiscal'] }),
              ),
              YearMonth: v.pipe(v.string(), v.metadata({ examples: [201902] })),
            }),
          ),
        ),
        Author: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] }))),
        Code: v.optional(v.pipe(v.string(), v.metadata({ examples: ['COD'] }))),
        Comment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['my document'] }))),
        Date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20161203'] }))),
        File: v.file(),
        Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hub/spaces/:spaceId/menus',
    sValidator(
      'param',
      v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hub/spaces/:spaceId/payslips',
    sValidator(
      'param',
      v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
    ),
    sValidator(
      'json',
      v.object({
        Accounting: v.optional(
          v.partial(
            v.object({
              AccountedOn: v.pipe(v.string(), v.metadata({ examples: ['20181202'] })),
              Workbook: v.pipe(
                v.picklist([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]),
                v.metadata({ examples: ['fiscal'] }),
              ),
              YearMonth: v.pipe(v.string(), v.metadata({ examples: [201902] })),
            }),
          ),
        ),
        Author: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] }))),
        Code: v.optional(v.pipe(v.string(), v.metadata({ examples: ['COD'] }))),
        Comment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['my document'] }))),
        Date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20161203'] }))),
        File: v.partial(
          v.object({
            Content64Encoded: v.pipe(v.string(), v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] })),
            Name: v.pipe(v.string(), v.metadata({ examples: ['Mon Document'] })),
          }),
        ),
        Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
      }),
    ),
    sValidator(
      'form',
      v.object({
        Accounting: v.optional(
          v.partial(
            v.object({
              AccountedOn: v.pipe(v.string(), v.metadata({ examples: ['20181202'] })),
              Workbook: v.pipe(
                v.picklist([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]),
                v.metadata({ examples: ['fiscal'] }),
              ),
              YearMonth: v.pipe(v.string(), v.metadata({ examples: [201902] })),
            }),
          ),
        ),
        Author: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] }))),
        Code: v.optional(v.pipe(v.string(), v.metadata({ examples: ['COD'] }))),
        Comment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['my document'] }))),
        Date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20161203'] }))),
        File: v.file(),
        Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
