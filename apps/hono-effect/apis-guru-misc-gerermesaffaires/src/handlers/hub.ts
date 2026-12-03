import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const hubHandler = new Hono()
  .get(
    '/hub/business-groups/:Id/menus',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Id: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hub/documents',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Accounting: Schema.optionalKey(
            Schema.Struct({
              AccountedOn: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
              ),
              Workbook: Schema.optionalKey(
                Schema.Literals([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
              ),
              YearMonth: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: [201902] }),
              ),
            }),
          ),
          AddContractAllowed: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
          ),
          Author: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
          ),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
          File: Schema.Struct({
            Content64Encoded: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
            ),
            Name: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Mon Document'] }),
            ),
          }),
          Title: Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Accounting: Schema.optionalKey(
            Schema.Struct({
              AccountedOn: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
              ),
              Workbook: Schema.optionalKey(
                Schema.Literals([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
              ),
              YearMonth: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: [201902] }),
              ),
            }),
          ),
          Author: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
          ),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
          File: Schema.instanceOf(File),
          Title: Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/hub/menus', (c) => { throw new Error('Not implemented') })
  .get('/hub/menus/all', (c) => { throw new Error('Not implemented') })
  .post(
    '/hub/payslips',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Accounting: Schema.optionalKey(
            Schema.Struct({
              AccountedOn: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
              ),
              Workbook: Schema.optionalKey(
                Schema.Literals([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
              ),
              YearMonth: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: [201902] }),
              ),
            }),
          ),
          AddContractAllowed: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
          ),
          Author: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
          ),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
          File: Schema.Struct({
            Content64Encoded: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
            ),
            Name: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Mon Document'] }),
            ),
          }),
          Title: Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Accounting: Schema.optionalKey(
            Schema.Struct({
              AccountedOn: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
              ),
              Workbook: Schema.optionalKey(
                Schema.Literals([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
              ),
              YearMonth: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: [201902] }),
              ),
            }),
          ),
          Author: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
          ),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
          File: Schema.instanceOf(File),
          Title: Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hub/spaces/:spaceId/documents',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Accounting: Schema.optionalKey(
            Schema.Struct({
              AccountedOn: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
              ),
              Workbook: Schema.optionalKey(
                Schema.Literals([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
              ),
              YearMonth: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: [201902] }),
              ),
            }),
          ),
          Author: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
          ),
          Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
          File: Schema.Struct({
            Content64Encoded: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
            ),
            Name: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Mon Document'] }),
            ),
          }),
          Title: Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Accounting: Schema.optionalKey(
            Schema.Struct({
              AccountedOn: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
              ),
              Workbook: Schema.optionalKey(
                Schema.Literals([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
              ),
              YearMonth: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: [201902] }),
              ),
            }),
          ),
          Author: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
          ),
          Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
          File: Schema.instanceOf(File),
          Title: Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hub/spaces/:spaceId/menus',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hub/spaces/:spaceId/payslips',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Accounting: Schema.optionalKey(
            Schema.Struct({
              AccountedOn: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
              ),
              Workbook: Schema.optionalKey(
                Schema.Literals([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
              ),
              YearMonth: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: [201902] }),
              ),
            }),
          ),
          Author: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
          ),
          Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
          File: Schema.Struct({
            Content64Encoded: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
            ),
            Name: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Mon Document'] }),
            ),
          }),
          Title: Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Accounting: Schema.optionalKey(
            Schema.Struct({
              AccountedOn: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
              ),
              Workbook: Schema.optionalKey(
                Schema.Literals([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
              ),
              YearMonth: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: [201902] }),
              ),
            }),
          ),
          Author: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
          ),
          Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
          File: Schema.instanceOf(File),
          Title: Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
