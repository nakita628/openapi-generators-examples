import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const hubHandler = new Hono()
  .get(
    '/hub/business-groups/:Id/menus',
    tbValidator('param', Type.Object({ Id: Type.String({ examples: ['P156HUFHA476'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hub/documents',
    tbValidator(
      'json',
      Type.Object({
        Accounting: Type.Optional(
          Type.Object({
            AccountedOn: Type.Optional(Type.String({ examples: ['20181202'] })),
            Workbook: Type.Optional(
              Type.Union(
                [
                  Type.Literal('customer'),
                  Type.Literal('provider'),
                  Type.Literal('bank'),
                  Type.Literal('cashWoucher'),
                  Type.Literal('fiscal'),
                  Type.Literal('insurance'),
                  Type.Literal('social'),
                  Type.Literal('other'),
                  Type.Literal('permanent'),
                ],
                { examples: ['fiscal'] },
              ),
            ),
            YearMonth: Type.Optional(Type.String({ examples: [201902] })),
          }),
        ),
        AddContractAllowed: Type.Optional(Type.Boolean({ examples: [true] })),
        Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
        Comment: Type.Optional(Type.String({ examples: ['my document'] })),
        Date: Type.Optional(Type.String({ examples: ['20161203'] })),
        File: Type.Object({
          Content64Encoded: Type.Optional(Type.String({ examples: ['gjgjJ9FJA829H9HA18B'] })),
          Name: Type.Optional(Type.String({ examples: ['Mon Document'] })),
        }),
        Title: Type.String({ examples: ['Facture décembre'] }),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        Accounting: Type.Optional(
          Type.Object({
            AccountedOn: Type.Optional(Type.String({ examples: ['20181202'] })),
            Workbook: Type.Optional(
              Type.Union(
                [
                  Type.Literal('customer'),
                  Type.Literal('provider'),
                  Type.Literal('bank'),
                  Type.Literal('cashWoucher'),
                  Type.Literal('fiscal'),
                  Type.Literal('insurance'),
                  Type.Literal('social'),
                  Type.Literal('other'),
                  Type.Literal('permanent'),
                ],
                { examples: ['fiscal'] },
              ),
            ),
            YearMonth: Type.Optional(Type.String({ examples: [201902] })),
          }),
        ),
        Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
        Comment: Type.Optional(Type.String({ examples: ['my document'] })),
        Date: Type.Optional(Type.String({ examples: ['20161203'] })),
        File: Type.String(),
        Title: Type.String({ examples: ['Facture décembre'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/hub/menus', (c) => { throw new Error('Not implemented') })
  .get('/hub/menus/all', (c) => { throw new Error('Not implemented') })
  .post(
    '/hub/payslips',
    tbValidator(
      'json',
      Type.Object({
        Accounting: Type.Optional(
          Type.Object({
            AccountedOn: Type.Optional(Type.String({ examples: ['20181202'] })),
            Workbook: Type.Optional(
              Type.Union(
                [
                  Type.Literal('customer'),
                  Type.Literal('provider'),
                  Type.Literal('bank'),
                  Type.Literal('cashWoucher'),
                  Type.Literal('fiscal'),
                  Type.Literal('insurance'),
                  Type.Literal('social'),
                  Type.Literal('other'),
                  Type.Literal('permanent'),
                ],
                { examples: ['fiscal'] },
              ),
            ),
            YearMonth: Type.Optional(Type.String({ examples: [201902] })),
          }),
        ),
        AddContractAllowed: Type.Optional(Type.Boolean({ examples: [true] })),
        Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
        Comment: Type.Optional(Type.String({ examples: ['my document'] })),
        Date: Type.Optional(Type.String({ examples: ['20161203'] })),
        File: Type.Object({
          Content64Encoded: Type.Optional(Type.String({ examples: ['gjgjJ9FJA829H9HA18B'] })),
          Name: Type.Optional(Type.String({ examples: ['Mon Document'] })),
        }),
        Title: Type.String({ examples: ['Facture décembre'] }),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        Accounting: Type.Optional(
          Type.Object({
            AccountedOn: Type.Optional(Type.String({ examples: ['20181202'] })),
            Workbook: Type.Optional(
              Type.Union(
                [
                  Type.Literal('customer'),
                  Type.Literal('provider'),
                  Type.Literal('bank'),
                  Type.Literal('cashWoucher'),
                  Type.Literal('fiscal'),
                  Type.Literal('insurance'),
                  Type.Literal('social'),
                  Type.Literal('other'),
                  Type.Literal('permanent'),
                ],
                { examples: ['fiscal'] },
              ),
            ),
            YearMonth: Type.Optional(Type.String({ examples: [201902] })),
          }),
        ),
        Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
        Comment: Type.Optional(Type.String({ examples: ['my document'] })),
        Date: Type.Optional(Type.String({ examples: ['20161203'] })),
        File: Type.String(),
        Title: Type.String({ examples: ['Facture décembre'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hub/spaces/:spaceId/documents',
    tbValidator('param', Type.Object({ spaceId: Type.String({ examples: ['P156HUFHA476'] }) })),
    tbValidator(
      'json',
      Type.Object({
        Accounting: Type.Optional(
          Type.Object({
            AccountedOn: Type.Optional(Type.String({ examples: ['20181202'] })),
            Workbook: Type.Optional(
              Type.Union(
                [
                  Type.Literal('customer'),
                  Type.Literal('provider'),
                  Type.Literal('bank'),
                  Type.Literal('cashWoucher'),
                  Type.Literal('fiscal'),
                  Type.Literal('insurance'),
                  Type.Literal('social'),
                  Type.Literal('other'),
                  Type.Literal('permanent'),
                ],
                { examples: ['fiscal'] },
              ),
            ),
            YearMonth: Type.Optional(Type.String({ examples: [201902] })),
          }),
        ),
        Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
        Code: Type.Optional(Type.String({ examples: ['COD'] })),
        Comment: Type.Optional(Type.String({ examples: ['my document'] })),
        Date: Type.Optional(Type.String({ examples: ['20161203'] })),
        File: Type.Object({
          Content64Encoded: Type.Optional(Type.String({ examples: ['gjgjJ9FJA829H9HA18B'] })),
          Name: Type.Optional(Type.String({ examples: ['Mon Document'] })),
        }),
        Title: Type.String({ examples: ['Facture décembre'] }),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        Accounting: Type.Optional(
          Type.Object({
            AccountedOn: Type.Optional(Type.String({ examples: ['20181202'] })),
            Workbook: Type.Optional(
              Type.Union(
                [
                  Type.Literal('customer'),
                  Type.Literal('provider'),
                  Type.Literal('bank'),
                  Type.Literal('cashWoucher'),
                  Type.Literal('fiscal'),
                  Type.Literal('insurance'),
                  Type.Literal('social'),
                  Type.Literal('other'),
                  Type.Literal('permanent'),
                ],
                { examples: ['fiscal'] },
              ),
            ),
            YearMonth: Type.Optional(Type.String({ examples: [201902] })),
          }),
        ),
        Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
        Code: Type.Optional(Type.String({ examples: ['COD'] })),
        Comment: Type.Optional(Type.String({ examples: ['my document'] })),
        Date: Type.Optional(Type.String({ examples: ['20161203'] })),
        File: Type.String(),
        Title: Type.String({ examples: ['Facture décembre'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hub/spaces/:spaceId/menus',
    tbValidator('param', Type.Object({ spaceId: Type.String({ examples: ['P156HUFHA476'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hub/spaces/:spaceId/payslips',
    tbValidator('param', Type.Object({ spaceId: Type.String({ examples: ['P156HUFHA476'] }) })),
    tbValidator(
      'json',
      Type.Object({
        Accounting: Type.Optional(
          Type.Object({
            AccountedOn: Type.Optional(Type.String({ examples: ['20181202'] })),
            Workbook: Type.Optional(
              Type.Union(
                [
                  Type.Literal('customer'),
                  Type.Literal('provider'),
                  Type.Literal('bank'),
                  Type.Literal('cashWoucher'),
                  Type.Literal('fiscal'),
                  Type.Literal('insurance'),
                  Type.Literal('social'),
                  Type.Literal('other'),
                  Type.Literal('permanent'),
                ],
                { examples: ['fiscal'] },
              ),
            ),
            YearMonth: Type.Optional(Type.String({ examples: [201902] })),
          }),
        ),
        Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
        Code: Type.Optional(Type.String({ examples: ['COD'] })),
        Comment: Type.Optional(Type.String({ examples: ['my document'] })),
        Date: Type.Optional(Type.String({ examples: ['20161203'] })),
        File: Type.Object({
          Content64Encoded: Type.Optional(Type.String({ examples: ['gjgjJ9FJA829H9HA18B'] })),
          Name: Type.Optional(Type.String({ examples: ['Mon Document'] })),
        }),
        Title: Type.String({ examples: ['Facture décembre'] }),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        Accounting: Type.Optional(
          Type.Object({
            AccountedOn: Type.Optional(Type.String({ examples: ['20181202'] })),
            Workbook: Type.Optional(
              Type.Union(
                [
                  Type.Literal('customer'),
                  Type.Literal('provider'),
                  Type.Literal('bank'),
                  Type.Literal('cashWoucher'),
                  Type.Literal('fiscal'),
                  Type.Literal('insurance'),
                  Type.Literal('social'),
                  Type.Literal('other'),
                  Type.Literal('permanent'),
                ],
                { examples: ['fiscal'] },
              ),
            ),
            YearMonth: Type.Optional(Type.String({ examples: [201902] })),
          }),
        ),
        Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
        Code: Type.Optional(Type.String({ examples: ['COD'] })),
        Comment: Type.Optional(Type.String({ examples: ['my document'] })),
        Date: Type.Optional(Type.String({ examples: ['20161203'] })),
        File: Type.String(),
        Title: Type.String({ examples: ['Facture décembre'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
