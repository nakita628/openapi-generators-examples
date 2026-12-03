import { resolver } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const AccessSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T45IHFA'] })),
  Right: Schema.optionalKey(
    Schema.Literals(['write', 'read', 'none']).annotate({ jsonSchemaExamples: ['write'] }),
  ),
}).annotate({ identifier: 'Access' })

export type Access = Schema.Schema.Type<typeof AccessSchema>

export const DocumentSchema = Schema.Struct({
  Author: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] })),
  Class: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [['Contract', 'Invoice']] })),
  ),
  Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
  Comment: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['my document'] })),
  Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
  Extension: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['pdf'] })),
  FolderDate: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['20161203020506'] }),
  ),
  Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P45IHFA'] })),
  Title: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] })),
}).annotate({ identifier: 'Document' })

export type Document = Schema.Schema.Type<typeof DocumentSchema>

export const AccountingSchema = (() => {
  const M0 = DocumentSchema
  const M1 = Schema.Struct({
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
        YearMonth: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [201802] })),
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'Accounting' })

export type Accounting = Schema.Schema.Type<typeof AccountingSchema>

export const FolderSchema = Schema.Struct({
  About: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
  ),
  ArchivalDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160203'] })),
  Class: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['social'] })),
  Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
  Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T45IHFA'] })),
  Keywords: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['paris', 'comptabilité']] }),
  ),
  Level: Schema.optionalKey(
    Schema.Literals(['confidential', 'regular', 'public']).annotate({
      jsonSchemaExamples: ['confidential'],
    }),
  ),
  ModificationDate: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['20190325125042'] }),
  ),
  Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
  Parent: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['TIOPHNA'] })),
}).annotate({ identifier: 'Folder' })

export type Folder = Schema.Schema.Type<typeof FolderSchema>

export const AccountingYearSchema = (() => {
  const M0 = FolderSchema
  const M1 = Schema.Struct({
    Comment: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['ogm of the company'] }),
    ),
    End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20181231'] })),
    NetIncome: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [52634.36] })),
    NetPosition: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [14580.36] })),
    Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20171231'] })),
    Tax: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [45698.36] })),
    TaxableIncome: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [869523.36] })),
    Turnover: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1025.36] })),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'AccountingYear' })

export type AccountingYear = Schema.Schema.Type<typeof AccountingYearSchema>

export const ContractSchema = (() => {
  const M0 = FolderSchema
  const M1 = Schema.Struct({
    Comment: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] })),
    End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
    Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'Contract' })

export type Contract = Schema.Schema.Type<typeof ContractSchema>

export const BankSchema = (() => {
  const M0 = ContractSchema
  const M1 = Schema.Struct({
    ContractReference: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['13587449420F'] }),
    ),
    Designation: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['banque prêt entreprise'] }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'Bank' })

export type Bank = Schema.Schema.Type<typeof BankSchema>

export const BankStatementSchema = (() => {
  const M0 = DocumentSchema
  const M1 = Schema.Struct({
    AccountedOn: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [20201231] })),
    Balance: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1352.63] })),
    Number: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: ['10015848'] })),
    StatementDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160801'] })),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'BankStatement' })

export type BankStatement = Schema.Schema.Type<typeof BankStatementSchema>

export const BusinessGroupSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P45IHFA'] })),
  ModificationDate: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['20190325125042'] }),
  ),
  Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Client Durand'] })),
}).annotate({ identifier: 'BusinessGroup' })

export type BusinessGroup = Schema.Schema.Type<typeof BusinessGroupSchema>

export const CallForDocumentSchema = Schema.Struct({
  Categories: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['ID', 'Invoices']] }),
  ),
  ClientManagement: Schema.optionalKey(Schema.Literals(['no', 'manager', 'adn'])),
  Comment: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first invitation'] })),
  Contact: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
  IsAdmin: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  Message: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ["<p> Bienvenue dans l'espace de l'entreprise SOCIETE </p>"],
    }),
  ),
  Player: Schema.optionalKey(
    Schema.Literals(['guest', 'owner', 'manager', 'assistant', 'collaborator']).annotate({
      jsonSchemaExamples: ['guest'],
    }),
  ),
  PlayerEnd: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190601'] })),
  Signature: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['cordialement'] })),
  Subject: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['invitation sur le coffre'] }),
  ),
}).annotate({ identifier: 'CallForDocument' })

export type CallForDocument = Schema.Schema.Type<typeof CallForDocumentSchema>

export const CollectiveDecisionSchema = (() => {
  const M0 = FolderSchema
  const M1 = Schema.Struct({
    Comment: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['ogm of the company'] }),
    ),
    Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180202'] })),
    DividendDistributions: Schema.optionalKey(
      Schema.Number.annotate({ jsonSchemaExamples: [1025.36] }),
    ),
    DividendDistributionsDate: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['20180203'] }),
    ),
    Event: Schema.optionalKey(
      Schema.Literals([
        'EGM',
        'CGM',
        'OGM',
        'ConstituentAssembly',
        'SolePartner',
        'OtherEvent',
        'Other',
        'Office',
        'ExecutiveCommittee',
        'Consulting',
        'Board',
        'PartnersMeeting',
      ]).annotate({ jsonSchemaExamples: ['EGM'] }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'CollectiveDecision' })

export type CollectiveDecision = Schema.Schema.Type<typeof CollectiveDecisionSchema>

export const LegalEntitySchema = Schema.Struct({
  ArchivalDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160203'] })),
  Comment: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['my brother'] })),
  Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T45IHFA'] })),
  ModificationDate: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['20190325125042'] }),
  ),
  Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
}).annotate({ identifier: 'LegalEntity' })

export type LegalEntity = Schema.Schema.Type<typeof LegalEntitySchema>

export const CompanyEntitySchema = (() => {
  const M0 = LegalEntitySchema
  const M1 = Schema.Struct({
    ApeCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['420F'] })),
    LegalName: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['Mon entreprise Dupond'] }),
    ),
    LegalStatut: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['SAS'] })),
    RegistrationNumber: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['236542158'] }),
    ),
    Type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['EPT'] })),
    VatNumber: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['46546847864'] })),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'CompanyEntity' })

export type CompanyEntity = Schema.Schema.Type<typeof CompanyEntitySchema>

export const ContractualRelationshipSchema = (() => {
  const M0 = ContractSchema
  const M1 = Schema.Struct({
    ContractReference: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['13587449420F'] }),
    ),
    Designation: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['autre contrat'] }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'Contractual-Relationship' })

export type ContractualRelationship = Schema.Schema.Type<typeof ContractualRelationshipSchema>

export const ContractualDocumentSchema = (() => {
  const M0 = DocumentSchema
  const M1 = Schema.Struct({
    Amount: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1001.36'] })),
    Designation: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['contrat client'] }),
    ),
    Reference: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['151465AFHIA'] })),
    StartDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20181128'] })),
    Type: Schema.optionalKey(
      Schema.Literals([
        'contract',
        'engagement-letter',
        'amendment',
        'purchase-order',
        'delivery-order',
        'quotation',
        'other',
      ]).annotate({ jsonSchemaExamples: ['quotation'] }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'ContractualDocument' })

export type ContractualDocument = Schema.Schema.Type<typeof ContractualDocumentSchema>

export const CorporateTaxDeclarationSchema = (() => {
  const M0 = DocumentSchema
  const M1 = Schema.Struct({
    Amount: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({ jsonSchemaExamples: [132.63] }),
    ),
    DeclarationDate: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
    ),
    Order: Schema.optionalKey(
      Schema.Literals([
        '1st advance',
        '2nd advance',
        '3rd advance',
        '4th advance',
        'regularization',
      ]).annotate({ jsonSchemaExamples: ['1st advance'] }),
    ),
    Rate: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({ jsonSchemaExamples: [10.63] }),
    ),
    TaxBase: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({ jsonSchemaExamples: [123.36] }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'CorporateTaxDeclaration' })

export type CorporateTaxDeclaration = Schema.Schema.Type<typeof CorporateTaxDeclarationSchema>

export const CustomerSchema = (() => {
  const M0 = ContractSchema
  const M1 = Schema.Struct({
    CustomerNumber: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['13587449420F'] }),
    ),
    Designation: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['client pièces détachées'] }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'Customer' })

export type Customer = Schema.Schema.Type<typeof CustomerSchema>

export const EmployeeSchema = (() => {
  const M0 = ContractSchema
  const M1 = Schema.Struct({
    ContractType: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['01'] })),
    EmployeeNumber: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['13587FAZCD420F'] }),
    ),
    Function: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['commercial'] })),
    PostalMail: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
    SSNumber: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['1542012365985215'] }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'Employee' })

export type Employee = Schema.Schema.Type<typeof EmployeeSchema>

export const EmployerSchema = (() => {
  const M0 = ContractSchema
  const M1 = Schema.Struct({
    EmployeeNumber: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['13587FAZCD420F'] }),
    ),
    Function: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['commercial'] })),
    SSNumber: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['1542012365985215'] }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'Employer' })

export type Employer = Schema.Schema.Type<typeof EmployerSchema>

export const ExchangeSchema = FolderSchema

export type Exchange = Schema.Schema.Type<typeof ExchangeSchema>

export const ExpenseProofSchema = (() => {
  const M0 = DocumentSchema
  const M1 = Schema.Struct({
    Account: Schema.optionalKey(
      Schema.Literals(['CAB', 'IKM', 'PRK', 'TXI', 'VOY', 'PTT', 'FHR', 'DIV', 'RES']).annotate({
        jsonSchemaExamples: ['CAB'],
      }),
    ),
    ArchivalDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [20211231] })),
    ExpenseDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20200202'] })),
    InclVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1000] })),
    Provider: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['G7'] })),
    Reason: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['taxi'] })),
    Status: Schema.optionalKey(
      Schema.Literals(['R', 'V', 'W']).annotate({ jsonSchemaExamples: ['R'] }),
    ),
    VAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [19.5] })),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'ExpenseProof' })

export type ExpenseProof = Schema.Schema.Type<typeof ExpenseProofSchema>

export const ExpenseReportSchema = (() => {
  const M0 = DocumentSchema
  const M1 = Schema.Struct({
    BeforeVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1000] })),
    ExpenseDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20200202'] })),
    InclVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1200] })),
    ProcessingDate: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['20200203'] }),
    ),
    VAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [19.5] })),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'ExpenseReport' })

export type ExpenseReport = Schema.Schema.Type<typeof ExpenseReportSchema>

export const FollowUpSchema = (() => {
  const M0 = FolderSchema
  const M1 = Schema.Struct({
    ClientManagement: Schema.optionalKey(Schema.Literals(['manager', 'adn', 'null'])),
    Invitation: Schema.optionalKey(
      Schema.Struct({
        Comment: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['salarié invité'] }),
        ),
        PlayerEnd: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190203'] })),
        Status: Schema.optionalKey(
          Schema.NullOr(
            Schema.Literals([
              'on',
              'refused',
              'accepted',
              'finished',
              'expired',
              'waiting for validation',
            ]),
          ).annotate({ jsonSchemaExamples: ['accepted'] }),
        ),
      }),
    ),
    Player: Schema.optionalKey(
      Schema.Literals(['guest', 'manager', 'collaborator', 'owner', 'assistant']).annotate({
        jsonSchemaExamples: ['manager'],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'FollowUp' })

export type FollowUp = Schema.Schema.Type<typeof FollowUpSchema>

export const GroupSchema = Schema.Struct({
  EndDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160203'] })),
  Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T45IHFA'] })),
  Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['RH'] })),
}).annotate({ identifier: 'Group' })

export type Group = Schema.Schema.Type<typeof GroupSchema>

export const GuestInSpaceSchema = Schema.Struct({
  ClientManagement: Schema.optionalKey(Schema.Literals(['no', 'manager', 'adn'])),
  Comment: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first invitation'] })),
  Contact: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
  Folders: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PK8481482'] })),
        Right: Schema.optionalKey(
          Schema.Literals(['read', 'write']).annotate({ jsonSchemaExamples: ['read'] }),
        ),
      }),
    ),
  ),
  GroupIds: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [['PJFIA84', 'PHAJHFJHA']] })),
  ),
  IsAdmin: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  MemberId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PAIHIHFA79TFA'] })),
  Message: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ["<p> Bienvenue dans l'espace de l'entreprise SOCIETE </p>"],
    }),
  ),
  Player: Schema.optionalKey(
    Schema.Literals(['guest', 'owner', 'manager', 'assistant', 'collaborator']).annotate({
      jsonSchemaExamples: ['guest'],
    }),
  ),
  PlayerEnd: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190601'] })),
  Signature: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['cordialement'] })),
  Subject: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['invitation sur le coffre'] }),
  ),
}).annotate({ identifier: 'GuestInSpace' })

export type GuestInSpace = Schema.Schema.Type<typeof GuestInSpaceSchema>

export const InsuranceSchema = (() => {
  const M0 = ContractSchema
  const M1 = Schema.Struct({
    CustomerNumber: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['13587449420F'] }),
    ),
    Designation: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['assurance civile'] }),
    ),
    PolicyNumber: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['13587449420F'] }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'Insurance' })

export type Insurance = Schema.Schema.Type<typeof InsuranceSchema>

export const InvitationSchema = Schema.Struct({
  ClientManagement: Schema.optionalKey(Schema.Literals(['no', 'manager', 'adn'])),
  CodeMethod: Schema.optionalKey(
    Schema.Union([
      Schema.Struct({
        Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1234'] })),
        Type: Schema.optionalKey(Schema.Literal('manual')),
      }),
      Schema.Struct({
        Month: Schema.optionalKey(Schema.String),
        Type: Schema.optionalKey(Schema.Literal('payslip')),
      }),
      Schema.Struct({ Type: Schema.optionalKey(Schema.Literal('SMS')) }),
    ]),
  ),
  EmployeeAccess: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  Folders: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PK8481482'] })),
        Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Social'] })),
        Right: Schema.optionalKey(
          Schema.Literals(['read', 'write']).annotate({ jsonSchemaExamples: ['read'] }),
        ),
      }),
    ),
  ),
  GroupIds: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [['PJFIA84', 'PHAJHFJHA']] })),
  ),
  Groups: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        EndDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20230202'] })),
        Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PK8481482'] })),
        Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Mon Groupe'] })),
      }),
    ),
  ),
  IsAdmin: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  LinkMethod: Schema.optionalKey(
    Schema.Struct({
      Type: Schema.optionalKey(
        Schema.Literals(['Postal', 'Email']).annotate({ jsonSchemaExamples: ['Postal'] }),
      ),
    }),
  ),
  Player: Schema.optionalKey(
    Schema.Literals(['guest', 'owner', 'manager', 'assistant', 'collaborator']).annotate({
      jsonSchemaExamples: ['guest'],
    }),
  ),
  PlayerEnd: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190601'] })),
  Status: Schema.optionalKey(
    Schema.Literals([
      'sent',
      'accepted',
      'refused',
      'expired',
      'finished',
      'waiting for validation',
      'waiting for password and userid',
      'waiting for login',
      'not sent',
      'waiting for invitation',
    ]).annotate({ jsonSchemaExamples: ['accepted'] }),
  ),
}).annotate({ identifier: 'Invitation' })

export type Invitation = Schema.Schema.Type<typeof InvitationSchema>

export const InvitationPersonSchema = Schema.Struct({
  PersonId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PAIHIHFA79TFA'] })),
}).annotate({ identifier: 'InvitationPerson' })

export type InvitationPerson = Schema.Schema.Type<typeof InvitationPersonSchema>

export const InvoiceSchema = (() => {
  const M0 = DocumentSchema
  const M1 = Schema.Struct({
    AccountedOn: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [20201231] })),
    BeforeVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1000] })),
    DueDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [20190130] })),
    InclVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1200] })),
    InvoiceDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20200202'] })),
    Number: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['036459879874'] })),
    PaymentDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [20190131] })),
    Type: Schema.optionalKey(
      Schema.Literals([
        'commercial-invoice',
        'credit-note',
        'amending-invoice',
        'self-billing',
        'credit-self-billing',
        'down-payment-invoice',
        'informations-invoice',
      ]).annotate({ jsonSchemaExamples: ['commercial-invoice'] }),
    ),
    VAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [19.5] })),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'Invoice' })

export type Invoice = Schema.Schema.Type<typeof InvoiceSchema>

export const LegalSchema = Schema.Struct({
  IdentificationNumber: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['548'] })),
  RegistrationDate: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['20190325'] }),
  ),
  RegistrationNumber: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['123456'] }),
  ),
  VATNumber: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['123'] })),
}).annotate({ identifier: 'Legal' })

export type Legal = Schema.Schema.Type<typeof LegalSchema>

export const LoanSchema = (() => {
  const M0 = ContractSchema
  const M1 = Schema.Struct({
    Amount: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({ jsonSchemaExamples: [1000] }),
    ),
    Category: Schema.optionalKey(
      Schema.Literals([
        'debt spreading',
        'bank loan',
        'current account',
        'overdraft agreement',
        'leasing',
        'obligation',
      ]).annotate({ jsonSchemaExamples: ['debt spreading'] }),
    ),
    Designation: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['emprunt entreprise'] }),
    ),
    DueAmount: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({ jsonSchemaExamples: [1000.6] }),
    ),
    MonthsNumber: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [12] })),
    Rate: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({ jsonSchemaExamples: [2.5] }),
    ),
    TotalCost: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({ jsonSchemaExamples: [10200] }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'Loan' })

export type Loan = Schema.Schema.Type<typeof LoanSchema>

export const MessageSchema = Schema.Struct({
  Author: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PKPOFJA7655TFA'] })),
  Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T45IHFA'] })),
  Level: Schema.optionalKey(
    Schema.Literals(['confidential', 'regular']).annotate({ jsonSchemaExamples: ['confidential'] }),
  ),
  MessageDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160203'] })),
  ModificationAuthor: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['P8Y80FAVUV24'] }),
  ),
  ModificationDate: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['20190325125042'] }),
  ),
  Text: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['<p> hello world </p>'] }),
  ),
}).annotate({ identifier: 'Message' })

export type Message = Schema.Schema.Type<typeof MessageSchema>

export const ModifyCollectSchema = Schema.Struct({
  Categories: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [['ID', 'Invoices']] })),
  ),
  ClientManagement: Schema.optionalKey(Schema.Literals(['no', 'manager', 'adn'])),
  IsAdmin: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  Player: Schema.optionalKey(
    Schema.Literals(['guest', 'owner', 'manager', 'assistant', 'collaborator']).annotate({
      jsonSchemaExamples: ['guest'],
    }),
  ),
  PlayerEnd: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190601'] })),
}).annotate({ identifier: 'ModifyCollect' })

export type ModifyCollect = Schema.Schema.Type<typeof ModifyCollectSchema>

export const ModifyInvitationSchema = Schema.Struct({
  ClientManagement: Schema.optionalKey(Schema.Literals(['no', 'manager', 'adn'])),
  Folders: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PK8481482'] })),
        Right: Schema.optionalKey(
          Schema.Literals(['read', 'write']).annotate({ jsonSchemaExamples: ['read'] }),
        ),
      }),
    ),
  ),
  GroupIds: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [['PJFIA84', 'PHAJHFJHA']] })),
  ),
  IsAdmin: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  Player: Schema.optionalKey(
    Schema.Literals(['guest', 'owner', 'manager', 'assistant', 'collaborator']).annotate({
      jsonSchemaExamples: ['guest'],
    }),
  ),
  PlayerEnd: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190601'] })),
}).annotate({ identifier: 'ModifyInvitation' })

export type ModifyInvitation = Schema.Schema.Type<typeof ModifyInvitationSchema>

export const OtherTaxSchema = (() => {
  const M0 = DocumentSchema
  const M1 = Schema.Struct({
    Amount: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({ jsonSchemaExamples: [132.63] }),
    ),
    DeclarationDate: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
    ),
    Reference: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['décla CFE'] })),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'OtherTax' })

export type OtherTax = Schema.Schema.Type<typeof OtherTaxSchema>

export const PasswordSchema = Schema.Struct({
  Comment: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['mon compte google'] }),
  ),
  Designation: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['compte google'] }),
  ),
  Ident: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['test'] })),
  Link: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['https://www.google.fr'] }),
  ),
  Password: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['azerty'] })),
}).annotate({ identifier: 'Password' })

export type Password = Schema.Schema.Type<typeof PasswordSchema>

export const PaySlipSchema = (() => {
  const M0 = DocumentSchema
  const M1 = Schema.Struct({
    Begin: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160801'] })),
    EmployeeContributions: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({ jsonSchemaExamples: [2000.5] }),
    ),
    EmployerContributions: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({ jsonSchemaExamples: [400.5] }),
    ),
    End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160831'] })),
    FixedGrossAmount: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({ jsonSchemaExamples: [1352.63] }),
    ),
    NetAmount: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({ jsonSchemaExamples: [1005.63] }),
    ),
    TotalGrossAmount: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({ jsonSchemaExamples: [1548.63] }),
    ),
    Vacation: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({ jsonSchemaExamples: [20.5] }),
    ),
    VariableGrossAmount: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({ jsonSchemaExamples: [132.63] }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'PaySlip' })

export type PaySlip = Schema.Schema.Type<typeof PaySlipSchema>

export const PayrollSchema = (() => {
  const M0 = DocumentSchema
  const M1 = Schema.Struct({
    Begin: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160801'] })),
    EmployeeContributions: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({ jsonSchemaExamples: [1352.63] }),
    ),
    EmployerContributions: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({ jsonSchemaExamples: [132.63] }),
    ),
    End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160831'] })),
    NetAmount: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({ jsonSchemaExamples: [1005.63] }),
    ),
    TotalGrossAmount: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({ jsonSchemaExamples: [1548.63] }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'Payroll' })

export type Payroll = Schema.Schema.Type<typeof PayrollSchema>

export const PersonSchema = (() => {
  const M0 = LegalEntitySchema
  const M1 = Schema.Struct({
    Address: Schema.optionalKey(
      Schema.Struct({
        City: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Paris'] })),
        Complement: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['batiment A'] }),
        ),
        Country: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['France'] })),
        Street: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['2, rue du chateau'] }),
        ),
        ZipCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['75001'] })),
      }),
    ),
    Birth: Schema.optionalKey(
      Schema.Struct({
        Date: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [19671231] }),
        ),
        Place: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Lille'] })),
      }),
    ),
    Email: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['bertrand@monmail.com'] }),
    ),
    FirstName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Bertrand'] })),
    Function: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['employee', 'provider']] }),
    ),
    MemberId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P1A6FD090A'] })),
    Mobile: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['+33606060606'] })),
    Sex: Schema.optionalKey(
      Schema.Literals(['male', 'female']).annotate({ jsonSchemaExamples: ['male'] }),
    ),
    Validated: Schema.optionalKey(
      Schema.Literals(['true', 'false']).annotate({ jsonSchemaExamples: ['true'] }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'Person' })

export type Person = Schema.Schema.Type<typeof PersonSchema>

export const PortfolioSchema = (() => {
  const M0 = FolderSchema
  const M1 = Schema.Struct({
    Designation: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['My Portfolio'] }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'Portfolio' })

export type Portfolio = Schema.Schema.Type<typeof PortfolioSchema>

export const ProfessionalPropertiesSchema = (() => {
  const M0 = FolderSchema
  const M1 = Schema.Struct({
    Comment: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Peugeot Lyon'] })),
    DateIn: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20201802'] })),
    DateOut: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20201802'] })),
    Designation: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['peugeot siège'] }),
    ),
    Value: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1500.23] })),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'ProfessionalProperties' })

export type ProfessionalProperties = Schema.Schema.Type<typeof ProfessionalPropertiesSchema>

export const ProfessionalVehicleSchema = (() => {
  const M0 = ProfessionalPropertiesSchema
  const M1 = Schema.Struct({
    Brand: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Renault'] })),
    CompanyTax: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
    Model: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Clio'] })),
    RegistrationDate: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['20181231'] }),
    ),
    RegistrationNumber: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['AA001AA'] }),
    ),
    Type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['car'] })),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'ProfessionalVehicle' })

export type ProfessionalVehicle = Schema.Schema.Type<typeof ProfessionalVehicleSchema>

export const ProviderSchema = (() => {
  const M0 = ContractSchema
  const M1 = Schema.Struct({
    About: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier fournisseur </b>'] }),
    ),
    Designation: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['fournisseur pièces détachées'] }),
    ),
    ProviderNumber: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['13587449420F'] }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'Provider' })

export type Provider = Schema.Schema.Type<typeof ProviderSchema>

export const SectionSchema = Schema.Struct({
  Keywords: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [['paris', 'comptabilité']] })),
  ),
  Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Journal'] })),
  State: Schema.optionalKey(
    Schema.Literals(['folded', 'unfolded', 'hidden']).annotate({ jsonSchemaExamples: ['folded'] }),
  ),
  Type: Schema.optionalKey(
    Schema.Literals([
      'about',
      'notes',
      'documents',
      'tasks',
      'codes',
      'subfolders',
      'contacts',
      'any other specific type',
    ]).annotate({ jsonSchemaExamples: ['notes'] }),
  ),
}).annotate({ identifier: 'Section' })

export type Section = Schema.Schema.Type<typeof SectionSchema>

export const SessionSchema = Schema.Struct({
  MemberId: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['PIFIAJHNFA972BUBF'] }),
  ),
  Scope: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['collaborator'] })),
}).annotate({ identifier: 'Session' })

export type Session = Schema.Schema.Type<typeof SessionSchema>

export const SocialContractSchema = (() => {
  const M0 = DocumentSchema
  const M1 = Schema.Struct({
    ContractDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190202'] })),
    ContractDuration: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['6 mois'] }),
    ),
    ContractualChange: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['augmentation'] }),
    ),
    Position: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['cadre'] })),
    WageDevelopments: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({ jsonSchemaExamples: [1548.63] }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'SocialContract' })

export type SocialContract = Schema.Schema.Type<typeof SocialContractSchema>

export const SocialDeclarationSchema = (() => {
  const M0 = DocumentSchema
  const M1 = Schema.Struct({
    Amount: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({ jsonSchemaExamples: [132.63] }),
    ),
    DeclarationDate: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'SocialDeclaration' })

export type SocialDeclaration = Schema.Schema.Type<typeof SocialDeclarationSchema>

export const SocialRegimeSchema = (() => {
  const M0 = ContractSchema
  const M1 = Schema.Struct({
    About: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier fournisseur </b>'] }),
    ),
    Designation: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['fournisseur pièces détachées'] }),
    ),
    Periodicity: Schema.optionalKey(
      Schema.Literals(['monthly', 'quarterly', 'half-yearly', 'annual', 'null']).annotate({
        jsonSchemaExamples: ['monthly'],
      }),
    ),
    Type: Schema.optionalKey(
      Schema.Literals(['mandatory', 'optional', 'null']).annotate({
        jsonSchemaExamples: ['mandatory'],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'SocialRegime' })

export type SocialRegime = Schema.Schema.Type<typeof SocialRegimeSchema>

export const SpaceSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P12345'] })),
  Logo: Schema.optionalKey(
    Schema.Struct({
      Content64Encoded: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['PHNUOAFAFOPFAF'] }),
      ),
      Extension: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['png'] })),
    }),
  ),
  ModificationDate: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['20190325125042'] }),
  ),
  Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Mon Entreprise'] })),
  Type: Schema.optionalKey(
    Schema.Literals(['private', 'enterprise', 'company', 'association']).annotate({
      jsonSchemaExamples: ['company'],
    }),
  ),
}).annotate({ identifier: 'Space' })

export type Space = Schema.Schema.Type<typeof SpaceSchema>

export const SpacesInvoicingSchema = (() => {
  const M0 = DocumentSchema
  const M1 = Schema.Struct({
    InvoiceNumber: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['A123'] })),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'SpacesInvoicing' })

export type SpacesInvoicing = Schema.Schema.Type<typeof SpacesInvoicingSchema>

export const TaxContractSchema = (() => {
  const M0 = FolderSchema
  const M1 = Schema.Struct({
    Comment: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['ogm of the company'] }),
    ),
    Designation: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['année 2019'] })),
    End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20181231'] })),
    Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20171231'] })),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'TaxContract' })

export type TaxContract = Schema.Schema.Type<typeof TaxContractSchema>

export const TriggerSchema = Schema.Struct({
  Date: Schema.optionalKey(Schema.String),
  Event: Schema.optionalKey(Schema.Literals(['person', 'collect', 'document'])),
}).annotate({ identifier: 'Trigger' })

export type Trigger = Schema.Schema.Type<typeof TriggerSchema>

export const VATDeclarationSchema = (() => {
  const M0 = DocumentSchema
  const M1 = Schema.Struct({
    Begin: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160801'] })),
    CollectedVAT: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({ jsonSchemaExamples: [1548.63] }),
    ),
    CreditVAT: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({ jsonSchemaExamples: [400.5] }),
    ),
    DeductibleVAT: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({ jsonSchemaExamples: [20.5] }),
    ),
    End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160831'] })),
    ExemptTurnover: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({ jsonSchemaExamples: [132.63] }),
    ),
    Number: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['153126'] })),
    PayableVAT: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({ jsonSchemaExamples: [2000.5] }),
    ),
    TaxableTurnover: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({ jsonSchemaExamples: [1352.63] }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'VATDeclaration' })

export type VATDeclaration = Schema.Schema.Type<typeof VATDeclarationSchema>

export const GmaAuthSecurityScheme = {
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://sandbox.gerermesaffaires.com/openid/v1/authorize',
      refreshUrl: 'https://sandbox.gerermesaffaires.com/openid/v1/token',
      scopes: {
        box: '*Originally missing*',
        collaborator: 'blue access',
        hub: '*Originally missing*',
        owner: 'green access',
      },
      tokenUrl: 'https://sandbox.gerermesaffaires.com/openid/v1/token',
    },
    clientCredentials: {
      refreshUrl: 'https://sandbox.gerermesaffaires.com/openid/v1/token',
      scopes: { box: '*Originally missing*', hub: '*Originally missing*', robot: 'server access' },
      tokenUrl: 'https://sandbox.gerermesaffaires.com/openid/v1/token',
    },
  },
  type: 'oauth2',
}

export const AccountingYearRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            About: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
            ),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['ogm of the company'] }),
            ),
            End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20181231'] })),
            Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
            Keywords: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                jsonSchemaExamples: [['paris', 'comptabilité']],
              }),
            ),
            Level: Schema.optionalKey(
              Schema.Literals(['confidential', 'regular', 'public']).annotate({
                jsonSchemaExamples: ['confidential'],
              }),
            ),
            NetIncome: Schema.optionalKey(
              Schema.Number.annotate({ jsonSchemaExamples: [52634.36] }),
            ),
            NetPosition: Schema.optionalKey(
              Schema.Number.annotate({ jsonSchemaExamples: [14580.36] }),
            ),
            Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180101'] })),
            Tax: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [45698.36] })),
            TaxableIncome: Schema.optionalKey(
              Schema.Number.annotate({ jsonSchemaExamples: [869523.36] }),
            ),
            Turnover: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1025.36] })),
          }),
        ),
      ),
    },
  },
  description: 'AccountingYear to add',
  required: true,
}
export const BSpaceRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            Logo: Schema.optionalKey(
              Schema.Struct({
                Content64Encoded: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['NIFHAZFA07GA='] }),
                ),
                Name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['toto.png'] }),
                ),
              }),
            ),
            Name: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Mon Entreprise'] }),
            ),
            TemplateSpaceId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['PKOJOFOFKAOKF'] }),
            ),
            Type: Schema.optionalKey(
              Schema.Literals(['enterprise', 'company', 'association']).annotate({
                jsonSchemaExamples: ['company'],
              }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'Space to add (except private)',
  required: true,
}
export const BankRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            About: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
            ),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
            ),
            ContractReference: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['13587449420F'] }),
            ),
            Designation: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['client pièces détachées'] }),
            ),
            End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
            Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
            Keywords: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                jsonSchemaExamples: [['paris', 'comptabilité']],
              }),
            ),
            Level: Schema.optionalKey(
              Schema.Literals(['confidential', 'regular', 'public']).annotate({
                jsonSchemaExamples: ['confidential'],
              }),
            ),
            Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
          }),
        ),
      ),
    },
  },
  description: 'Bank to add (except name, class and archivaldate)',
  required: true,
}
export const BankStatementRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Union([
            Schema.Struct({
              Balance: Schema.optionalKey(
                Schema.Number.annotate({ jsonSchemaExamples: [1352.63] }),
              ),
              DocumentId: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
              ),
              Number: Schema.optionalKey(
                Schema.Number.annotate({ jsonSchemaExamples: ['10015848'] }),
              ),
              StatementDate: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
              ),
            }),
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
              Balance: Schema.optionalKey(
                Schema.Number.annotate({ jsonSchemaExamples: [1352.63] }),
              ),
              Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
              Comment: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
              ),
              Date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20161203'] }),
              ),
              File: Schema.optionalKey(
                Schema.Struct({
                  Content64Encoded: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
                  ),
                  Name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
                  ),
                }),
              ),
              Number: Schema.optionalKey(
                Schema.Number.annotate({ jsonSchemaExamples: ['10015848'] }),
              ),
              StatementDate: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
              ),
              Title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
              ),
            }),
          ]),
        ),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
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
            Balance: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1352.63] })),
            Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
            ),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
            File: Schema.optionalKey(Schema.instanceOf(File)),
            Number: Schema.optionalKey(
              Schema.Number.annotate({ jsonSchemaExamples: ['10015848'] }),
            ),
            StatementDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
            ),
            Title: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
            ),
          }),
        ),
      ),
    },
  },
  description:
    'Bank statement to add (either DocumentId,StatementDate either (File,Name,Content64Encoded,Title,StatementDate) is mandatory)',
  required: true,
}
export const BusinessGroupRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            Name: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Client Durand'] }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'BusinessGroup to add',
  required: true,
}
export const CollectiveDecisionRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            About: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
            ),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['ogm of the company'] }),
            ),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180202'] })),
            DividendDistributions: Schema.optionalKey(
              Schema.Number.annotate({ jsonSchemaExamples: [1025.36] }),
            ),
            DividendDistributionsDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20180203'] }),
            ),
            Event: Schema.optionalKey(
              Schema.Literals([
                'EGM',
                'CGM',
                'OGM',
                'ConstituentAssembly',
                'SolePartner',
                'OtherEvent',
                'Other',
                'Office',
                'ExecutiveCommittee',
                'Consulting',
                'Board',
                'PartnersMeeting',
              ]).annotate({
                description:
                  "for space type 'company' enums allowed are  'EGM','CGM','OGM','ConstituentAssembly','SolePartner','OtherEvent','Office','ExecutiveCommittee','Consulting','Board','PartnersMeeting' and for space type 'association' enums allowed are 'EGM','CGM','OGM','Other','Office','ExecutiveCommittee'",
                jsonSchemaExamples: ['EGM'],
              }),
            ),
            Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
            Keywords: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                jsonSchemaExamples: [['paris', 'comptabilité']],
              }),
            ),
            Level: Schema.optionalKey(
              Schema.Literals(['confidential', 'regular', 'public']).annotate({
                jsonSchemaExamples: ['confidential'],
              }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'CollectiveDecision to add',
  required: true,
}
export const CommonFolderRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            About: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
            ),
            ArchivalDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20160203'] }),
            ),
            Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
            Keywords: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                jsonSchemaExamples: [['paris', 'comptabilité']],
              }),
            ),
            Level: Schema.optionalKey(
              Schema.Literals(['confidential', 'regular', 'public']).annotate({
                jsonSchemaExamples: ['confidential'],
              }),
            ),
            Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
            Rights: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          }),
        ),
      ),
    },
  },
  description: 'Common Folder to add',
  required: true,
}
export const CompanyEntityRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            ApeCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['420F'] })),
            ArchivalDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20160203'] }),
            ),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['my brother'] }),
            ),
            LegalName: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Mon entreprise Dupond'] }),
            ),
            LegalStatut: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['SAS'] }),
            ),
            Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
            RegistrationNumber: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['236542158'] }),
            ),
            Type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['EPT'] })),
            VatNumber: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['46546847864'] }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'Company to add Name or LegalName are mandatory',
  required: true,
}
export const ContractualDocumentRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Union([
            Schema.Struct({
              Amount: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['1001.36'] }),
              ),
              Designation: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['contrat client'] }),
              ),
              DocumentId: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
              ),
              Reference: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['151465AFHIA'] }),
              ),
              StartDate: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20181128'] }),
              ),
              Type: Schema.optionalKey(
                Schema.Literals([
                  'contract',
                  'engagement-letter',
                  'amendment',
                  'purchase-order',
                  'delivery-order',
                  'quotation',
                  'other',
                ]).annotate({ jsonSchemaExamples: ['quotation'] }),
              ),
            }),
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
              Amount: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['1001.36'] }),
              ),
              Author: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
              ),
              Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
              Comment: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
              ),
              Date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20161203'] }),
              ),
              Designation: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['contrat client'] }),
              ),
              File: Schema.optionalKey(
                Schema.Struct({
                  Content64Encoded: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
                  ),
                  Name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
                  ),
                }),
              ),
              Reference: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['151465AFHIA'] }),
              ),
              StartDate: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20181128'] }),
              ),
              Title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
              ),
              Type: Schema.optionalKey(
                Schema.Literals([
                  'contract',
                  'engagement-letter',
                  'amendment',
                  'purchase-order',
                  'delivery-order',
                  'quotation',
                  'other',
                ]).annotate({ jsonSchemaExamples: ['quotation'] }),
              ),
            }),
          ]),
        ),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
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
            Amount: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1001.36'] })),
            Author: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
            ),
            Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
            ),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
            Designation: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['contrat client'] }),
            ),
            File: Schema.optionalKey(Schema.instanceOf(File)),
            Reference: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['151465AFHIA'] }),
            ),
            StartDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20181128'] }),
            ),
            Title: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
            ),
            Type: Schema.optionalKey(
              Schema.Literals([
                'contract',
                'engagement-letter',
                'amendment',
                'purchase-order',
                'delivery-order',
                'quotation',
                'other',
              ]).annotate({ jsonSchemaExamples: ['quotation'] }),
            ),
          }),
        ),
      ),
    },
  },
  description:
    'Document to add (either DocumentId either (File,Name,Content64Encoded,Title) is mandatory)',
  required: true,
}
export const CorporateTaxDeclarationRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Union([
            Schema.Struct({
              Amount: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [132.63] }),
              ),
              DeclarationDate: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
              ),
              DocumentId: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
              ),
              Order: Schema.optionalKey(
                Schema.Literals([
                  '1st advance',
                  '2nd advance',
                  '3rd advance',
                  '4th advance',
                  'regularization',
                ]).annotate({ jsonSchemaExamples: ['1st advance'] }),
              ),
              Rate: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [10.63] }),
              ),
              TaxBase: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [123.36] }),
              ),
            }),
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
              Amount: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [132.63] }),
              ),
              Author: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
              ),
              Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
              Comment: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
              ),
              Date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20161203'] }),
              ),
              DeclarationDate: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
              ),
              File: Schema.optionalKey(
                Schema.Struct({
                  Content64Encoded: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
                  ),
                  Name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
                  ),
                }),
              ),
              Order: Schema.optionalKey(
                Schema.Literals([
                  '1st advance',
                  '2nd advance',
                  '3rd advance',
                  '4th advance',
                  'regularization',
                ]).annotate({ jsonSchemaExamples: ['1st advance'] }),
              ),
              Rate: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [10.63] }),
              ),
              TaxBase: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [123.36] }),
              ),
              Title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
              ),
            }),
          ]),
        ),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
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
            Amount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [132.63] }),
            ),
            Author: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
            ),
            Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
            ),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
            DeclarationDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
            ),
            File: Schema.optionalKey(Schema.instanceOf(File)),
            Order: Schema.optionalKey(
              Schema.Literals([
                '1st advance',
                '2nd advance',
                '3rd advance',
                '4th advance',
                'regularization',
              ]).annotate({ jsonSchemaExamples: ['1st advance'] }),
            ),
            Rate: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [10.63] }),
            ),
            TaxBase: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [123.36] }),
            ),
            Title: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
            ),
          }),
        ),
      ),
    },
  },
  description:
    'Corporate tax declaration to add (either (DeclarationDate,DocumentId) either (File,Name,Content64Encoded,Title,DeclarationDate) is mandatory)',
  required: true,
}
export const CreateInvitationRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            ClientManagement: Schema.optionalKey(Schema.Literals(['no', 'manager', 'adn'])),
            EmployeeAccess: Schema.optionalKey(
              Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
            ),
            Folders: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  Id: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['PK8481482'] }),
                  ),
                  Right: Schema.optionalKey(
                    Schema.Literals(['read', 'write']).annotate({ jsonSchemaExamples: ['read'] }),
                  ),
                }),
              ),
            ),
            GroupIds: Schema.optionalKey(
              Schema.Array(
                Schema.String.annotate({ jsonSchemaExamples: [['PJFIA84', 'PHAJHFJHA']] }),
              ),
            ),
            IsAdmin: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
            Player: Schema.optionalKey(
              Schema.Literals(['guest', 'owner', 'manager', 'assistant', 'collaborator']).annotate({
                jsonSchemaExamples: ['guest'],
              }),
            ),
            PlayerEnd: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20190601'] }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'Invitation to create',
  required: true,
}
export const CustomerRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            About: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
            ),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
            ),
            CustomerNumber: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['13587449420F'] }),
            ),
            Designation: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['client pièces détachées'] }),
            ),
            End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
            Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
            Keywords: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                jsonSchemaExamples: [['paris', 'comptabilité']],
              }),
            ),
            Level: Schema.optionalKey(
              Schema.Literals(['confidential', 'regular', 'public']).annotate({
                jsonSchemaExamples: ['confidential'],
              }),
            ),
            PortfolioId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['T1OJFOAZ7449420F'] }),
            ),
            Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
          }),
        ),
      ),
    },
  },
  description: 'Customer to add (except name, class and archivaldate)',
  required: true,
}
export const DetailsRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            Address: Schema.optionalKey(
              Schema.Struct({
                City: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Paris'] })),
                Complement: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['batiment A'] }),
                ),
                Country: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['France'] }),
                ),
                Street: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['2, rue du chateau'] }),
                ),
                ZipCode: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['75001'] }),
                ),
              }),
            ),
            Designation: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Office'] }),
            ),
            Email: Schema.optionalKey(
              Schema.Array(
                Schema.String.annotate({ jsonSchemaExamples: [['bertrand@monmail.com']] }),
              ),
            ),
            Phone: Schema.optionalKey(
              Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [['+33606060606']] })),
            ),
          }),
        ),
      ),
    },
  },
  description: 'Contact details to add or replace (Designation and Phone or Mail are mandatory)',
  required: true,
}
export const DocumentRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Union([
            Schema.Struct({
              DocumentId: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
              ),
            }),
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
              Date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20161203'] }),
              ),
              File: Schema.optionalKey(
                Schema.Struct({
                  Content64Encoded: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
                  ),
                  Name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
                  ),
                }),
              ),
              Title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
              ),
            }),
          ]),
        ),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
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
            File: Schema.optionalKey(Schema.instanceOf(File)),
            Title: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
            ),
          }),
        ),
      ),
    },
  },
  description:
    'Document to add (either DocumentId either (File,Name,Content64Encoded,Title) is mandatory)',
  required: true,
}
export const DocumentsRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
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
    },
    'multipart/form-data': {
      schema: resolver(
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
    },
  },
  description: 'Document to add',
  required: true,
}
export const EmployeeRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            About: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
            ),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
            ),
            ContractType: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['01'] }),
            ),
            EmployeeNumber: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['13587FAZCD420F'] }),
            ),
            End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
            Function: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['commercial'] }),
            ),
            Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
            Keywords: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                jsonSchemaExamples: [['paris', 'comptabilité']],
              }),
            ),
            Level: Schema.optionalKey(
              Schema.Literals(['confidential', 'regular', 'public']).annotate({
                jsonSchemaExamples: ['confidential'],
              }),
            ),
            PostalMail: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
            SSNumber: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['1542012365985215'] }),
            ),
            Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
          }),
        ),
      ),
    },
  },
  description: 'Employee to add (except name, class and archivaldate)',
  required: true,
}
export const ExpenseProofRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Union([
            Schema.Struct({
              Account: Schema.optionalKey(
                Schema.Literals([
                  'CAB',
                  'IKM',
                  'PRK',
                  'TXI',
                  'VOY',
                  'PTT',
                  'FHR',
                  'DIV',
                  'RES',
                ]).annotate({ jsonSchemaExamples: ['CAB'] }),
              ),
              ArchivalDate: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: [20211231] }),
              ),
              BeforeVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1000] })),
              DocumentId: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
              ),
              ExpenseDate: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20200202'] }),
              ),
              ExpenseReportId: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['PFOIAHF874984'] }),
              ),
              Provider: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['G7'] })),
              Reason: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['taxi'] })),
              Status: Schema.optionalKey(
                Schema.Literals(['R', 'V', 'W']).annotate({ jsonSchemaExamples: ['R'] }),
              ),
              VAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [19.5] })),
            }),
            Schema.Struct({
              Account: Schema.optionalKey(
                Schema.Literals([
                  'CAB',
                  'IKM',
                  'PRK',
                  'TXI',
                  'VOY',
                  'PTT',
                  'FHR',
                  'DIV',
                  'RES',
                ]).annotate({ jsonSchemaExamples: ['CAB'] }),
              ),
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
              ArchivalDate: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: [20211231] }),
              ),
              Author: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
              ),
              BeforeVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1000] })),
              Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
              Comment: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
              ),
              Date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20161203'] }),
              ),
              ExpenseDate: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20200202'] }),
              ),
              ExpenseReportId: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['PFOIAHF874984'] }),
              ),
              File: Schema.optionalKey(
                Schema.Struct({
                  Content64Encoded: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
                  ),
                  Name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
                  ),
                }),
              ),
              Provider: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['G7'] })),
              Reason: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['taxi'] })),
              Status: Schema.optionalKey(
                Schema.Literals(['R', 'V', 'W']).annotate({ jsonSchemaExamples: ['R'] }),
              ),
              Title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
              ),
              VAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [19.5] })),
            }),
          ]),
        ),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            Account: Schema.optionalKey(
              Schema.Literals([
                'CAB',
                'IKM',
                'PRK',
                'TXI',
                'VOY',
                'PTT',
                'FHR',
                'DIV',
                'RES',
              ]).annotate({ jsonSchemaExamples: ['CAB'] }),
            ),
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
            ArchivalDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: [20211231] }),
            ),
            Author: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
            ),
            BeforeVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1000] })),
            Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
            ),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
            ExpenseDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20200202'] }),
            ),
            ExpenseReportId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['PFOIAHF874984'] }),
            ),
            File: Schema.optionalKey(Schema.instanceOf(File)),
            Provider: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['G7'] })),
            Reason: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['taxi'] })),
            Status: Schema.optionalKey(
              Schema.Literals(['R', 'V', 'W']).annotate({ jsonSchemaExamples: ['R'] }),
            ),
            Title: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
            ),
            VAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [19.5] })),
          }),
        ),
      ),
    },
  },
  description:
    'Expense proof to add (either DocumentId, ExpenseDate either (File,Name,Content64Encoded,Title,ExpenseDate) is mandatory)',
  required: true,
}
export const ExpenseReportRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Union([
            Schema.Struct({
              BeforeVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1000] })),
              Date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20161203'] }),
              ),
              DocumentId: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
              ),
              ExpenseDate: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20200202'] }),
              ),
              InclVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1200] })),
              ProcessingDate: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20200203'] }),
              ),
              VAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [19.5] })),
            }),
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
              BeforeVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1000] })),
              Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
              Comment: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
              ),
              Date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20161203'] }),
              ),
              ExpenseDate: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20200202'] }),
              ),
              File: Schema.optionalKey(
                Schema.Struct({
                  Content64Encoded: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
                  ),
                  Name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
                  ),
                }),
              ),
              InclVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1200] })),
              ProcessingDate: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20200203'] }),
              ),
              Title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
              ),
              VAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [19.5] })),
            }),
          ]),
        ),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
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
            BeforeVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1000] })),
            Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
            ),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
            ExpenseDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20200202'] }),
            ),
            File: Schema.optionalKey(Schema.instanceOf(File)),
            InclVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1200] })),
            ProcessingDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20200203'] }),
            ),
            Title: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
            ),
            VAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [19.5] })),
          }),
        ),
      ),
    },
  },
  description:
    'expense proof to add (either DocumentId, ExpenseDate either (File,Name,Content64Encoded,Title,ExpenseDate) is mandatory)',
  required: true,
}
export const FolderRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            About: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
            ),
            ArchivalDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20160203'] }),
            ),
            Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
            Keywords: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                jsonSchemaExamples: [['paris', 'comptabilité']],
              }),
            ),
            Level: Schema.optionalKey(
              Schema.Literals(['confidential', 'regular', 'public']).annotate({
                jsonSchemaExamples: ['confidential'],
              }),
            ),
            Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
          }),
        ),
      ),
    },
  },
  description: 'Folder to add',
  required: true,
}
export const GroupRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            EndDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20160203'] }),
            ),
            Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['RH'] })),
          }),
        ),
      ),
    },
  },
  description: 'Group',
  required: true,
}
export const HubDocumentsRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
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
    },
    'multipart/form-data': {
      schema: resolver(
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
    },
  },
  description: 'Document to add',
  required: true,
}
export const InsuranceRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            About: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
            ),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
            ),
            CustomerNumber: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['13587449420F'] }),
            ),
            Designation: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['client pièces détachées'] }),
            ),
            End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
            Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
            Keywords: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                jsonSchemaExamples: [['paris', 'comptabilité']],
              }),
            ),
            Level: Schema.optionalKey(
              Schema.Literals(['confidential', 'regular', 'public']).annotate({
                jsonSchemaExamples: ['confidential'],
              }),
            ),
            PolicyNumber: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['1358'] }),
            ),
            Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
          }),
        ),
      ),
    },
  },
  description: 'Insurance to add (except name, class and archivaldate)',
  required: true,
}
export const InvoiceRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Union([
            Schema.Struct({
              BeforeVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1000] })),
              Date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20161203'] }),
              ),
              DocumentId: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
              ),
              DueDate: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: [20190130] }),
              ),
              InclVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1200] })),
              InvoiceDate: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20200202'] }),
              ),
              Number: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['036459879874'] }),
              ),
              PaymentDate: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: [20190131] }),
              ),
              Type: Schema.optionalKey(
                Schema.Literals([
                  'commercial-invoice',
                  'credit-note',
                  'amending-invoice',
                  'self-billing',
                  'credit-self-billing',
                  'down-payment-invoice',
                  'informations-invoice',
                ]).annotate({ jsonSchemaExamples: ['commercial-invoice'] }),
              ),
              VAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [19.5] })),
            }),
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
              BeforeVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1000] })),
              Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
              Comment: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
              ),
              Date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20161203'] }),
              ),
              DueDate: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: [20190130] }),
              ),
              File: Schema.optionalKey(
                Schema.Struct({
                  Content64Encoded: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
                  ),
                  Name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
                  ),
                }),
              ),
              InclVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1200] })),
              InvoiceDate: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20200202'] }),
              ),
              Number: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['036459879874'] }),
              ),
              PaymentDate: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: [20190131] }),
              ),
              Title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
              ),
              Type: Schema.optionalKey(
                Schema.Literals([
                  'commercial-invoice',
                  'credit-note',
                  'amending-invoice',
                  'self-billing',
                  'credit-self-billing',
                  'down-payment-invoice',
                  'informations-invoice',
                ]).annotate({ jsonSchemaExamples: ['commercial-invoice'] }),
              ),
              VAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [19.5] })),
            }),
          ]),
        ),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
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
            BeforeVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1000] })),
            Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
            ),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
            DueDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [20190130] })),
            File: Schema.optionalKey(Schema.instanceOf(File)),
            InclVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1200] })),
            InvoiceDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20200202'] }),
            ),
            Number: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['036459879874'] }),
            ),
            PaymentDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: [20190131] }),
            ),
            Title: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
            ),
            Type: Schema.optionalKey(
              Schema.Literals([
                'commercial-invoice',
                'credit-note',
                'amending-invoice',
                'self-billing',
                'credit-self-billing',
                'down-payment-invoice',
                'informations-invoice',
              ]).annotate({ jsonSchemaExamples: ['commercial-invoice'] }),
            ),
            VAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [19.5] })),
          }),
        ),
      ),
    },
  },
  description:
    'Invoice to add (either DocumentId, InvoiceDate either (File,Name,Content64Encoded,Title,InvoiceDate) is mandatory)',
  required: true,
}
export const LoanRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            About: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
            ),
            Amount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [1000] }),
            ),
            Category: Schema.optionalKey(
              Schema.Literals([
                'debt spreading',
                'bank loan',
                'current account',
                'overdraft agreement',
                'leasing',
                'obligation',
              ]).annotate({ jsonSchemaExamples: ['debt spreading'] }),
            ),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
            ),
            Designation: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['emprunt entreprise'] }),
            ),
            DueAmount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [1000.6] }),
            ),
            End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
            Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
            Keywords: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                jsonSchemaExamples: [['paris', 'comptabilité']],
              }),
            ),
            Level: Schema.optionalKey(
              Schema.Literals(['confidential', 'regular', 'public']).annotate({
                jsonSchemaExamples: ['confidential'],
              }),
            ),
            MonthsNumber: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [12] })),
            Rate: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [2.5] }),
            ),
            Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
            TotalCost: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [10200] }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'Loan to add (except name, class and archivaldate)',
  required: true,
}
export const LogsRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            Enabled: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          }),
        ),
      ),
    },
  },
  description: 'State of activation of the logs',
}
export const MailingDocumentRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            Address: Schema.optionalKey(
              Schema.Struct({
                City: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Paris'] })),
                Complement: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['batiment A'] }),
                ),
                Country: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['France'] }),
                ),
                Street: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['2, rue du chateau'] }),
                ),
                ZipCode: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['75001'] }),
                ),
              }),
            ),
            Name: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Société Dupond'] }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'document to send by mail',
  required: true,
}
export const MenuDocumentsRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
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
    },
    'multipart/form-data': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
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
    },
  },
  description: 'Document to add',
  required: true,
}
export const MessageRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            Level: Schema.optionalKey(
              Schema.Literals(['confidential', 'regular']).annotate({
                jsonSchemaExamples: ['confidential'],
              }),
            ),
            MessageDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20160203'] }),
            ),
            Notify: Schema.optionalKey(
              Schema.Struct({
                How: Schema.optionalKey(
                  Schema.Literals(['std', 'mail', 'sms']).annotate({ jsonSchemaExamples: ['sms'] }),
                ),
                MemberIds: Schema.optionalKey(
                  Schema.Array(
                    Schema.String.annotate({ jsonSchemaExamples: [['PJOFJAFJAOJ', 'PJFJAPJF']] }),
                  ),
                ),
              }),
            ),
            Text: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['<p> hello world </p>'] }),
            ),
          }),
        ),
      ),
    },
  },
  description:
    "Message to write (except Author and ModificationAuthor). Text must be Html, tags  'audio','button','input','script','select','textarea','video' are deleted",
  required: true,
}
export const ModifyAccessRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            ...Schema.Struct({
              Right: Schema.optionalKey(
                Schema.Literals(['write', 'read', 'none']).annotate({
                  jsonSchemaExamples: ['write'],
                }),
              ),
            }).fields,
            ...Schema.Struct({
              About: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
              ),
              Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
              Keywords: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  jsonSchemaExamples: [['paris', 'comptabilité']],
                }),
              ),
              Level: Schema.optionalKey(
                Schema.Literals(['confidential', 'regular', 'public']).annotate({
                  jsonSchemaExamples: ['confidential'],
                }),
              ),
            }).fields,
          }),
        ),
      ),
    },
  },
  description: 'Access to modify',
  required: true,
}
export const ModifyAccountingYearRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            About: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
            ),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['ogm of the company'] }),
            ),
            End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20181231'] })),
            Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
            Keywords: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                jsonSchemaExamples: [['paris', 'comptabilité']],
              }),
            ),
            Level: Schema.optionalKey(
              Schema.Literals(['confidential', 'regular', 'public']).annotate({
                jsonSchemaExamples: ['confidential'],
              }),
            ),
            NetIncome: Schema.optionalKey(
              Schema.Number.annotate({ jsonSchemaExamples: [52634.36] }),
            ),
            NetPosition: Schema.optionalKey(
              Schema.Number.annotate({ jsonSchemaExamples: [14580.36] }),
            ),
            Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180101'] })),
            Tax: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [45698.36] })),
            TaxableIncome: Schema.optionalKey(
              Schema.Number.annotate({ jsonSchemaExamples: [869523.36] }),
            ),
            Turnover: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1025.36] })),
          }),
        ),
      ),
    },
  },
  description: 'Accounting year to modify (except name, class and archivaldate)',
  required: true,
}
export const ModifyBankRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            About: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
            ),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
            ),
            ContractReference: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['13587449420F'] }),
            ),
            Designation: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['client pièces détachées'] }),
            ),
            End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
            Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
            Keywords: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                jsonSchemaExamples: [['paris', 'comptabilité']],
              }),
            ),
            Level: Schema.optionalKey(
              Schema.Literals(['confidential', 'regular', 'public']).annotate({
                jsonSchemaExamples: ['confidential'],
              }),
            ),
            Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
          }),
        ),
      ),
    },
  },
  description: 'Bank to modify (except name, class and archivaldate)',
  required: true,
}
export const ModifyBankStatementRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            Balance: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1352.63] })),
            Number: Schema.optionalKey(
              Schema.Number.annotate({ jsonSchemaExamples: ['10015848'] }),
            ),
            StatementDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'A bank statement to modify',
}
export const ModifyBusinessGroupRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            Name: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Client Durand'] }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'BusinessGroup to modify',
  required: true,
}
export const ModifyCFolderRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            About: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
            ),
            ArchivalDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20160203'] }),
            ),
            Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
            Keywords: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                jsonSchemaExamples: [['paris', 'comptabilité']],
              }),
            ),
            Level: Schema.optionalKey(
              Schema.Literals(['confidential', 'regular', 'public']).annotate({
                jsonSchemaExamples: ['confidential'],
              }),
            ),
            Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
          }),
        ),
      ),
    },
  },
  description: 'Folder to modify',
  required: true,
}
export const ModifyCollectiveDecisionRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            About: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
            ),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['ogm of the company'] }),
            ),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180202'] })),
            DividendDistributions: Schema.optionalKey(
              Schema.Number.annotate({ jsonSchemaExamples: [1025.36] }),
            ),
            DividendDistributionsDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20180203'] }),
            ),
            Event: Schema.optionalKey(
              Schema.Literals([
                'EGM',
                'CGM',
                'OGM',
                'ConstituentAssembly',
                'SolePartner',
                'OtherEvent',
                'Other',
                'Office',
                'ExecutiveCommittee',
                'Consulting',
                'Board',
                'PartnersMeeting',
              ]).annotate({
                description:
                  "for space type 'company' enums allowed are  'EGM','CGM','OGM','ConstituentAssembly','SolePartner','OtherEvent','Office','ExecutiveCommittee','Consulting','Board','PartnersMeeting' and for space type 'association' enums allowed are 'EGM','CGM','OGM','Other','Office','ExecutiveCommittee'",
                jsonSchemaExamples: ['EGM'],
              }),
            ),
            Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
            Keywords: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                jsonSchemaExamples: [['paris', 'comptabilité']],
              }),
            ),
            Level: Schema.optionalKey(
              Schema.Literals(['confidential', 'regular', 'public']).annotate({
                jsonSchemaExamples: ['confidential'],
              }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'Collective decision to modify (except name, class and archivaldate)',
  required: true,
}
export const ModifyCompanyEntityRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            ApeCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['420F'] })),
            ArchivalDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20160203'] }),
            ),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['my brother'] }),
            ),
            LegalName: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Mon entreprise Dupond'] }),
            ),
            LegalStatut: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['SAS'] }),
            ),
            Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
            RegistrationNumber: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['236542158'] }),
            ),
            Type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['EPT'] })),
            VatNumber: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['46546847864'] }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'Company entity to modify',
  required: true,
}
export const ModifyContractualDocumentRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            Amount: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1001.36'] })),
            Designation: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['contrat client'] }),
            ),
            Reference: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['151465AFHIA'] }),
            ),
            StartDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20181128'] }),
            ),
            Type: Schema.optionalKey(
              Schema.Literals([
                'contract',
                'engagement-letter',
                'amendment',
                'purchase-order',
                'delivery-order',
                'quotation',
                'other',
              ]).annotate({ jsonSchemaExamples: ['quotation'] }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'A contractual document to modify',
}
export const ModifyCorporateTaxDeclarationRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            Amount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [132.63] }),
            ),
            DeclarationDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
            ),
            Order: Schema.optionalKey(
              Schema.Literals([
                '1st advance',
                '2nd advance',
                '3rd advance',
                '4th advance',
                'regularization',
              ]).annotate({ jsonSchemaExamples: ['1st advance'] }),
            ),
            Rate: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [10.63] }),
            ),
            TaxBase: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [123.36] }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'A Corporate Tax Declaration to modify',
}
export const ModifyCustomerRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            About: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
            ),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
            ),
            CustomerNumber: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['13587449420F'] }),
            ),
            Designation: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['client pièces détachées'] }),
            ),
            End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
            Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
            KeepOld: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
            Keywords: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                jsonSchemaExamples: [['paris', 'comptabilité']],
              }),
            ),
            Level: Schema.optionalKey(
              Schema.Literals(['confidential', 'regular', 'public']).annotate({
                jsonSchemaExamples: ['confidential'],
              }),
            ),
            PortfolioId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['T1OJFOAZ7449420F'] }),
            ),
            SecondaryPortfolioId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['T1OJFOAZ7449420F'] }),
            ),
            Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
          }),
        ),
      ),
    },
  },
  description: 'Customer to modify (except name, class and archivaldate)',
  required: true,
}
export const ModifyCustomerContRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            Groups: Schema.optionalKey(
              Schema.Union([
                Schema.Literal('tax'),
                Schema.Literal('wealth management'),
                Schema.Literal('social'),
                Schema.Literal('social manager'),
                Schema.Literal('purchases'),
                Schema.Literal('sales'),
                Schema.Literal('legal'),
                Schema.Literal('accounting'),
              ]).annotate({ jsonSchemaExamples: [['social', 'legal']] }),
            ),
            IsAdmin: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
            Role: Schema.optionalKey(
              Schema.Literals(['collaborator', 'assistant', 'empty']).annotate({
                jsonSchemaExamples: ['collaborator'],
              }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'Customer contract to modify',
  required: true,
}
export const ModifyDocumentRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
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
                  Schema.String.annotate({ jsonSchemaExamples: [201802] }),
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
            Title: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'document to modify (except name, class and archivaldate)',
  required: true,
}
export const ModifyEmailProfileRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Union([
            Schema.Struct({
              Email: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['paule@durand.fr'] }),
              ),
            }),
            Schema.Struct({
              Email: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['paule@durand.fr'] }),
              ),
              EmailCode: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['1256'] }),
              ),
              SMSCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['FAHF'] })),
            }),
          ]),
        ),
      ),
    },
  },
  description: 'Email to modify',
  required: true,
}
export const ModifyEmployeeRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            About: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
            ),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
            ),
            ContractType: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['01'] }),
            ),
            EmployeeNumber: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['13587FAZCD420F'] }),
            ),
            End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
            Function: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['commercial'] }),
            ),
            Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
            Keywords: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                jsonSchemaExamples: [['paris', 'comptabilité']],
              }),
            ),
            Level: Schema.optionalKey(
              Schema.Literals(['confidential', 'regular', 'public']).annotate({
                jsonSchemaExamples: ['confidential'],
              }),
            ),
            PostalMail: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
            SSNumber: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['1542012365985215'] }),
            ),
            Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
          }),
        ),
      ),
    },
  },
  description: 'Employee to modify (except name, class and archivaldate)',
  required: true,
}
export const ModifyExpenseProofRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            Account: Schema.optionalKey(
              Schema.Literals([
                'CAB',
                'IKM',
                'PRK',
                'TXI',
                'VOY',
                'PTT',
                'FHR',
                'DIV',
                'RES',
              ]).annotate({ jsonSchemaExamples: ['CAB'] }),
            ),
            ArchivalDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: [20211231] }),
            ),
            BeforeVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1000] })),
            ExpenseDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20200202'] }),
            ),
            ExpenseReportId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['PFOIAHF874984'] }),
            ),
            Provider: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['G7'] })),
            Reason: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['taxi'] })),
            Status: Schema.optionalKey(
              Schema.Literals(['R', 'V', 'W']).annotate({ jsonSchemaExamples: ['R'] }),
            ),
            VAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [19.5] })),
          }),
        ),
      ),
    },
  },
  description: 'An expense proof to modify',
}
export const ModifyExpenseReportRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            BeforeVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1000] })),
            ExpenseDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20200202'] }),
            ),
            InclVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1200] })),
            ProcessingDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20200203'] }),
            ),
            VAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [19.5] })),
          }),
        ),
      ),
    },
  },
  description: 'An expense report to modify',
}
export const ModifyFolderRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            About: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
            ),
            Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
            Keywords: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                jsonSchemaExamples: [['paris', 'comptabilité']],
              }),
            ),
            Level: Schema.optionalKey(
              Schema.Literals(['confidential', 'regular', 'public']).annotate({
                jsonSchemaExamples: ['confidential'],
              }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'Folder to modify (except Name, Class,ModificationDate and ArchivalDate)',
  required: true,
}
export const ModifyFolderGroupRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            Right: Schema.optionalKey(
              Schema.Literals(['read', 'write']).annotate({ jsonSchemaExamples: ['read'] }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'Group to modify to add folder access',
  required: true,
}
export const ModifyGroupRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            EndDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20160203'] }),
            ),
            Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['RH'] })),
          }),
        ),
      ),
    },
  },
  description: 'Group to modify',
  required: true,
}
export const ModifyInsuranceRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            About: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
            ),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
            ),
            CustomerNumber: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['13587449420F'] }),
            ),
            Designation: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['client pièces détachées'] }),
            ),
            End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
            Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
            Keywords: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                jsonSchemaExamples: [['paris', 'comptabilité']],
              }),
            ),
            Level: Schema.optionalKey(
              Schema.Literals(['confidential', 'regular', 'public']).annotate({
                jsonSchemaExamples: ['confidential'],
              }),
            ),
            PolicyNumber: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['1358'] }),
            ),
            Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
          }),
        ),
      ),
    },
  },
  description: 'Insurance to modify (except name, class and archivaldate)',
  required: true,
}
export const ModifyInvoiceRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            BeforeVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1000] })),
            DueDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [20190130] })),
            InclVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1200] })),
            InvoiceDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20200202'] }),
            ),
            Number: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['036459879874'] }),
            ),
            PaymentDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: [20190131] }),
            ),
            Type: Schema.optionalKey(
              Schema.Literals([
                'commercial-invoice',
                'credit-note',
                'amending-invoice',
                'self-billing',
                'credit-self-billing',
                'down-payment-invoice',
                'informations-invoice',
              ]).annotate({ jsonSchemaExamples: ['commercial-invoice'] }),
            ),
            VAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [19.5] })),
          }),
        ),
      ),
    },
  },
  description: 'A invoice to modify',
}
export const ModifyLegalRequestBody = {
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(LegalSchema)) } },
  description: 'Legal information to modify',
  required: true,
}
export const ModifyLoanRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            About: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
            ),
            Amount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [1000] }),
            ),
            Category: Schema.optionalKey(
              Schema.Literals([
                'debt spreading',
                'bank loan',
                'current account',
                'overdraft agreement',
                'leasing',
                'obligation',
              ]).annotate({ jsonSchemaExamples: ['debt spreading'] }),
            ),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
            ),
            Designation: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['emprunt entreprise'] }),
            ),
            DueAmount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [1000.6] }),
            ),
            End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
            Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
            Keywords: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                jsonSchemaExamples: [['paris', 'comptabilité']],
              }),
            ),
            Level: Schema.optionalKey(
              Schema.Literals(['confidential', 'regular', 'public']).annotate({
                jsonSchemaExamples: ['confidential'],
              }),
            ),
            MonthsNumber: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [12] })),
            Rate: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [2.5] }),
            ),
            Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
            TotalCost: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [10200] }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'Loan to modify (except name, class and archivaldate)',
  required: true,
}
export const ModifyMessageRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            Level: Schema.optionalKey(
              Schema.Literals(['confidential', 'regular']).annotate({
                jsonSchemaExamples: ['confidential'],
              }),
            ),
            MessageDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20160203'] }),
            ),
            Notify: Schema.optionalKey(
              Schema.Struct({
                How: Schema.optionalKey(
                  Schema.Literals(['std', 'mail', 'sms']).annotate({ jsonSchemaExamples: ['sms'] }),
                ),
                MemberIds: Schema.optionalKey(
                  Schema.Array(
                    Schema.String.annotate({ jsonSchemaExamples: [['PJOFJAFJAOJ', 'PJFJAPJF']] }),
                  ),
                ),
              }),
            ),
            Text: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['<p> hello world </p>'] }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'Message to modify (except Author and ModificationAuthor)',
  required: true,
}
export const ModifyMobileProfileRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Union([
            Schema.Struct({
              Mobile: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: [33606060606] }),
              ),
            }),
            Schema.Struct({
              Mobile: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: [33606060606] }),
              ),
              Password: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['azerty'] }),
              ),
              SMSCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['FAHF'] })),
            }),
          ]),
        ),
      ),
    },
  },
  description: 'Mobile to modify',
  required: true,
}
export const ModifyOtherTaxRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            Amount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [132.63] }),
            ),
            DeclarationDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
            ),
            Reference: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['décla CFE'] }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'A  Tax Declaration to modify',
}
export const ModifyPasswordRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['mon compte google'] }),
            ),
            Designation: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['compte google'] }),
            ),
            Ident: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['test'] })),
            Link: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['www.google.fr'] }),
            ),
            Password: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['azerty'] }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'Password to modify',
  required: true,
}
export const ModifyPayrollRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            Begin: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160801'] })),
            EmployeeContributions: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [1352.63] }),
            ),
            EmployerContributions: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [132.63] }),
            ),
            End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160831'] })),
            NetAmount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [1005.63] }),
            ),
            TotalGrossAmount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [1548.63] }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'A payroll to modify',
}
export const ModifyPayslipRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            Begin: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160801'] })),
            EmployeeContributions: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [2000.5] }),
            ),
            EmployerContributions: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [400.5] }),
            ),
            End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160831'] })),
            FixedGrossAmount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [1352.63] }),
            ),
            NetAmount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [1005.63] }),
            ),
            TotalGrossAmount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [1548.63] }),
            ),
            Vacation: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [20.5] }),
            ),
            VariableGrossAmount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [132.63] }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'A payslip to modify',
}
export const ModifyPersonRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            Address: Schema.optionalKey(
              Schema.Struct({
                City: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Paris'] })),
                Complement: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['batiment A'] }),
                ),
                Country: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['France'] }),
                ),
                Street: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['2, rue du chateau'] }),
                ),
                ZipCode: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['75001'] }),
                ),
              }),
            ),
            ArchivalDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20160203'] }),
            ),
            Birth: Schema.optionalKey(
              Schema.Struct({
                Date: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [19671231] }),
                ),
                Place: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Lille'] }),
                ),
              }),
            ),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['my brother'] }),
            ),
            Email: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['bertrand@monmail.com'] }),
            ),
            FirstName: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Bertrand'] }),
            ),
            Mobile: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['+33606060606'] }),
            ),
            Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
            Sex: Schema.optionalKey(
              Schema.Literals(['male', 'female']).annotate({ jsonSchemaExamples: ['male'] }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'Person to modify',
  required: true,
}
export const ModifyPlayerRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            ClientManagement: Schema.optionalKey(Schema.Literals(['no', 'manager', 'adn'])),
            IsAdmin: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
            Player: Schema.Literals([
              'guest',
              'owner',
              'manager',
              'assistant',
              'collaborator',
            ]).annotate({ jsonSchemaExamples: ['guest'] }),
            PlayerEnd: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20210203'] }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'Person to modify',
  required: true,
}
export const ModifyPortfolioRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            Apply: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
            Groups: Schema.optionalKey(
              Schema.Union([
                Schema.Literal('tax'),
                Schema.Literal('wealth management'),
                Schema.Literal('social'),
                Schema.Literal('social manager'),
                Schema.Literal('purchases'),
                Schema.Literal('sales'),
                Schema.Literal('legal'),
                Schema.Literal('accounting'),
              ]).annotate({ jsonSchemaExamples: [['social', 'legal']] }),
            ),
            IsAdmin: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
            Role: Schema.optionalKey(
              Schema.Literals(['collaborator', 'assistant', 'empty']).annotate({
                jsonSchemaExamples: ['collaborator'],
              }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'Portfolio to modify',
  required: true,
}
export const ModifyProfessionalVehicleRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            About: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
            ),
            Brand: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Renault'] })),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Peugeot Lyon'] }),
            ),
            CompanyTax: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
            DateIn: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20201802'] }),
            ),
            DateOut: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20201802'] }),
            ),
            Designation: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['peugeot siège'] }),
            ),
            Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
            Keywords: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['paris', 'clio']] }),
            ),
            Level: Schema.optionalKey(
              Schema.Literals(['confidential', 'regular', 'public']).annotate({
                jsonSchemaExamples: ['confidential'],
              }),
            ),
            Model: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Clio'] })),
            RegistrationDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20181231'] }),
            ),
            RegistrationNumber: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['AA001AA'] }),
            ),
            Type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['car'] })),
            Value: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1500.23] })),
          }),
        ),
      ),
    },
  },
  description: 'Professional vehicle to modify (except name, class and archivaldate)',
  required: true,
}
export const ModifyProfileRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            Birth: Schema.optionalKey(
              Schema.Struct({
                City: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Créteil'] }),
                ),
                Country: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['FR'] })),
                Date: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['19800101'] }),
                ),
                ZipCode: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['94000'] }),
                ),
              }),
            ),
            BirthName: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] }),
            ),
            Email: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['paule@durand.fr'] }),
            ),
            FirstName: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Paule'] }),
            ),
            IDFile: Schema.optionalKey(
              Schema.Struct({
                Content64Encoded: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['PIHFPAH20FBIA='] }),
                ),
                Name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['id.png'] }),
                ),
              }),
            ),
            Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Durand'] })),
            Sex: Schema.optionalKey(Schema.Literals(['male', 'female'])),
          }),
        ),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            Birth: Schema.optionalKey(
              Schema.Struct({
                City: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Créteil'] }),
                ),
                Country: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['France'] }),
                ),
                Date: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['19800101'] }),
                ),
                ZipCode: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['94000'] }),
                ),
              }),
            ),
            BirthName: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] }),
            ),
            Email: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['paule@durand.fr'] }),
            ),
            FirstName: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Paule'] }),
            ),
            IDFile: Schema.optionalKey(Schema.instanceOf(File)),
            Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Durand'] })),
            Sex: Schema.optionalKey(Schema.Literals(['male', 'female'])),
          }),
        ),
      ),
    },
  },
  description: 'Profile to add',
  required: true,
}
export const ModifyProviderRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            About: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
            ),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
            ),
            Designation: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['client pièces détachées'] }),
            ),
            End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
            Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
            Keywords: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                jsonSchemaExamples: [['paris', 'comptabilité']],
              }),
            ),
            Level: Schema.optionalKey(
              Schema.Literals(['confidential', 'regular', 'public']).annotate({
                jsonSchemaExamples: ['confidential'],
              }),
            ),
            ProviderNumber: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['13587449420F'] }),
            ),
            Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
          }),
        ),
      ),
    },
  },
  description: 'Provider to modify (except name, class and archivaldate)',
  required: true,
}
export const ModifyReqStatusRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            Status: Schema.optionalKey(
              Schema.Literals(['waiting', 'ended', 'validated']).annotate({
                jsonSchemaExamples: ['waiting'],
              }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'Status to modify',
  required: true,
}
export const ModifySocialContractRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            ContractDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20190202'] }),
            ),
            ContractDuration: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['6 mois'] }),
            ),
            ContractualChange: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['augmentation'] }),
            ),
            Position: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['cadre'] })),
            WageDevelopments: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [1548.63] }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'A social contract to modify',
}
export const ModifySocialDeclarationRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            Amount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [132.63] }),
            ),
            DeclarationDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'A  Social Declaration to modify',
}
export const ModifySocialRegimeRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            About: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
            ),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
            ),
            Designation: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['client pièces détachées'] }),
            ),
            End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
            Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
            Keywords: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                jsonSchemaExamples: [['paris', 'comptabilité']],
              }),
            ),
            Level: Schema.optionalKey(
              Schema.Literals(['confidential', 'regular', 'public']).annotate({
                jsonSchemaExamples: ['confidential'],
              }),
            ),
            Periodicity: Schema.optionalKey(
              Schema.Literals(['monthly', 'quarterly', 'half-yearly', 'annual', 'null']).annotate({
                jsonSchemaExamples: ['monthly'],
              }),
            ),
            Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
            Type: Schema.optionalKey(
              Schema.Literals(['mandatory', 'optional', 'null']).annotate({
                jsonSchemaExamples: ['mandatory'],
              }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'Social Regime to modify (except name, class and archivaldate)',
  required: true,
}
export const ModifySpaceRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            Logo: Schema.optionalKey(
              Schema.Struct({
                Content64Encoded: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['NIFHAZFA07GA='] }),
                ),
                Name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['toto.png'] }),
                ),
              }),
            ),
            Name: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Mon Entreprise'] }),
            ),
            TemplateSpaceId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['PHAOH8486'] }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'Space to modify (except private)',
  required: true,
}
export const ModifyTaxContractRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            About: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
            ),
            ArchivalDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20160203'] }),
            ),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
            ),
            Designation: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['taxes foncières'] }),
            ),
            End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
            Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
            Keywords: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                jsonSchemaExamples: [['paris', 'comptabilité']],
              }),
            ),
            Level: Schema.optionalKey(
              Schema.Literals(['confidential', 'regular', 'public']).annotate({
                jsonSchemaExamples: ['confidential'],
              }),
            ),
            Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
          }),
        ),
      ),
    },
  },
  description: 'Tax contract to modify (except name, class and archivaldate)',
  required: true,
}
export const ModifyVATDeclarationRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            Begin: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160801'] })),
            CollectedVAT: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [1548.63] }),
            ),
            CreditVAT: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [400.5] }),
            ),
            DeductibleVAT: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [20.5] }),
            ),
            End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160831'] })),
            ExemptTurnover: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [132.63] }),
            ),
            Number: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['153126'] })),
            PayableVAT: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [2000.5] }),
            ),
            TaxableTurnover: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [1352.63] }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'A VAT Declaration to modify',
}
export const OtherTaxRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Union([
            Schema.Struct({
              Amount: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [132.63] }),
              ),
              DeclarationDate: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
              ),
              DocumentId: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
              ),
              Reference: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['décla CFE'] }),
              ),
            }),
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
              Amount: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [132.63] }),
              ),
              Author: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
              ),
              Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
              Comment: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
              ),
              Date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20161203'] }),
              ),
              DeclarationDate: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
              ),
              File: Schema.optionalKey(
                Schema.Struct({
                  Content64Encoded: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
                  ),
                  Name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
                  ),
                }),
              ),
              Reference: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['décla CFE'] }),
              ),
              Title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
              ),
            }),
          ]),
        ),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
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
            Amount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [132.63] }),
            ),
            Author: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
            ),
            Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
            ),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
            DeclarationDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
            ),
            File: Schema.optionalKey(Schema.instanceOf(File)),
            Reference: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['décla CFE'] }),
            ),
            Title: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
            ),
          }),
        ),
      ),
    },
  },
  description:
    'Other tax declaration to add (either (Reference,DocumentId) either (File,Name,Content64Encoded,Title,Reference) is mandatory)',
  required: true,
}
export const PSpaceRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            Groups: Schema.optionalKey(
              Schema.Union([
                Schema.Literal('tax'),
                Schema.Literal('wealth management'),
                Schema.Literal('legal'),
              ]).annotate({ jsonSchemaExamples: [['tax', 'legal']] }),
            ),
            Role: Schema.optionalKey(
              Schema.Literals(['collaborator', 'manager']).annotate({
                jsonSchemaExamples: ['collaborator'],
              }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'role and groups to apply to the managed private space',
  required: true,
}
export const PasswordRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['mon compte google'] }),
            ),
            Designation: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['compte google'] }),
            ),
            Ident: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['test'] })),
            Link: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['www.google.fr'] }),
            ),
            Password: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['azerty'] }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'Password to write',
  required: true,
}
export const PaySlipRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Union([
            Schema.Struct({
              Begin: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
              ),
              DocumentId: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
              ),
              EmployeeContributions: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [2000.5] }),
              ),
              EmployerContributions: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [400.5] }),
              ),
              End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160831'] })),
              FixedGrossAmount: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [1352.63] }),
              ),
              NetAmount: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [1005.63] }),
              ),
              TotalGrossAmount: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [1548.63] }),
              ),
              Vacation: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [20.5] }),
              ),
              VariableGrossAmount: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [132.63] }),
              ),
            }),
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
              Begin: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
              ),
              Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
              Comment: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
              ),
              Date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20161203'] }),
              ),
              EmployeeContributions: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [2000.5] }),
              ),
              EmployerContributions: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [400.5] }),
              ),
              End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160831'] })),
              File: Schema.optionalKey(
                Schema.Struct({
                  Content64Encoded: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
                  ),
                  Name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
                  ),
                }),
              ),
              FixedGrossAmount: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [1352.63] }),
              ),
              NetAmount: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [1005.63] }),
              ),
              Title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
              ),
              TotalGrossAmount: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [1548.63] }),
              ),
              Vacation: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [20.5] }),
              ),
              VariableGrossAmount: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [132.63] }),
              ),
            }),
          ]),
        ),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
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
            Begin: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160801'] })),
            Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
            ),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
            EmployeeContributions: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [2000.5] }),
            ),
            EmployerContributions: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [400.5] }),
            ),
            End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160831'] })),
            File: Schema.optionalKey(Schema.instanceOf(File)),
            FixedGrossAmount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [1352.63] }),
            ),
            NetAmount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [1005.63] }),
            ),
            Title: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
            ),
            TotalGrossAmount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [1548.63] }),
            ),
            Vacation: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [20.5] }),
            ),
            VariableGrossAmount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [132.63] }),
            ),
          }),
        ),
      ),
    },
  },
  description:
    'Payslip to add (either DocumentId either (File,Name,Content64Encoded,Title) is mandatory)',
  required: true,
}
export const PaySlipsRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Array(
            (() => {
              const M0 = PaySlipSchema
              const M1 = Schema.Struct({
                File: Schema.optionalKey(
                  Schema.Struct({
                    Content64Encoded: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
                    ),
                    Name: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['Ma fiche de salaire'] }),
                    ),
                  }),
                ),
              })
              const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                Schema.is(M0)(input) && Schema.is(M1)(input)
              return Schema.Unknown.pipe(
                Schema.decodeTo(Schema.declare(isAll), {
                  decode: SchemaGetter.transformEffect((input) =>
                    Effect.all([
                      Schema.decodeUnknownEffect(M0)(input),
                      Schema.decodeUnknownEffect(M1)(input),
                    ]).pipe(
                      Effect.mapError((error) => error.issue),
                      Effect.flatMap((values) => {
                        const merged = values.every(
                          (value) =>
                            typeof value === 'object' && value !== null && !Array.isArray(value),
                        )
                          ? Object.assign({}, ...values)
                          : values[0]
                        return isAll(merged)
                          ? Effect.succeed(merged)
                          : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                      }),
                    ),
                  ),
                  encode: SchemaGetter.passthrough({ strict: false }),
                }),
              )
            })(),
          ),
        ),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Array(
            (() => {
              const M0 = PaySlipSchema
              const M1 = Schema.Struct({ File: Schema.optionalKey(Schema.instanceOf(File)) })
              const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                Schema.is(M0)(input) && Schema.is(M1)(input)
              return Schema.Unknown.pipe(
                Schema.decodeTo(Schema.declare(isAll), {
                  decode: SchemaGetter.transformEffect((input) =>
                    Effect.all([
                      Schema.decodeUnknownEffect(M0)(input),
                      Schema.decodeUnknownEffect(M1)(input),
                    ]).pipe(
                      Effect.mapError((error) => error.issue),
                      Effect.flatMap((values) => {
                        const merged = values.every(
                          (value) =>
                            typeof value === 'object' && value !== null && !Array.isArray(value),
                        )
                          ? Object.assign({}, ...values)
                          : values[0]
                        return isAll(merged)
                          ? Effect.succeed(merged)
                          : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                      }),
                    ),
                  ),
                  encode: SchemaGetter.passthrough({ strict: false }),
                }),
              )
            })(),
          ),
        ),
      ),
    },
  },
  description: 'Payslips to add',
  required: true,
}
export const PayrollRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Union([
            Schema.Struct({
              Begin: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
              ),
              DocumentId: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
              ),
              EmployeeContributions: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [1352.63] }),
              ),
              EmployerContributions: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [132.63] }),
              ),
              End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160831'] })),
              NetAmount: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [1005.63] }),
              ),
              TotalGrossAmount: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [1548.63] }),
              ),
            }),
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
              Begin: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
              ),
              Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
              Comment: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
              ),
              Date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20161203'] }),
              ),
              EmployeeContributions: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [1352.63] }),
              ),
              EmployerContributions: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [132.63] }),
              ),
              End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160831'] })),
              File: Schema.optionalKey(
                Schema.Struct({
                  Content64Encoded: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
                  ),
                  Name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
                  ),
                }),
              ),
              NetAmount: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [1005.63] }),
              ),
              Title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
              ),
              TotalGrossAmount: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [1548.63] }),
              ),
            }),
          ]),
        ),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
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
            Begin: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160801'] })),
            Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
            ),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
            EmployeeContributions: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [1352.63] }),
            ),
            EmployerContributions: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [132.63] }),
            ),
            End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160831'] })),
            File: Schema.optionalKey(Schema.instanceOf(File)),
            NetAmount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [1005.63] }),
            ),
            Title: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
            ),
            TotalGrossAmount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [1548.63] }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'Payroll to add or to generate',
  required: true,
}
export const PersonRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            Address: Schema.optionalKey(
              Schema.Struct({
                City: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Paris'] })),
                Complement: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['batiment A'] }),
                ),
                Country: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['France'] }),
                ),
                Street: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['2, rue du chateau'] }),
                ),
                ZipCode: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['75001'] }),
                ),
              }),
            ),
            ArchivalDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20160203'] }),
            ),
            Birth: Schema.optionalKey(
              Schema.Struct({
                Date: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [19671231] }),
                ),
                Place: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Lille'] }),
                ),
              }),
            ),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['my brother'] }),
            ),
            Email: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['bertrand@monmail.com'] }),
            ),
            FirstName: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Bertrand'] }),
            ),
            Mobile: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['+33606060606'] }),
            ),
            Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
            Sex: Schema.optionalKey(
              Schema.Literals(['male', 'female']).annotate({ jsonSchemaExamples: ['male'] }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'Person to add',
  required: true,
}
export const PortfolioRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            About: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
            ),
            ArchivalDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20160203'] }),
            ),
            Designation: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['My Portfolio'] }),
            ),
            Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
            Keywords: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                jsonSchemaExamples: [['paris', 'comptabilité']],
              }),
            ),
            Level: Schema.optionalKey(
              Schema.Literals(['confidential', 'regular', 'public']).annotate({
                jsonSchemaExamples: ['confidential'],
              }),
            ),
            Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
          }),
        ),
      ),
    },
  },
  description: 'Portfolio to add (except Class and Name)',
  required: false,
}
export const ProfessionalVehicleRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            About: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
            ),
            Brand: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Renault'] })),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Peugeot Lyon'] }),
            ),
            CompanyTax: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
            DateIn: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20201802'] }),
            ),
            DateOut: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20201802'] }),
            ),
            Designation: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['peugeot siège'] }),
            ),
            Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
            Keywords: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['paris', 'clio']] }),
            ),
            Level: Schema.optionalKey(
              Schema.Literals(['confidential', 'regular', 'public']).annotate({
                jsonSchemaExamples: ['confidential'],
              }),
            ),
            Model: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Clio'] })),
            RegistrationDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20181231'] }),
            ),
            RegistrationNumber: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['AA001AA'] }),
            ),
            Type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['car'] })),
            Value: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1500.23] })),
          }),
        ),
      ),
    },
  },
  description: 'Professional vehicle to add',
  required: true,
}
export const ProfileRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            Birth: Schema.optionalKey(
              Schema.Struct({
                City: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Créteil'] }),
                ),
                Country: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['FR'] })),
                Date: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['19800101'] }),
                ),
                ZipCode: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['94000'] }),
                ),
              }),
            ),
            BirthName: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] }),
            ),
            Email: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['paule@durand.fr'] }),
            ),
            FirstName: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Paule'] }),
            ),
            IDFile: Schema.optionalKey(
              Schema.Struct({
                Content64Encoded: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['PIHFPAH20FBIA='] }),
                ),
                Name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['id.png'] }),
                ),
              }),
            ),
            Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Durand'] })),
            Sex: Schema.optionalKey(Schema.Literals(['male', 'female'])),
          }),
        ),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            Birth: Schema.optionalKey(
              Schema.Struct({
                City: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Créteil'] }),
                ),
                Country: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['France'] }),
                ),
                Date: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['19800101'] }),
                ),
                ZipCode: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['94000'] }),
                ),
              }),
            ),
            BirthName: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] }),
            ),
            Email: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['paule@durand.fr'] }),
            ),
            FirstName: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Paule'] }),
            ),
            IDFile: Schema.optionalKey(Schema.instanceOf(File)),
            Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Durand'] })),
            Sex: Schema.optionalKey(Schema.Literals(['male', 'female'])),
          }),
        ),
      ),
    },
  },
  description: 'Profile to add',
  required: true,
}
export const ProviderRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            About: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
            ),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
            ),
            Designation: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['client pièces détachées'] }),
            ),
            End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
            Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
            Keywords: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                jsonSchemaExamples: [['paris', 'comptabilité']],
              }),
            ),
            Level: Schema.optionalKey(
              Schema.Literals(['confidential', 'regular', 'public']).annotate({
                jsonSchemaExamples: ['confidential'],
              }),
            ),
            ProviderNumber: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['13587449420F'] }),
            ),
            Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
          }),
        ),
      ),
    },
  },
  description: 'Provider to add (except name, class and archivaldate)',
  required: true,
}
export const RegistrationRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['OJFOA'] })),
            Secret: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [123456] })),
          }),
        ),
      ),
    },
  },
  description: 'code and secret to accept the invitation',
  required: true,
}
export const RequiredDocumentRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            File: Schema.optionalKey(
              Schema.Struct({
                Content64Encoded: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
                ),
                Name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
                ),
              }),
            ),
          }),
        ),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            File: Schema.optionalKey(Schema.instanceOf(File)),
            Name: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'Required Document to add',
  required: true,
}
export const SendInvitationRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            Contact: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
            Message: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: ["<p> Bienvenue dans l'espace de l'envtreprise SOCIETE </p>"],
              }),
            ),
            Signature: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['cordialement'] }),
            ),
            Subject: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['invitation sur le coffre'] }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'content of invitation message to send',
  required: true,
}
export const SocialContractRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Union([
            Schema.Struct({
              ContractDate: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20190202'] }),
              ),
              ContractDuration: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['6 mois'] }),
              ),
              ContractualChange: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['augmentation'] }),
              ),
              DocumentId: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
              ),
              Position: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['cadre'] }),
              ),
              WageDevelopments: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [1548.63] }),
              ),
            }),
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
              ContractDate: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20190202'] }),
              ),
              ContractDuration: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['6 mois'] }),
              ),
              ContractualChange: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['augmentation'] }),
              ),
              Date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20161203'] }),
              ),
              File: Schema.optionalKey(
                Schema.Struct({
                  Content64Encoded: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
                  ),
                  Name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
                  ),
                }),
              ),
              Position: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['cadre'] }),
              ),
              Title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
              ),
              WageDevelopments: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [1548.63] }),
              ),
            }),
          ]),
        ),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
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
            ContractDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20190202'] }),
            ),
            ContractDuration: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['6 mois'] }),
            ),
            ContractualChange: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['augmentation'] }),
            ),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
            File: Schema.optionalKey(Schema.instanceOf(File)),
            Position: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['cadre'] })),
            Title: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
            ),
            WageDevelopments: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [1548.63] }),
            ),
          }),
        ),
      ),
    },
  },
  description:
    'Social contract to add (either DocumentId either (File,Name,Content64Encoded,Title) is mandatory)',
  required: true,
}
export const SocialDeclarationRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Union([
            Schema.Struct({
              Amount: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [132.63] }),
              ),
              DeclarationDate: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
              ),
              DocumentId: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
              ),
            }),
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
              Amount: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [132.63] }),
              ),
              Author: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
              ),
              Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
              Comment: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
              ),
              Date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20161203'] }),
              ),
              DeclarationDate: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
              ),
              File: Schema.optionalKey(
                Schema.Struct({
                  Content64Encoded: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
                  ),
                  Name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
                  ),
                }),
              ),
              Title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
              ),
            }),
          ]),
        ),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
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
            Amount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [132.63] }),
            ),
            Author: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
            ),
            Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
            ),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
            DeclarationDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
            ),
            File: Schema.optionalKey(Schema.instanceOf(File)),
            Title: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
            ),
          }),
        ),
      ),
    },
  },
  description:
    'Social declaration to add (either (Reference,DocumentId) either (File,Name,Content64Encoded,Title,Reference) is mandatory)',
  required: true,
}
export const SocialRegimeRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            About: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
            ),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
            ),
            Designation: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['client pièces détachées'] }),
            ),
            End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
            Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
            Keywords: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                jsonSchemaExamples: [['paris', 'comptabilité']],
              }),
            ),
            Level: Schema.optionalKey(
              Schema.Literals(['confidential', 'regular', 'public']).annotate({
                jsonSchemaExamples: ['confidential'],
              }),
            ),
            Periodicity: Schema.optionalKey(
              Schema.Literals(['monthly', 'quarterly', 'half-yearly', 'annual', 'null']).annotate({
                jsonSchemaExamples: ['monthly'],
              }),
            ),
            Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
            Type: Schema.optionalKey(
              Schema.Literals(['mandatory', 'optional', 'null']).annotate({
                jsonSchemaExamples: ['mandatory'],
              }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'SocialRegime to add (except name, class and archivaldate)',
  required: true,
}
export const SpaceRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            LegalStatut: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['SA'] })),
            Logo: Schema.optionalKey(
              Schema.Struct({
                Content64Encoded: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['NIFHAZFA07GA='] }),
                ),
                Name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['toto.png'] }),
                ),
              }),
            ),
            Name: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Mon Entreprise'] }),
            ),
            RegistrationNumber: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: [5146486846] }),
            ),
            TemplateSpaceId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['PKOJOFOFKAOKF'] }),
            ),
            Type: Schema.optionalKey(
              Schema.Literals(['enterprise', 'company', 'association']).annotate({
                jsonSchemaExamples: ['company'],
              }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'Space to add (except private)',
  required: true,
}
export const StatusRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['my first code'] }),
            ),
            Label: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['code 1'] })),
          }),
        ),
      ),
    },
  },
  description: 'Status to add or replace',
  required: true,
}
export const TaxContractRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            About: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
            ),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['ogm of the company'] }),
            ),
            Designation: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['année 2019'] }),
            ),
            End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20181231'] })),
            Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
            Keywords: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                jsonSchemaExamples: [['paris', 'comptabilité']],
              }),
            ),
            Level: Schema.optionalKey(
              Schema.Literals(['confidential', 'regular', 'public']).annotate({
                jsonSchemaExamples: ['confidential'],
              }),
            ),
            Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180101'] })),
          }),
        ),
      ),
    },
  },
  description: 'Tax contract to add',
  required: true,
}
export const VATDeclarationRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Union([
            Schema.Struct({
              Begin: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
              ),
              CollectedVAT: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [1548.63] }),
              ),
              CreditVAT: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [400.5] }),
              ),
              DeductibleVAT: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [20.5] }),
              ),
              DocumentId: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
              ),
              End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160831'] })),
              ExemptTurnover: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [132.63] }),
              ),
              Number: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['153126'] }),
              ),
              PayableVAT: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [2000.5] }),
              ),
              TaxableTurnover: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [1352.63] }),
              ),
            }),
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
              Begin: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
              ),
              Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
              CollectedVAT: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [1548.63] }),
              ),
              Comment: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
              ),
              CreditVAT: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [400.5] }),
              ),
              Date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20161203'] }),
              ),
              DeductibleVAT: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [20.5] }),
              ),
              End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160831'] })),
              ExemptTurnover: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [132.63] }),
              ),
              File: Schema.optionalKey(
                Schema.Struct({
                  Content64Encoded: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
                  ),
                  Name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
                  ),
                }),
              ),
              Number: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['153126'] }),
              ),
              PayableVAT: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [2000.5] }),
              ),
              TaxableTurnover: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [1352.63] }),
              ),
              Title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
              ),
            }),
          ]),
        ),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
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
            Begin: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160801'] })),
            Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
            CollectedVAT: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [1548.63] }),
            ),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
            ),
            CreditVAT: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [400.5] }),
            ),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
            DeductibleVAT: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [20.5] }),
            ),
            End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160831'] })),
            ExemptTurnover: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [132.63] }),
            ),
            File: Schema.optionalKey(Schema.instanceOf(File)),
            Number: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['153126'] })),
            PayableVAT: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [2000.5] }),
            ),
            TaxableTurnover: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [1352.63] }),
            ),
            Title: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
            ),
          }),
        ),
      ),
    },
  },
  description:
    'VATDeclaration to add (either (DocumentId,End) either (File,Name,Content64Encoded,Title,End) is mandatory)',
  required: true,
}
export const VersionRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            Author: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
            ),
            Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
            ),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
            File: Schema.optionalKey(
              Schema.Struct({
                Content64Encoded: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
                ),
                Name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
                ),
              }),
            ),
            Title: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
            ),
          }),
        ),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            Author: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
            ),
            Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
            ),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
            File: Schema.optionalKey(Schema.instanceOf(File)),
            Title: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'Version to add',
  required: true,
}
export const ZipRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            DocumentId: Schema.optionalKey(
              Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['POFA872498'] })),
            ),
          }),
        ),
      ),
    },
  },
  description: 'Documents to archive',
  required: true,
}

export const AccountingResponse = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(Schema.Array(AccountingSchema))),
    },
  },
  description: 'A list of accountings document of the folder',
}
export const AccountingYearResponse = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Array(
            (() => {
              const M0 = AccountingYearSchema
              const M1 = Schema.Struct({
                Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P45IHFA'] })),
              })
              const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                Schema.is(M0)(input) && Schema.is(M1)(input)
              return Schema.Unknown.pipe(
                Schema.decodeTo(Schema.declare(isAll), {
                  decode: SchemaGetter.transformEffect((input) =>
                    Effect.all([
                      Schema.decodeUnknownEffect(M0)(input),
                      Schema.decodeUnknownEffect(M1)(input),
                    ]).pipe(
                      Effect.mapError((error) => error.issue),
                      Effect.flatMap((values) => {
                        const merged = values.every(
                          (value) =>
                            typeof value === 'object' && value !== null && !Array.isArray(value),
                        )
                          ? Object.assign({}, ...values)
                          : values[0]
                        return isAll(merged)
                          ? Effect.succeed(merged)
                          : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                      }),
                    ),
                  ),
                  encode: SchemaGetter.passthrough({ strict: false }),
                }),
              )
            })(),
          ),
        ),
      ),
    },
  },
  description: 'A list of accounting years',
}
export const AccountingsJournalResponse = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Array(
            Schema.Struct({
              AccountingDate: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20181123'] }),
              ),
              AccountingDocumentId: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['P0I4UIBH91'] }),
              ),
              Class: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['invoice'] }),
              ),
              Code: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['delivered'] }),
              ),
              DeliveryDate: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20181123082356'] }),
              ),
              Id: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['PJDAKAZ9299'] }),
              ),
              Number: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [12] }),
              ),
              TargetFolder: Schema.optionalKey(
                Schema.Struct({
                  Id: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['P90742HB'] }),
                  ),
                  Name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Exercice clos le'] }),
                  ),
                }),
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
                Schema.String.annotate({ jsonSchemaExamples: ['201811'] }),
              ),
            }),
          ),
        ),
      ),
    },
  },
  description: 'A list of accountings document (journal)',
}
export const BankResponse = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Array(BankSchema))) },
  },
  description: 'A list of bank folders',
}
export const BankStatementResponse = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(Schema.Array(BankStatementSchema))),
    },
  },
  description: 'A list of bank statements of the folder bank',
}
export const BusinessGroupResponse = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(Schema.Array(BusinessGroupSchema))),
    },
  },
  description: 'A list of groups',
}
export const CollectiveDecisionResponse = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Array(
            (() => {
              const M0 = CollectiveDecisionSchema
              const M1 = Schema.Struct({
                Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P45IHFA'] })),
              })
              const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                Schema.is(M0)(input) && Schema.is(M1)(input)
              return Schema.Unknown.pipe(
                Schema.decodeTo(Schema.declare(isAll), {
                  decode: SchemaGetter.transformEffect((input) =>
                    Effect.all([
                      Schema.decodeUnknownEffect(M0)(input),
                      Schema.decodeUnknownEffect(M1)(input),
                    ]).pipe(
                      Effect.mapError((error) => error.issue),
                      Effect.flatMap((values) => {
                        const merged = values.every(
                          (value) =>
                            typeof value === 'object' && value !== null && !Array.isArray(value),
                        )
                          ? Object.assign({}, ...values)
                          : values[0]
                        return isAll(merged)
                          ? Effect.succeed(merged)
                          : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                      }),
                    ),
                  ),
                  encode: SchemaGetter.passthrough({ strict: false }),
                }),
              )
            })(),
          ),
        ),
      ),
    },
  },
  description: 'A list of collective decisions',
}
export const CompanyEntityResponse = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(Schema.Array(CompanyEntitySchema))),
    },
  },
  description: 'A list of company entities',
}
export const ContractResponse = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ContractSchema))),
    },
  },
  description: 'A list of contracts folders',
}
export const ContractingCustomerResponse = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Array(
            (() => {
              const M0 = CustomerSchema
              const M1 = Schema.Struct({
                Contracting: Schema.optionalKey(
                  Schema.Struct({
                    Id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['P12345'] }),
                    ),
                    Type: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['Person'] }),
                    ),
                  }),
                ),
              })
              const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                Schema.is(M0)(input) && Schema.is(M1)(input)
              return Schema.Unknown.pipe(
                Schema.decodeTo(Schema.declare(isAll), {
                  decode: SchemaGetter.transformEffect((input) =>
                    Effect.all([
                      Schema.decodeUnknownEffect(M0)(input),
                      Schema.decodeUnknownEffect(M1)(input),
                    ]).pipe(
                      Effect.mapError((error) => error.issue),
                      Effect.flatMap((values) => {
                        const merged = values.every(
                          (value) =>
                            typeof value === 'object' && value !== null && !Array.isArray(value),
                        )
                          ? Object.assign({}, ...values)
                          : values[0]
                        return isAll(merged)
                          ? Effect.succeed(merged)
                          : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                      }),
                    ),
                  ),
                  encode: SchemaGetter.passthrough({ strict: false }),
                }),
              )
            })(),
          ),
        ),
      ),
    },
  },
  description: 'A list of customer folders',
}
export const ContractingPartnerResponse = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Array(
            Schema.Struct({
              Class: Schema.optionalKey(
                Schema.Literals(['CompanyEntity', 'Person']).annotate({
                  jsonSchemaExamples: ['Person'],
                }),
              ),
              Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P12345'] })),
              Role: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['employee'] }),
              ),
            }),
          ),
        ),
      ),
    },
  },
  description: 'A list of contracting partners',
}
export const ContractingSpaceResponse = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            SpaceId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P12345'] })),
          }),
        ),
      ),
    },
  },
  description: 'Id of contracting space',
}
export const ContractualRelationshipResponse = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ContractualRelationshipSchema))),
    },
  },
  description: 'A list of other contract folders',
}
export const ContractualDocumentResponse = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ContractualDocumentSchema))),
    },
  },
  description: 'A list of documents of the folder',
}
export const CorporateTaxDeclarationResponse = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(Schema.Array(CorporateTaxDeclarationSchema))),
    },
  },
  description: 'A list of Corporate Tax declarations',
}
export const CurrentDocumentResponse = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            Author: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
            ),
            Class: Schema.optionalKey(
              Schema.Array(
                Schema.String.annotate({ jsonSchemaExamples: [['Contract', 'Invoice']] }),
              ),
            ),
            Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
            ),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
            Extension: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['png'] })),
            Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P45IHFA'] })),
            Title: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'current version of the document',
}
export const CustomerResponse = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(Schema.Array(CustomerSchema))),
    },
  },
  description: 'A list of customer folders',
}
export const DeliveriesJournalResponse = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Array(
            Schema.Struct({
              Author: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] }),
              ),
              Class: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['invoice'] }),
              ),
              DeleteDate: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20220223'] }),
              ),
              DeliveryDate: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20181123082356'] }),
              ),
              Id: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['PJDAKAZ9299'] }),
              ),
              Number: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [12] }),
              ),
              TargetFolder: Schema.optionalKey(
                Schema.Struct({
                  Id: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['P90742HB'] }),
                  ),
                  Name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Exercice clos le'] }),
                  ),
                }),
              ),
            }),
          ),
        ),
      ),
    },
  },
  description: 'A list of document (journal)',
}
export const DetailsResponse = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Array(
            Schema.Struct({
              Address: Schema.optionalKey(
                Schema.Struct({
                  City: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Paris'] }),
                  ),
                  Complement: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['batiment A'] }),
                  ),
                  Country: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['France'] }),
                  ),
                  Street: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['2, rue du chateau'] }),
                  ),
                  ZipCode: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['75001'] }),
                  ),
                }),
              ),
              Designation: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Office'] }),
              ),
              Email: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ jsonSchemaExamples: [['bertrand@monmail.com']] }),
                ),
              ),
              Phone: Schema.optionalKey(
                Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [['+33606060606']] })),
              ),
            }),
          ),
        ),
      ),
    },
  },
  description: 'A list of contact details of a person',
}
export const DocumentResponse = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DocumentSchema))),
    },
  },
  description: 'A list of documents of the folder',
}
export const DocumentDataResponse = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Array(
            (() => {
              const M0 = DocumentSchema
              const M1 = Schema.Struct({ Extend: Schema.optionalKey(Schema.Struct({})) })
              const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                Schema.is(M0)(input) && Schema.is(M1)(input)
              return Schema.Unknown.pipe(
                Schema.decodeTo(Schema.declare(isAll), {
                  decode: SchemaGetter.transformEffect((input) =>
                    Effect.all([
                      Schema.decodeUnknownEffect(M0)(input),
                      Schema.decodeUnknownEffect(M1)(input),
                    ]).pipe(
                      Effect.mapError((error) => error.issue),
                      Effect.flatMap((values) => {
                        const merged = values.every(
                          (value) =>
                            typeof value === 'object' && value !== null && !Array.isArray(value),
                        )
                          ? Object.assign({}, ...values)
                          : values[0]
                        return isAll(merged)
                          ? Effect.succeed(merged)
                          : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                      }),
                    ),
                  ),
                  encode: SchemaGetter.passthrough({ strict: false }),
                }),
              )
            })(),
          ),
        ),
      ),
    },
  },
  description: 'A list of documents of the folder',
}
export const DocumentSearchResponse = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Array(
            Schema.Struct({
              Author: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
              ),
              Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
              Comment: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
              ),
              Date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20161203'] }),
              ),
              Extension: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['pdf'] }),
              ),
              Folders: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    Id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['PHFIHA393'] }),
                    ),
                    Name: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['My Folder'] }),
                    ),
                  }),
                ),
              ),
              Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P45IHFA'] })),
              Title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
              ),
            }),
          ),
        ),
      ),
    },
  },
  description: 'A list of documents returned by the search',
}
export const EmployeeResponse = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(Schema.Array(EmployeeSchema))),
    },
  },
  description: 'A list of employees folders',
}
export const EmployerResponse = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(Schema.Array(EmployerSchema))),
    },
  },
  description: 'A list of employers folders',
}
export const ExpenseProofResponse = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ExpenseProofSchema))),
    },
  },
  description:
    'A list of expense proof of the folder (if the folder is social the PersonId is also returned)',
}
export const ExpenseReportResponse = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ExpenseReportSchema))),
    },
  },
  description:
    'A list of expense reports of the folder (if the folder is social the PersonId is also returned)',
}
export const FolderResponse = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Array(FolderSchema))) },
  },
  description: 'A list of folders',
}
export const FollowUpResponse = {
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(FollowUpSchema)) } },
  description: 'the folder of a person',
}
export const GroupResponse = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Array(GroupSchema))) },
  },
  description: 'A list of groups',
}
export const InsuranceResponse = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(Schema.Array(InsuranceSchema))),
    },
  },
  description: 'A list of insurance folders',
}
export const InvoiceResponse = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(Schema.Array(InvoiceSchema))),
    },
  },
  description:
    'A list of invoices of the folder  (if the folder is the root folder (Customers of Providers) the FolderId, the Designation and the Contracting  of the contract are also returned)',
}
export const LegalEntityFollowResponse = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            Class: Schema.optionalKey(
              Schema.Literals(['CompanyEntity', 'Person']).annotate({
                jsonSchemaExamples: ['Person'],
              }),
            ),
            Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P12345'] })),
          }),
        ),
      ),
    },
  },
  description: 'legal entity of the folder',
}
export const LoanResponse = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Array(LoanSchema))) },
  },
  description: 'A list of loan folders',
}
export const LogsResponse = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            Enabled: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          }),
        ),
      ),
    },
  },
  description: 'State of activation of the logs',
}
export const MailingResponse = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            PageNb: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [2] })),
            Price: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1.37'] })),
          }),
        ),
      ),
    },
  },
  description: 'A list of documents of the folder',
}
export const MenusResponse = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            Folders: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  Id: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['PIHDOIAH81'] }),
                  ),
                  Name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['My Folder'] }),
                  ),
                }),
              ),
            ),
            Workbooks: Schema.optionalKey(
              Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['customer'] })),
            ),
          }),
        ),
      ),
    },
  },
  description: 'menus of the hub',
}
export const MessageResponse = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(Schema.Array(MessageSchema))),
    },
  },
  description: 'A list of messages',
}
export const NSDResponse = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Array(
            (() => {
              const M0 = PayrollSchema
              const M1 = Schema.Struct({
                PayrollId: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['PJOFAP2089'] }),
                ),
              })
              const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                Schema.is(M0)(input) && Schema.is(M1)(input)
              return Schema.Unknown.pipe(
                Schema.decodeTo(Schema.declare(isAll), {
                  decode: SchemaGetter.transformEffect((input) =>
                    Effect.all([
                      Schema.decodeUnknownEffect(M0)(input),
                      Schema.decodeUnknownEffect(M1)(input),
                    ]).pipe(
                      Effect.mapError((error) => error.issue),
                      Effect.flatMap((values) => {
                        const merged = values.every(
                          (value) =>
                            typeof value === 'object' && value !== null && !Array.isArray(value),
                        )
                          ? Object.assign({}, ...values)
                          : values[0]
                        return isAll(merged)
                          ? Effect.succeed(merged)
                          : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                      }),
                    ),
                  ),
                  encode: SchemaGetter.passthrough({ strict: false }),
                }),
              )
            })(),
          ),
        ),
      ),
    },
  },
  description: 'A list of nominative social declarations of the folder social',
}
export const OneAccessResponse = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          (() => {
            const M0 = AccessSchema
            const M1 = FolderSchema
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ),
      ),
    },
  },
  description: 'An access to a folder',
}
export const OneAccessDocumentResponse = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            Access: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  DownloadedOn: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['20210205'] }),
                  ),
                  FirstName: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Martin'] }),
                  ),
                  Name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] }),
                  ),
                  SeenOn: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['20180201'] }),
                  ),
                }),
              ),
            ),
            Author: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
            ),
            Class: Schema.optionalKey(
              Schema.Array(
                Schema.String.annotate({ jsonSchemaExamples: [['Contract', 'Invoice']] }),
              ),
            ),
            Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
            ),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
            Extension: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['png'] })),
            Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P45IHFA'] })),
            Title: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'accesses of one document (without folder date)',
}
export const OneAccountingResponse = {
  content: {
    'application/json': {
      schema: resolver(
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
                  Schema.String.annotate({ jsonSchemaExamples: [201802] }),
                ),
              }),
            ),
            Author: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
            ),
            Class: Schema.optionalKey(
              Schema.Array(
                Schema.String.annotate({ jsonSchemaExamples: [['Contract', 'Invoice']] }),
              ),
            ),
            Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
            ),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
            Extension: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['png'] })),
            Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P45IHFA'] })),
            Title: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'document with accounting property',
}
export const OneBankResponse = {
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(BankSchema)) } },
  description: 'A bank folder',
}
export const OneBusinessGroupResponse = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          (() => {
            const M0 = BusinessGroupSchema
            const M1 = Schema.Struct({
              Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P45IHFA'] })),
            })
            const M2 = Schema.Struct({
              ModificationDate: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20190325125042'] }),
              ),
            })
            const isAll = (
              input: unknown,
            ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                    Schema.decodeUnknownEffect(M2)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ),
      ),
    },
  },
  description: 'A group',
}
export const OneCompanyEntityResponse = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(CompanyEntitySchema)) },
  },
  description: 'A company entity',
}
export const OneContractualRelationshipResponse = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(ContractualRelationshipSchema)),
    },
  },
  description: 'A contractual relationship folder',
}
export const OneCustomerResponse = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          (() => {
            const M0 = CustomerSchema
            const M1 = Schema.Struct({
              Actors: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    Active: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['no'] }),
                    ),
                    IsAdmin: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['yes'] }),
                    ),
                    MemberId: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['P12345'] }),
                    ),
                    Name: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
                    ),
                    Role: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['collaborator'] }),
                    ),
                  }),
                ),
              ),
              ClientSpaceId: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['PDHIADHIA'] }),
              ),
              PortfolioId: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['PJFAIOJFR'] }),
              ),
              SecondaryPortfolioIds: Schema.optionalKey(
                Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['PJFAIOJFR'] })),
              ),
            })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ),
      ),
    },
  },
  description: 'A customer folder',
}
export const OneDocumentResponse = {
  content: {
    '*/*': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({ File: Schema.optionalKey(Schema.instanceOf(File)) }),
        ),
      ),
    },
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            Author: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
            ),
            Class: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                jsonSchemaExamples: [['Contract', 'Invoice']],
              }),
            ),
            Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
            ),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
            Extension: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['png'] })),
            File: Schema.optionalKey(
              Schema.Struct({
                Content64Encoded: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['JFOJAOJF='] }),
                ),
              }),
            ),
            Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P45IHFA'] })),
            Title: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
            ),
          }),
        ),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            DTO: Schema.optionalKey(
              Schema.Struct({
                Author: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
                ),
                Class: Schema.optionalKey(
                  Schema.Array(
                    Schema.String.annotate({ jsonSchemaExamples: [['Contract', 'Invoice']] }),
                  ),
                ),
                Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
                Comment: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
                ),
                Date: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['20161203'] }),
                ),
                Extension: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['png'] }),
                ),
                Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P45IHFA'] })),
                Title: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
                ),
              }),
            ),
            File: Schema.optionalKey(Schema.instanceOf(File)),
          }),
        ),
      ),
    },
  },
  description: 'content of one document (without folder date)',
}
export const OneDocumentFoldersResponse = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            Author: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
            ),
            Class: Schema.optionalKey(
              Schema.Array(
                Schema.String.annotate({ jsonSchemaExamples: [['Contract', 'Invoice']] }),
              ),
            ),
            Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
            ),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
            Extension: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['png'] })),
            FolderDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20161203'] }),
            ),
            Folders: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  Id: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['PHFIHA393'] }),
                  ),
                  Name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['My Folder'] }),
                  ),
                }),
              ),
            ),
            Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P45IHFA'] })),
            Title: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'document with folders',
}
export const OneEmployeeResponse = {
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(EmployeeSchema)) } },
  description: 'An employee folder',
}
export const OneFolderResponse = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          (() => {
            const M0 = FolderSchema
            const M1 = Schema.Struct({
              Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T45IHFA'] })),
            })
            const M2 = Schema.Struct({
              ModificationDate: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20190325125042'] }),
              ),
            })
            const isAll = (
              input: unknown,
            ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                    Schema.decodeUnknownEffect(M2)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ),
      ),
    },
  },
  description: 'A folder',
}
export const OneGroupResponse = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          (() => {
            const M0 = GroupSchema
            const M1 = Schema.Struct({
              Accesses: Schema.optionalKey(
                Schema.Struct({
                  Id: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['PAHIA1564165'] }),
                  ),
                  Name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Social'] }),
                  ),
                  Right: Schema.optionalKey(
                    Schema.Literals(['read', 'write']).annotate({ jsonSchemaExamples: ['read'] }),
                  ),
                }),
              ),
              Persons: Schema.optionalKey(
                Schema.Struct({
                  MemberId: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['PAHIA1564165'] }),
                  ),
                }),
              ),
            })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ),
      ),
    },
  },
  description: 'A company entity',
}
export const OneInsuranceResponse = {
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(InsuranceSchema)) } },
  description: 'An insurance folder',
}
export const OneLegalResponse = {
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(LegalSchema)) } },
  description: 'Legal informations of a space',
}
export const OneLoanResponse = {
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(LoanSchema)) } },
  description: 'A loan folder',
}
export const OneMessageResponse = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          (() => {
            const M0 = MessageSchema
            const M1 = Schema.Struct({
              Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T45IHFA'] })),
            })
            const M2 = Schema.Struct({
              ModificationDate: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20190325125042'] }),
              ),
            })
            const isAll = (
              input: unknown,
            ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                    Schema.decodeUnknownEffect(M2)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ),
      ),
    },
  },
  description: 'A message',
}
export const OneNSDResponse = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          (() => {
            const M0 = PayrollSchema
            const M1 = Schema.Struct({
              PayrollId: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['PJOFAP2089'] }),
              ),
            })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ),
      ),
    },
  },
  description: 'A nominative social declaration of the folder social',
}
export const OnePasswordResponse = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          (() => {
            const M0 = PasswordSchema
            const M1 = Schema.Struct({
              Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T45IHFA'] })),
            })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ),
      ),
    },
  },
  description: 'A password',
}
export const OnePersonResponse = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          (() => {
            const M0 = PersonSchema
            const M1 = Schema.Struct({
              Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T45IHFA'] })),
            })
            const M2 = Schema.Struct({
              ModificationDate: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20190325125042'] }),
              ),
            })
            const M3 = Schema.Struct({
              MemberId: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['P1A6FD090A'] }),
              ),
            })
            const isAll = (
              input: unknown,
            ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type & typeof M3.Type =>
              Schema.is(M0)(input) &&
              Schema.is(M1)(input) &&
              Schema.is(M2)(input) &&
              Schema.is(M3)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                    Schema.decodeUnknownEffect(M2)(input),
                    Schema.decodeUnknownEffect(M3)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ),
      ),
    },
  },
  description: 'A person',
}
export const OneProviderResponse = {
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProviderSchema)) } },
  description: 'A provider folder',
}
export const OneSocialRegimeResponse = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(SocialRegimeSchema)) },
  },
  description: 'A social regime folder',
}
export const OneSpaceResponse = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P12345'] })),
            ModificationDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20190325125042'] }),
            ),
            Name: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Mon Entreprise'] }),
            ),
            Type: Schema.optionalKey(
              Schema.Literals(['private', 'enterprise', 'company', 'association']).annotate({
                jsonSchemaExamples: ['company'],
              }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'A space',
}
export const OneSpaceWithExtendResponse = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            Extend: Schema.optionalKey(
              Schema.Struct({}).annotate({ jsonSchemaExamples: [{ test: 'test' }] }),
            ),
            Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P12345'] })),
            ModificationDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20190325125042'] }),
            ),
            Name: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Mon Entreprise'] }),
            ),
            Type: Schema.optionalKey(
              Schema.Literals(['private', 'enterprise', 'company', 'association']).annotate({
                jsonSchemaExamples: ['company'],
              }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'A space',
}
export const OneSpaceWithLogoResponse = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(SpaceSchema)) },
    'multipart/form-data': { schema: resolver(Schema.toStandardSchemaV1(SpaceSchema)) },
  },
  description: 'A space',
}
export const OtherTaxResponse = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(Schema.Array(OtherTaxSchema))),
    },
  },
  description: 'A list of other taxes declarations',
}
export const PartialProfileResponse = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            Birth: Schema.optionalKey(
              Schema.Struct({
                City: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Créteil'] }),
                ),
                Country: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['FR'] })),
                Date: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['19800101'] }),
                ),
                ZipCode: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['94000'] }),
                ),
              }),
            ),
            BirthName: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] }),
            ),
            FirstName: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Paule'] }),
            ),
            Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Durand'] })),
            PrivateSpaceId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['PFJAOJHFA'] }),
            ),
            Sex: Schema.optionalKey(Schema.Literals(['male', 'female'])),
            Status: Schema.optionalKey(
              Schema.Literals(['validated', 'not validated']).annotate({
                jsonSchemaExamples: ['Person'],
              }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'the status of the member',
}
export const PasswordResponse = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Array(
            (() => {
              const M0 = PasswordSchema
              const M1 = Schema.Struct({
                Id: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['TJVPJAJJAFA'] }),
                ),
              })
              const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                Schema.is(M0)(input) && Schema.is(M1)(input)
              return Schema.Unknown.pipe(
                Schema.decodeTo(Schema.declare(isAll), {
                  decode: SchemaGetter.transformEffect((input) =>
                    Effect.all([
                      Schema.decodeUnknownEffect(M0)(input),
                      Schema.decodeUnknownEffect(M1)(input),
                    ]).pipe(
                      Effect.mapError((error) => error.issue),
                      Effect.flatMap((values) => {
                        const merged = values.every(
                          (value) =>
                            typeof value === 'object' && value !== null && !Array.isArray(value),
                        )
                          ? Object.assign({}, ...values)
                          : values[0]
                        return isAll(merged)
                          ? Effect.succeed(merged)
                          : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                      }),
                    ),
                  ),
                  encode: SchemaGetter.passthrough({ strict: false }),
                }),
              )
            })(),
          ),
        ),
      ),
    },
  },
  description: 'A list of passwords',
}
export const PaySlipResponse = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PaySlipSchema))),
    },
  },
  description: 'A list of payslips of the folder employee',
}
export const PayrollResponse = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PayrollSchema))),
    },
  },
  description: 'A list of payrolls of the folder social',
}
export const PersonResponse = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PersonSchema))) },
  },
  description: 'A list of persons',
}
export const PersonAccessResponse = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Array(
            Schema.Struct({
              Active: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['no'] })),
              IsAdmin: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['yes'] })),
              MemberId: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['P12345'] }),
              ),
              Name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
              ),
              Role: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['collaborator'] }),
              ),
            }),
          ),
        ),
      ),
    },
  },
  description: 'the access of a person to a customer contract folder',
}
export const PortfoliosResponse = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Array(
            (() => {
              const M0 = PortfolioSchema
              const M1 = Schema.Struct({
                Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P45IHFA'] })),
              })
              const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                Schema.is(M0)(input) && Schema.is(M1)(input)
              return Schema.Unknown.pipe(
                Schema.decodeTo(Schema.declare(isAll), {
                  decode: SchemaGetter.transformEffect((input) =>
                    Effect.all([
                      Schema.decodeUnknownEffect(M0)(input),
                      Schema.decodeUnknownEffect(M1)(input),
                    ]).pipe(
                      Effect.mapError((error) => error.issue),
                      Effect.flatMap((values) => {
                        const merged = values.every(
                          (value) =>
                            typeof value === 'object' && value !== null && !Array.isArray(value),
                        )
                          ? Object.assign({}, ...values)
                          : values[0]
                        return isAll(merged)
                          ? Effect.succeed(merged)
                          : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                      }),
                    ),
                  ),
                  encode: SchemaGetter.passthrough({ strict: false }),
                }),
              )
            })(),
          ),
        ),
      ),
    },
  },
  description: 'A list of portfolios',
}
export const ProfessionalVehicleResponse = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Array(
            (() => {
              const M0 = ProfessionalVehicleSchema
              const M1 = Schema.Struct({
                Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P45IHFA'] })),
              })
              const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                Schema.is(M0)(input) && Schema.is(M1)(input)
              return Schema.Unknown.pipe(
                Schema.decodeTo(Schema.declare(isAll), {
                  decode: SchemaGetter.transformEffect((input) =>
                    Effect.all([
                      Schema.decodeUnknownEffect(M0)(input),
                      Schema.decodeUnknownEffect(M1)(input),
                    ]).pipe(
                      Effect.mapError((error) => error.issue),
                      Effect.flatMap((values) => {
                        const merged = values.every(
                          (value) =>
                            typeof value === 'object' && value !== null && !Array.isArray(value),
                        )
                          ? Object.assign({}, ...values)
                          : values[0]
                        return isAll(merged)
                          ? Effect.succeed(merged)
                          : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                      }),
                    ),
                  ),
                  encode: SchemaGetter.passthrough({ strict: false }),
                }),
              )
            })(),
          ),
        ),
      ),
    },
  },
  description: 'A list of professional Vehicles',
}
export const ProfileResponse = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            Birth: Schema.optionalKey(
              Schema.Struct({
                City: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Créteil'] }),
                ),
                Country: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['FR'] })),
                Date: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['19800101'] }),
                ),
                ZipCode: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['94000'] }),
                ),
              }),
            ),
            BirthName: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] }),
            ),
            FirstName: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Paule'] }),
            ),
            IDFile: Schema.optionalKey(
              Schema.Struct({
                Content64Encoded: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['PKDJFAJAFA'] }),
                ),
              }),
            ),
            Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Durand'] })),
            PrivateSpaceId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['PFJAOJHFA'] }),
            ),
            Sex: Schema.optionalKey(Schema.Literals(['male', 'female'])),
            Status: Schema.optionalKey(
              Schema.Literals(['validated', 'not validated']).annotate({
                jsonSchemaExamples: ['Person'],
              }),
            ),
          }),
        ),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            Birth: Schema.optionalKey(
              Schema.Struct({
                City: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Créteil'] }),
                ),
                Country: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['France'] }),
                ),
                Date: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['19800101'] }),
                ),
                ZipCode: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['94000'] }),
                ),
              }),
            ),
            BirthName: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] }),
            ),
            FirstName: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Paule'] }),
            ),
            IDFile: Schema.optionalKey(Schema.instanceOf(File)),
            Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Durand'] })),
            PrivateSpaceId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['PFJAOJHFA'] }),
            ),
            Sex: Schema.optionalKey(Schema.Literals(['male', 'female'])),
            Status: Schema.optionalKey(
              Schema.Literals(['validated', 'not validated']).annotate({
                jsonSchemaExamples: ['Person'],
              }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'the status of the member',
}
export const ProviderResponse = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ProviderSchema))),
    },
  },
  description: 'A list of provider folders',
}
export const RegistrationResponse = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Union([
            Schema.Struct({
              Message: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Contacter Antoine Dupond'] }),
              ),
            }),
            Schema.Struct({
              url: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['https://www.google.com'] }),
              ),
            }),
          ]),
        ),
      ),
    },
  },
  description: 'the method to get the validation code or the registration link',
}
export const RequiredDocumentResponse = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Array(
            Schema.Struct({
              Comment: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['recto verso'] }),
              ),
              Date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20161203'] }),
              ),
              DocIds: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ jsonSchemaExamples: [['PIHFAHAF', 'PPJFAJHFHR94982']] }),
                ),
              ),
              Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['TPKAZ9299'] })),
              Name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['passeport'] }),
              ),
              Status: Schema.optionalKey(Schema.Literals(['waiting', 'validated', 'ended'])),
            }),
          ),
        ),
      ),
    },
  },
  description: 'A list of required documents',
}
export const SearchResponse = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            Count: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  Class: Schema.optionalKey(
                    Schema.Literals(['Document', 'Message', 'Folder']).annotate({
                      jsonSchemaExamples: ['Folder'],
                    }),
                  ),
                  Count: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [3] }),
                  ),
                }),
              ),
            ),
            Results: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  Class: Schema.optionalKey(
                    Schema.Literals(['Document', 'Message', 'Folder']).annotate({
                      jsonSchemaExamples: ['Folder'],
                    }),
                  ),
                  Extract: Schema.optionalKey(
                    Schema.Struct({
                      Text: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['le dossier social'] }),
                      ),
                      Where: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['Content'] }),
                      ),
                    }),
                  ),
                  Id: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['P94901'] }),
                  ),
                  Label: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Document 1'] }),
                  ),
                  Location: Schema.optionalKey(
                    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['Document 1'] })),
                  ),
                  Score: Schema.optionalKey(
                    Schema.Number.annotate({ jsonSchemaExamples: [15.5656] }),
                  ),
                  Specific: Schema.optionalKey(
                    Schema.Struct({
                      Extension: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['pdf'] }),
                      ),
                    }),
                  ),
                }),
              ),
            ),
            TotalCount: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [3] }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'result object of search',
}
export const SectionResponse = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Array(
            (() => {
              const M0 = SectionSchema
              const M1 = Schema.Struct({
                Type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['About'] })),
              })
              const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                Schema.is(M0)(input) && Schema.is(M1)(input)
              return Schema.Unknown.pipe(
                Schema.decodeTo(Schema.declare(isAll), {
                  decode: SchemaGetter.transformEffect((input) =>
                    Effect.all([
                      Schema.decodeUnknownEffect(M0)(input),
                      Schema.decodeUnknownEffect(M1)(input),
                    ]).pipe(
                      Effect.mapError((error) => error.issue),
                      Effect.flatMap((values) => {
                        const merged = values.every(
                          (value) =>
                            typeof value === 'object' && value !== null && !Array.isArray(value),
                        )
                          ? Object.assign({}, ...values)
                          : values[0]
                        return isAll(merged)
                          ? Effect.succeed(merged)
                          : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                      }),
                    ),
                  ),
                  encode: SchemaGetter.passthrough({ strict: false }),
                }),
              )
            })(),
          ),
        ),
      ),
    },
  },
  description: 'A list of sections of the folder',
}
export const SessionResponse = {
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(SessionSchema)) } },
  description: 'A session',
}
export const SocialContractResponse = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SocialContractSchema))),
    },
  },
  description: 'A list of social contracts of the folder employee',
}
export const SocialDeclarationResponse = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SocialDeclarationSchema))),
    },
  },
  description: 'A list of social declarations',
}
export const SocialRegimeResponse = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SocialRegimeSchema))),
    },
  },
  description: 'A list of social regime folders',
}
export const SpaceResponse = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Array(
            Schema.Struct({
              Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P12345'] })),
              ModificationDate: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20190325125042'] }),
              ),
              Name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Mon Entreprise'] }),
              ),
              RegistrationNumber: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['123456'] }),
              ),
              Type: Schema.optionalKey(
                Schema.Literals(['private', 'enterprise', 'company', 'association']).annotate({
                  jsonSchemaExamples: ['company'],
                }),
              ),
            }),
          ),
        ),
      ),
    },
  },
  description: 'A list of Spaces',
}
export const SpaceMenusResponse = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            Menus: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  Class: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Customer'] }),
                  ),
                  Id: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['/F/Piozhgzihgiahgoi'] }),
                  ),
                  Name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['My Folder'] }),
                  ),
                }),
              ),
            ),
            SpaceId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['PFHIAH4684'] }),
            ),
            SpaceName: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Mon entreprise'] }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'menus tree of the hub/box',
}
export const SpaceMenusAllResponse = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            BusinessGroup: Schema.optionalKey(
              Schema.Struct({
                Id: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Piozhgzihgiahgoi'] }),
                ),
                Name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['My BusinessGroup'] }),
                ),
              }),
            ),
            Menus: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  Class: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Customer'] }),
                  ),
                  Id: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['/F/Piozhgzihgiahgoi'] }),
                  ),
                  Name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['My Folder'] }),
                  ),
                }),
              ),
            ),
            SpaceId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['PFHIAH4684'] }),
            ),
            SpaceName: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Mon entreprise'] }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'menus tree of the hub',
}
export const SpaceOneMenusResponse = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            Label: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Dossier banque'] }),
            ),
            MenuId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['PFHIAH4684'] }),
            ),
            Pictogram: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['KPFJAPFJKA'] }),
            ),
            SubMenus: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  Label: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Dossier banque'] }),
                  ),
                  MenuId: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['/F/Piozhgzihgiahgoi'] }),
                  ),
                  Pictogram: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['KPFJAPFJKA'] }),
                  ),
                }),
              ),
            ),
          }),
        ),
      ),
    },
  },
  description: 'menu tree of the hub/box',
}
export const SpacesInvoicingResponse = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SpacesInvoicingSchema))),
    },
  },
  description: 'A list of csv invoicings',
}
export const StatusResponse = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Array(
            Schema.Struct({
              Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
              Comment: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['my first code'] }),
              ),
              Label: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['code 1'] })),
            }),
          ),
        ),
      ),
    },
  },
  description: 'A list of status of',
}
export const SumInvoiceResponse = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            BeforeVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1229.5] })),
            InclVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1329.5] })),
            VAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [29.5] })),
          }),
        ),
      ),
    },
  },
  description: 'Sum of the invoices of the folder',
}
export const TaxContractResponse = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Array(
            (() => {
              const M0 = TaxContractSchema
              const M1 = Schema.Struct({
                Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P45IHFA'] })),
              })
              const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                Schema.is(M0)(input) && Schema.is(M1)(input)
              return Schema.Unknown.pipe(
                Schema.decodeTo(Schema.declare(isAll), {
                  decode: SchemaGetter.transformEffect((input) =>
                    Effect.all([
                      Schema.decodeUnknownEffect(M0)(input),
                      Schema.decodeUnknownEffect(M1)(input),
                    ]).pipe(
                      Effect.mapError((error) => error.issue),
                      Effect.flatMap((values) => {
                        const merged = values.every(
                          (value) =>
                            typeof value === 'object' && value !== null && !Array.isArray(value),
                        )
                          ? Object.assign({}, ...values)
                          : values[0]
                        return isAll(merged)
                          ? Effect.succeed(merged)
                          : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                      }),
                    ),
                  ),
                  encode: SchemaGetter.passthrough({ strict: false }),
                }),
              )
            })(),
          ),
        ),
      ),
    },
  },
  description: 'A list of tax contracts',
}
export const TriggersResponse = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TriggerSchema))),
    },
  },
  description: 'A list of triggers',
}
export const VATDeclarationResponse = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(Schema.Array(VATDeclarationSchema))),
    },
  },
  description: 'A list of VAT declarations',
}
