import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AccessSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T45IHFA'] })),
  Right: Schema.optionalKey(
    Schema.Literals(['write', 'read', 'none']).annotate({ jsonSchemaExamples: ['write'] }),
  ),
})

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
})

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
})()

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
})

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
})()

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
})()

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
})()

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
})()

export type BankStatement = Schema.Schema.Type<typeof BankStatementSchema>

export const BusinessGroupSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P45IHFA'] })),
  ModificationDate: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['20190325125042'] }),
  ),
  Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Client Durand'] })),
})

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
})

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
})()

export type CollectiveDecision = Schema.Schema.Type<typeof CollectiveDecisionSchema>

export const LegalEntitySchema = Schema.Struct({
  ArchivalDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160203'] })),
  Comment: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['my brother'] })),
  Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T45IHFA'] })),
  ModificationDate: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['20190325125042'] }),
  ),
  Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
})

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
})()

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
})()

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
})()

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
})()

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
})()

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
})()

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
})()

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
})()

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
})()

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
})()

export type FollowUp = Schema.Schema.Type<typeof FollowUpSchema>

export const GroupSchema = Schema.Struct({
  EndDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160203'] })),
  Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T45IHFA'] })),
  Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['RH'] })),
})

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
})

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
})()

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
})

export type Invitation = Schema.Schema.Type<typeof InvitationSchema>

export const InvitationPersonSchema = Schema.Struct({
  PersonId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PAIHIHFA79TFA'] })),
})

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
})()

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
})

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
})()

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
})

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
})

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
})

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
})()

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
})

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
})()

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
})()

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
})()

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
})()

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
})()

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
})()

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
})()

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
})

export type Section = Schema.Schema.Type<typeof SectionSchema>

export const SessionSchema = Schema.Struct({
  MemberId: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['PIFIAJHNFA972BUBF'] }),
  ),
  Scope: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['collaborator'] })),
})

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
})()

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
})()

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
})()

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
})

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
})()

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
})()

export type TaxContract = Schema.Schema.Type<typeof TaxContractSchema>

export const TriggerSchema = Schema.Struct({
  Date: Schema.optionalKey(Schema.String),
  Event: Schema.optionalKey(Schema.Literals(['person', 'collect', 'document'])),
})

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
})()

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
      schema: Schema.Struct({
        About: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
        ),
        Comment: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['ogm of the company'] }),
        ),
        End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20181231'] })),
        Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
        Keywords: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['paris', 'comptabilité']] }),
        ),
        Level: Schema.optionalKey(
          Schema.Literals(['confidential', 'regular', 'public']).annotate({
            jsonSchemaExamples: ['confidential'],
          }),
        ),
        NetIncome: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [52634.36] })),
        NetPosition: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [14580.36] })),
        Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180101'] })),
        Tax: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [45698.36] })),
        TaxableIncome: Schema.optionalKey(
          Schema.Number.annotate({ jsonSchemaExamples: [869523.36] }),
        ),
        Turnover: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1025.36] })),
      }),
    },
  },
  description: 'AccountingYear to add',
  required: true,
}
export const BSpaceRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        Logo: Schema.optionalKey(
          Schema.Struct({
            Content64Encoded: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['NIFHAZFA07GA='] }),
            ),
            Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['toto.png'] })),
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
    },
  },
  description: 'Space to add (except private)',
  required: true,
}
export const BankRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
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
          Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['paris', 'comptabilité']] }),
        ),
        Level: Schema.optionalKey(
          Schema.Literals(['confidential', 'regular', 'public']).annotate({
            jsonSchemaExamples: ['confidential'],
          }),
        ),
        Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
      }),
    },
  },
  description: 'Bank to add (except name, class and archivaldate)',
  required: true,
}
export const BankStatementRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Union([
        Schema.Struct({
          Balance: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1352.63] })),
          DocumentId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
          ),
          Number: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: ['10015848'] })),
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
          Balance: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1352.63] })),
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
          Number: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: ['10015848'] })),
          StatementDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
          ),
          Title: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
          ),
        }),
      ]),
    },
    'multipart/form-data': {
      schema: Schema.Struct({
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
            YearMonth: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [201902] })),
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
        Number: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: ['10015848'] })),
        StatementDate: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
        ),
        Title: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
        ),
      }),
    },
  },
  description:
    'Bank statement to add (either DocumentId,StatementDate either (File,Name,Content64Encoded,Title,StatementDate) is mandatory)',
  required: true,
}
export const BusinessGroupRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Client Durand'] })),
      }),
    },
  },
  description: 'BusinessGroup to add',
  required: true,
}
export const CollectiveDecisionRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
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
          Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['paris', 'comptabilité']] }),
        ),
        Level: Schema.optionalKey(
          Schema.Literals(['confidential', 'regular', 'public']).annotate({
            jsonSchemaExamples: ['confidential'],
          }),
        ),
      }),
    },
  },
  description: 'CollectiveDecision to add',
  required: true,
}
export const CommonFolderRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        About: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
        ),
        ArchivalDate: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['20160203'] }),
        ),
        Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
        Keywords: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['paris', 'comptabilité']] }),
        ),
        Level: Schema.optionalKey(
          Schema.Literals(['confidential', 'regular', 'public']).annotate({
            jsonSchemaExamples: ['confidential'],
          }),
        ),
        Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
        Rights: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
      }),
    },
  },
  description: 'Common Folder to add',
  required: true,
}
export const CompanyEntityRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        ApeCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['420F'] })),
        ArchivalDate: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['20160203'] }),
        ),
        Comment: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['my brother'] })),
        LegalName: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Mon entreprise Dupond'] }),
        ),
        LegalStatut: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['SAS'] })),
        Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
        RegistrationNumber: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['236542158'] }),
        ),
        Type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['EPT'] })),
        VatNumber: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['46546847864'] }),
        ),
      }),
    },
  },
  description: 'Company to add Name or LegalName are mandatory',
  required: true,
}
export const ContractualDocumentRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Union([
        Schema.Struct({
          Amount: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1001.36'] })),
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
    },
    'multipart/form-data': {
      schema: Schema.Struct({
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
            YearMonth: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [201902] })),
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
        StartDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20181128'] })),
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
    },
  },
  description:
    'Document to add (either DocumentId either (File,Name,Content64Encoded,Title) is mandatory)',
  required: true,
}
export const CorporateTaxDeclarationRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Union([
        Schema.Struct({
          Amount: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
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
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [10.63] }),
          ),
          TaxBase: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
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
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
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
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [10.63] }),
          ),
          TaxBase: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [123.36] }),
          ),
          Title: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
          ),
        }),
      ]),
    },
    'multipart/form-data': {
      schema: Schema.Struct({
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
            YearMonth: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [201902] })),
          }),
        ),
        Amount: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).annotate({ jsonSchemaExamples: [10.63] }),
        ),
        TaxBase: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).annotate({ jsonSchemaExamples: [123.36] }),
        ),
        Title: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
        ),
      }),
    },
  },
  description:
    'Corporate tax declaration to add (either (DeclarationDate,DocumentId) either (File,Name,Content64Encoded,Title,DeclarationDate) is mandatory)',
  required: true,
}
export const CreateInvitationRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        ClientManagement: Schema.optionalKey(Schema.Literals(['no', 'manager', 'adn'])),
        EmployeeAccess: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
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
      }),
    },
  },
  description: 'Invitation to create',
  required: true,
}
export const CustomerRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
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
          Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['paris', 'comptabilité']] }),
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
    },
  },
  description: 'Customer to add (except name, class and archivaldate)',
  required: true,
}
export const DetailsRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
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
        Designation: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Office'] })),
        Email: Schema.optionalKey(
          Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [['bertrand@monmail.com']] })),
        ),
        Phone: Schema.optionalKey(
          Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [['+33606060606']] })),
        ),
      }),
    },
  },
  description: 'Contact details to add or replace (Designation and Phone or Mail are mandatory)',
  required: true,
}
export const DocumentRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Union([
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
      ]),
    },
    'multipart/form-data': {
      schema: Schema.Struct({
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
            YearMonth: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [201902] })),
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
    },
  },
  description:
    'Document to add (either DocumentId either (File,Name,Content64Encoded,Title) is mandatory)',
  required: true,
}
export const DocumentsRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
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
            YearMonth: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [201902] })),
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
    },
    'multipart/form-data': {
      schema: Schema.Struct({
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
            YearMonth: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [201902] })),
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
    },
  },
  description: 'Document to add',
  required: true,
}
export const EmployeeRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        About: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
        ),
        Comment: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
        ),
        ContractType: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['01'] })),
        EmployeeNumber: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['13587FAZCD420F'] }),
        ),
        End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
        Function: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['commercial'] }),
        ),
        Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
        Keywords: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['paris', 'comptabilité']] }),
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
    },
  },
  description: 'Employee to add (except name, class and archivaldate)',
  required: true,
}
export const ExpenseProofRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Union([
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
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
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
    },
    'multipart/form-data': {
      schema: Schema.Struct({
        Account: Schema.optionalKey(
          Schema.Literals(['CAB', 'IKM', 'PRK', 'TXI', 'VOY', 'PTT', 'FHR', 'DIV', 'RES']).annotate(
            { jsonSchemaExamples: ['CAB'] },
          ),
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
            YearMonth: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [201902] })),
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
    },
  },
  description:
    'Expense proof to add (either DocumentId, ExpenseDate either (File,Name,Content64Encoded,Title,ExpenseDate) is mandatory)',
  required: true,
}
export const ExpenseReportRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Union([
        Schema.Struct({
          BeforeVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1000] })),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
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
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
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
    },
    'multipart/form-data': {
      schema: Schema.Struct({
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
            YearMonth: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [201902] })),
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
    },
  },
  description:
    'expense proof to add (either DocumentId, ExpenseDate either (File,Name,Content64Encoded,Title,ExpenseDate) is mandatory)',
  required: true,
}
export const FolderRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        About: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
        ),
        ArchivalDate: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['20160203'] }),
        ),
        Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
        Keywords: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['paris', 'comptabilité']] }),
        ),
        Level: Schema.optionalKey(
          Schema.Literals(['confidential', 'regular', 'public']).annotate({
            jsonSchemaExamples: ['confidential'],
          }),
        ),
        Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
      }),
    },
  },
  description: 'Folder to add',
  required: true,
}
export const GroupRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        EndDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160203'] })),
        Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['RH'] })),
      }),
    },
  },
  description: 'Group',
  required: true,
}
export const HubDocumentsRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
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
            YearMonth: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [201902] })),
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
    },
    'multipart/form-data': {
      schema: Schema.Struct({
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
            YearMonth: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [201902] })),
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
    },
  },
  description: 'Document to add',
  required: true,
}
export const InsuranceRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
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
          Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['paris', 'comptabilité']] }),
        ),
        Level: Schema.optionalKey(
          Schema.Literals(['confidential', 'regular', 'public']).annotate({
            jsonSchemaExamples: ['confidential'],
          }),
        ),
        PolicyNumber: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1358'] })),
        Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
      }),
    },
  },
  description: 'Insurance to add (except name, class and archivaldate)',
  required: true,
}
export const InvoiceRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Union([
        Schema.Struct({
          BeforeVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1000] })),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
          DocumentId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
          ),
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
    },
    'multipart/form-data': {
      schema: Schema.Struct({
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
            YearMonth: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [201902] })),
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
        PaymentDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [20190131] })),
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
    },
  },
  description:
    'Invoice to add (either DocumentId, InvoiceDate either (File,Name,Content64Encoded,Title,InvoiceDate) is mandatory)',
  required: true,
}
export const LoanRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        About: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
        ),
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
        Comment: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
        ),
        Designation: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['emprunt entreprise'] }),
        ),
        DueAmount: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).annotate({ jsonSchemaExamples: [1000.6] }),
        ),
        End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
        Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
        Keywords: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['paris', 'comptabilité']] }),
        ),
        Level: Schema.optionalKey(
          Schema.Literals(['confidential', 'regular', 'public']).annotate({
            jsonSchemaExamples: ['confidential'],
          }),
        ),
        MonthsNumber: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [12] })),
        Rate: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).annotate({ jsonSchemaExamples: [2.5] }),
        ),
        Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
        TotalCost: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).annotate({ jsonSchemaExamples: [10200] }),
        ),
      }),
    },
  },
  description: 'Loan to add (except name, class and archivaldate)',
  required: true,
}
export const LogsRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        Enabled: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
      }),
    },
  },
  description: 'State of activation of the logs',
}
export const MailingDocumentRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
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
        Name: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Société Dupond'] }),
        ),
      }),
    },
  },
  description: 'document to send by mail',
  required: true,
}
export const MenuDocumentsRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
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
    },
    'multipart/form-data': {
      schema: Schema.Struct({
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
    },
  },
  description: 'Document to add',
  required: true,
}
export const MessageRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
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
    },
  },
  description:
    "Message to write (except Author and ModificationAuthor). Text must be Html, tags  'audio','button','input','script','select','textarea','video' are deleted",
  required: true,
}
export const ModifyAccessRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        ...Schema.Struct({
          Right: Schema.optionalKey(
            Schema.Literals(['write', 'read', 'none']).annotate({ jsonSchemaExamples: ['write'] }),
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
    },
  },
  description: 'Access to modify',
  required: true,
}
export const ModifyAccountingYearRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        About: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
        ),
        Comment: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['ogm of the company'] }),
        ),
        End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20181231'] })),
        Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
        Keywords: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['paris', 'comptabilité']] }),
        ),
        Level: Schema.optionalKey(
          Schema.Literals(['confidential', 'regular', 'public']).annotate({
            jsonSchemaExamples: ['confidential'],
          }),
        ),
        NetIncome: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [52634.36] })),
        NetPosition: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [14580.36] })),
        Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180101'] })),
        Tax: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [45698.36] })),
        TaxableIncome: Schema.optionalKey(
          Schema.Number.annotate({ jsonSchemaExamples: [869523.36] }),
        ),
        Turnover: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1025.36] })),
      }),
    },
  },
  description: 'Accounting year to modify (except name, class and archivaldate)',
  required: true,
}
export const ModifyBankRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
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
          Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['paris', 'comptabilité']] }),
        ),
        Level: Schema.optionalKey(
          Schema.Literals(['confidential', 'regular', 'public']).annotate({
            jsonSchemaExamples: ['confidential'],
          }),
        ),
        Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
      }),
    },
  },
  description: 'Bank to modify (except name, class and archivaldate)',
  required: true,
}
export const ModifyBankStatementRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        Balance: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1352.63] })),
        Number: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: ['10015848'] })),
        StatementDate: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
        ),
      }),
    },
  },
  description: 'A bank statement to modify',
}
export const ModifyBusinessGroupRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Client Durand'] })),
      }),
    },
  },
  description: 'BusinessGroup to modify',
  required: true,
}
export const ModifyCFolderRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        About: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
        ),
        ArchivalDate: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['20160203'] }),
        ),
        Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
        Keywords: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['paris', 'comptabilité']] }),
        ),
        Level: Schema.optionalKey(
          Schema.Literals(['confidential', 'regular', 'public']).annotate({
            jsonSchemaExamples: ['confidential'],
          }),
        ),
        Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
      }),
    },
  },
  description: 'Folder to modify',
  required: true,
}
export const ModifyCollectiveDecisionRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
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
          Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['paris', 'comptabilité']] }),
        ),
        Level: Schema.optionalKey(
          Schema.Literals(['confidential', 'regular', 'public']).annotate({
            jsonSchemaExamples: ['confidential'],
          }),
        ),
      }),
    },
  },
  description: 'Collective decision to modify (except name, class and archivaldate)',
  required: true,
}
export const ModifyCompanyEntityRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        ApeCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['420F'] })),
        ArchivalDate: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['20160203'] }),
        ),
        Comment: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['my brother'] })),
        LegalName: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Mon entreprise Dupond'] }),
        ),
        LegalStatut: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['SAS'] })),
        Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
        RegistrationNumber: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['236542158'] }),
        ),
        Type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['EPT'] })),
        VatNumber: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['46546847864'] }),
        ),
      }),
    },
  },
  description: 'Company entity to modify',
  required: true,
}
export const ModifyContractualDocumentRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        Amount: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1001.36'] })),
        Designation: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['contrat client'] }),
        ),
        Reference: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['151465AFHIA'] }),
        ),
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
      }),
    },
  },
  description: 'A contractual document to modify',
}
export const ModifyCorporateTaxDeclarationRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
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
      }),
    },
  },
  description: 'A Corporate Tax Declaration to modify',
}
export const ModifyCustomerRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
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
          Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['paris', 'comptabilité']] }),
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
    },
  },
  description: 'Customer to modify (except name, class and archivaldate)',
  required: true,
}
export const ModifyCustomerContRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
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
    },
  },
  description: 'Customer contract to modify',
  required: true,
}
export const ModifyDocumentRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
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
    },
  },
  description: 'document to modify (except name, class and archivaldate)',
  required: true,
}
export const ModifyEmailProfileRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Union([
        Schema.Struct({
          Email: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['paule@durand.fr'] }),
          ),
        }),
        Schema.Struct({
          Email: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['paule@durand.fr'] }),
          ),
          EmailCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1256'] })),
          SMSCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['FAHF'] })),
        }),
      ]),
    },
  },
  description: 'Email to modify',
  required: true,
}
export const ModifyEmployeeRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        About: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
        ),
        Comment: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
        ),
        ContractType: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['01'] })),
        EmployeeNumber: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['13587FAZCD420F'] }),
        ),
        End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
        Function: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['commercial'] }),
        ),
        Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
        Keywords: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['paris', 'comptabilité']] }),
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
    },
  },
  description: 'Employee to modify (except name, class and archivaldate)',
  required: true,
}
export const ModifyExpenseProofRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        Account: Schema.optionalKey(
          Schema.Literals(['CAB', 'IKM', 'PRK', 'TXI', 'VOY', 'PTT', 'FHR', 'DIV', 'RES']).annotate(
            { jsonSchemaExamples: ['CAB'] },
          ),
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
    },
  },
  description: 'An expense proof to modify',
}
export const ModifyExpenseReportRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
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
    },
  },
  description: 'An expense report to modify',
}
export const ModifyFolderRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        About: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
        ),
        Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
        Keywords: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['paris', 'comptabilité']] }),
        ),
        Level: Schema.optionalKey(
          Schema.Literals(['confidential', 'regular', 'public']).annotate({
            jsonSchemaExamples: ['confidential'],
          }),
        ),
      }),
    },
  },
  description: 'Folder to modify (except Name, Class,ModificationDate and ArchivalDate)',
  required: true,
}
export const ModifyFolderGroupRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        Right: Schema.optionalKey(
          Schema.Literals(['read', 'write']).annotate({ jsonSchemaExamples: ['read'] }),
        ),
      }),
    },
  },
  description: 'Group to modify to add folder access',
  required: true,
}
export const ModifyGroupRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        EndDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160203'] })),
        Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['RH'] })),
      }),
    },
  },
  description: 'Group to modify',
  required: true,
}
export const ModifyInsuranceRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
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
          Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['paris', 'comptabilité']] }),
        ),
        Level: Schema.optionalKey(
          Schema.Literals(['confidential', 'regular', 'public']).annotate({
            jsonSchemaExamples: ['confidential'],
          }),
        ),
        PolicyNumber: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1358'] })),
        Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
      }),
    },
  },
  description: 'Insurance to modify (except name, class and archivaldate)',
  required: true,
}
export const ModifyInvoiceRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        BeforeVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1000] })),
        DueDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [20190130] })),
        InclVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1200] })),
        InvoiceDate: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['20200202'] }),
        ),
        Number: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['036459879874'] }),
        ),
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
      }),
    },
  },
  description: 'A invoice to modify',
}
export const ModifyLegalRequestBody = {
  content: { 'application/json': { schema: LegalSchema } },
  description: 'Legal information to modify',
  required: true,
}
export const ModifyLoanRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        About: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
        ),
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
        Comment: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
        ),
        Designation: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['emprunt entreprise'] }),
        ),
        DueAmount: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).annotate({ jsonSchemaExamples: [1000.6] }),
        ),
        End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
        Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
        Keywords: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['paris', 'comptabilité']] }),
        ),
        Level: Schema.optionalKey(
          Schema.Literals(['confidential', 'regular', 'public']).annotate({
            jsonSchemaExamples: ['confidential'],
          }),
        ),
        MonthsNumber: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [12] })),
        Rate: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).annotate({ jsonSchemaExamples: [2.5] }),
        ),
        Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
        TotalCost: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).annotate({ jsonSchemaExamples: [10200] }),
        ),
      }),
    },
  },
  description: 'Loan to modify (except name, class and archivaldate)',
  required: true,
}
export const ModifyMessageRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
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
    },
  },
  description: 'Message to modify (except Author and ModificationAuthor)',
  required: true,
}
export const ModifyMobileProfileRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Union([
        Schema.Struct({
          Mobile: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [33606060606] })),
        }),
        Schema.Struct({
          Mobile: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [33606060606] })),
          Password: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['azerty'] })),
          SMSCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['FAHF'] })),
        }),
      ]),
    },
  },
  description: 'Mobile to modify',
  required: true,
}
export const ModifyOtherTaxRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        Amount: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).annotate({ jsonSchemaExamples: [132.63] }),
        ),
        DeclarationDate: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
        ),
        Reference: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['décla CFE'] }),
        ),
      }),
    },
  },
  description: 'A  Tax Declaration to modify',
}
export const ModifyPasswordRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        Comment: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['mon compte google'] }),
        ),
        Designation: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['compte google'] }),
        ),
        Ident: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['test'] })),
        Link: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['www.google.fr'] })),
        Password: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['azerty'] })),
      }),
    },
  },
  description: 'Password to modify',
  required: true,
}
export const ModifyPayrollRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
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
      }),
    },
  },
  description: 'A payroll to modify',
}
export const ModifyPayslipRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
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
      }),
    },
  },
  description: 'A payslip to modify',
}
export const ModifyPersonRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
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
        ArchivalDate: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['20160203'] }),
        ),
        Birth: Schema.optionalKey(
          Schema.Struct({
            Date: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [19671231] }),
            ),
            Place: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Lille'] })),
          }),
        ),
        Comment: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['my brother'] })),
        Email: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['bertrand@monmail.com'] }),
        ),
        FirstName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Bertrand'] })),
        Mobile: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['+33606060606'] }),
        ),
        Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
        Sex: Schema.optionalKey(
          Schema.Literals(['male', 'female']).annotate({ jsonSchemaExamples: ['male'] }),
        ),
      }),
    },
  },
  description: 'Person to modify',
  required: true,
}
export const ModifyPlayerRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        ClientManagement: Schema.optionalKey(Schema.Literals(['no', 'manager', 'adn'])),
        IsAdmin: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
        Player: Schema.Literals([
          'guest',
          'owner',
          'manager',
          'assistant',
          'collaborator',
        ]).annotate({ jsonSchemaExamples: ['guest'] }),
        PlayerEnd: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20210203'] })),
      }),
    },
  },
  description: 'Person to modify',
  required: true,
}
export const ModifyPortfolioRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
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
    },
  },
  description: 'Portfolio to modify',
  required: true,
}
export const ModifyProfessionalVehicleRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        About: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
        ),
        Brand: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Renault'] })),
        Comment: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Peugeot Lyon'] }),
        ),
        CompanyTax: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
        DateIn: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20201802'] })),
        DateOut: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20201802'] })),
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
    },
  },
  description: 'Professional vehicle to modify (except name, class and archivaldate)',
  required: true,
}
export const ModifyProfileRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        Birth: Schema.optionalKey(
          Schema.Struct({
            City: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Créteil'] })),
            Country: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['FR'] })),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['19800101'] })),
            ZipCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['94000'] })),
          }),
        ),
        BirthName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
        Email: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['paule@durand.fr'] }),
        ),
        FirstName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Paule'] })),
        IDFile: Schema.optionalKey(
          Schema.Struct({
            Content64Encoded: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['PIHFPAH20FBIA='] }),
            ),
            Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['id.png'] })),
          }),
        ),
        Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Durand'] })),
        Sex: Schema.optionalKey(Schema.Literals(['male', 'female'])),
      }),
    },
    'multipart/form-data': {
      schema: Schema.Struct({
        Birth: Schema.optionalKey(
          Schema.Struct({
            City: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Créteil'] })),
            Country: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['France'] })),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['19800101'] })),
            ZipCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['94000'] })),
          }),
        ),
        BirthName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
        Email: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['paule@durand.fr'] }),
        ),
        FirstName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Paule'] })),
        IDFile: Schema.optionalKey(Schema.instanceOf(File)),
        Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Durand'] })),
        Sex: Schema.optionalKey(Schema.Literals(['male', 'female'])),
      }),
    },
  },
  description: 'Profile to add',
  required: true,
}
export const ModifyProviderRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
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
          Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['paris', 'comptabilité']] }),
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
    },
  },
  description: 'Provider to modify (except name, class and archivaldate)',
  required: true,
}
export const ModifyReqStatusRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        Status: Schema.optionalKey(
          Schema.Literals(['waiting', 'ended', 'validated']).annotate({
            jsonSchemaExamples: ['waiting'],
          }),
        ),
      }),
    },
  },
  description: 'Status to modify',
  required: true,
}
export const ModifySocialContractRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).annotate({ jsonSchemaExamples: [1548.63] }),
        ),
      }),
    },
  },
  description: 'A social contract to modify',
}
export const ModifySocialDeclarationRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        Amount: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).annotate({ jsonSchemaExamples: [132.63] }),
        ),
        DeclarationDate: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
        ),
      }),
    },
  },
  description: 'A  Social Declaration to modify',
}
export const ModifySocialRegimeRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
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
          Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['paris', 'comptabilité']] }),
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
    },
  },
  description: 'Social Regime to modify (except name, class and archivaldate)',
  required: true,
}
export const ModifySpaceRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        Logo: Schema.optionalKey(
          Schema.Struct({
            Content64Encoded: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['NIFHAZFA07GA='] }),
            ),
            Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['toto.png'] })),
          }),
        ),
        Name: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Mon Entreprise'] }),
        ),
        TemplateSpaceId: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['PHAOH8486'] }),
        ),
      }),
    },
  },
  description: 'Space to modify (except private)',
  required: true,
}
export const ModifyTaxContractRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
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
          Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['paris', 'comptabilité']] }),
        ),
        Level: Schema.optionalKey(
          Schema.Literals(['confidential', 'regular', 'public']).annotate({
            jsonSchemaExamples: ['confidential'],
          }),
        ),
        Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
      }),
    },
  },
  description: 'Tax contract to modify (except name, class and archivaldate)',
  required: true,
}
export const ModifyVATDeclarationRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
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
      }),
    },
  },
  description: 'A VAT Declaration to modify',
}
export const OtherTaxRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Union([
        Schema.Struct({
          Amount: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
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
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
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
    },
    'multipart/form-data': {
      schema: Schema.Struct({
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
            YearMonth: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [201902] })),
          }),
        ),
        Amount: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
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
    },
  },
  description:
    'Other tax declaration to add (either (Reference,DocumentId) either (File,Name,Content64Encoded,Title,Reference) is mandatory)',
  required: true,
}
export const PSpaceRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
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
    },
  },
  description: 'role and groups to apply to the managed private space',
  required: true,
}
export const PasswordRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        Comment: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['mon compte google'] }),
        ),
        Designation: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['compte google'] }),
        ),
        Ident: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['test'] })),
        Link: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['www.google.fr'] })),
        Password: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['azerty'] })),
      }),
    },
  },
  description: 'Password to write',
  required: true,
}
export const PaySlipRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Union([
        Schema.Struct({
          Begin: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160801'] })),
          DocumentId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
          ),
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
          Begin: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160801'] })),
          Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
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
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [1352.63] }),
          ),
          NetAmount: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [1005.63] }),
          ),
          Title: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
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
        }),
      ]),
    },
    'multipart/form-data': {
      schema: Schema.Struct({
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
            YearMonth: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [201902] })),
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).annotate({ jsonSchemaExamples: [2000.5] }),
        ),
        EmployerContributions: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).annotate({ jsonSchemaExamples: [400.5] }),
        ),
        End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160831'] })),
        File: Schema.optionalKey(Schema.instanceOf(File)),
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
        Title: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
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
      }),
    },
  },
  description:
    'Payslip to add (either DocumentId either (File,Name,Content64Encoded,Title) is mandatory)',
  required: true,
}
export const PaySlipsRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Array(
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
    },
    'multipart/form-data': {
      schema: Schema.Array(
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
    },
  },
  description: 'Payslips to add',
  required: true,
}
export const PayrollRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Union([
        Schema.Struct({
          Begin: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160801'] })),
          DocumentId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
          ),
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
          Begin: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160801'] })),
          Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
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
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [1005.63] }),
          ),
          Title: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
          ),
          TotalGrossAmount: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [1548.63] }),
          ),
        }),
      ]),
    },
    'multipart/form-data': {
      schema: Schema.Struct({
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
            YearMonth: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [201902] })),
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).annotate({ jsonSchemaExamples: [1352.63] }),
        ),
        EmployerContributions: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).annotate({ jsonSchemaExamples: [132.63] }),
        ),
        End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160831'] })),
        File: Schema.optionalKey(Schema.instanceOf(File)),
        NetAmount: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).annotate({ jsonSchemaExamples: [1005.63] }),
        ),
        Title: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
        ),
        TotalGrossAmount: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).annotate({ jsonSchemaExamples: [1548.63] }),
        ),
      }),
    },
  },
  description: 'Payroll to add or to generate',
  required: true,
}
export const PersonRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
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
        ArchivalDate: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['20160203'] }),
        ),
        Birth: Schema.optionalKey(
          Schema.Struct({
            Date: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [19671231] }),
            ),
            Place: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Lille'] })),
          }),
        ),
        Comment: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['my brother'] })),
        Email: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['bertrand@monmail.com'] }),
        ),
        FirstName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Bertrand'] })),
        Mobile: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['+33606060606'] }),
        ),
        Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
        Sex: Schema.optionalKey(
          Schema.Literals(['male', 'female']).annotate({ jsonSchemaExamples: ['male'] }),
        ),
      }),
    },
  },
  description: 'Person to add',
  required: true,
}
export const PortfolioRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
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
          Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['paris', 'comptabilité']] }),
        ),
        Level: Schema.optionalKey(
          Schema.Literals(['confidential', 'regular', 'public']).annotate({
            jsonSchemaExamples: ['confidential'],
          }),
        ),
        Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
      }),
    },
  },
  description: 'Portfolio to add (except Class and Name)',
  required: false,
}
export const ProfessionalVehicleRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        About: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
        ),
        Brand: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Renault'] })),
        Comment: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Peugeot Lyon'] }),
        ),
        CompanyTax: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
        DateIn: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20201802'] })),
        DateOut: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20201802'] })),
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
    },
  },
  description: 'Professional vehicle to add',
  required: true,
}
export const ProfileRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        Birth: Schema.optionalKey(
          Schema.Struct({
            City: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Créteil'] })),
            Country: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['FR'] })),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['19800101'] })),
            ZipCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['94000'] })),
          }),
        ),
        BirthName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
        Email: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['paule@durand.fr'] }),
        ),
        FirstName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Paule'] })),
        IDFile: Schema.optionalKey(
          Schema.Struct({
            Content64Encoded: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['PIHFPAH20FBIA='] }),
            ),
            Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['id.png'] })),
          }),
        ),
        Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Durand'] })),
        Sex: Schema.optionalKey(Schema.Literals(['male', 'female'])),
      }),
    },
    'multipart/form-data': {
      schema: Schema.Struct({
        Birth: Schema.optionalKey(
          Schema.Struct({
            City: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Créteil'] })),
            Country: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['France'] })),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['19800101'] })),
            ZipCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['94000'] })),
          }),
        ),
        BirthName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
        Email: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['paule@durand.fr'] }),
        ),
        FirstName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Paule'] })),
        IDFile: Schema.optionalKey(Schema.instanceOf(File)),
        Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Durand'] })),
        Sex: Schema.optionalKey(Schema.Literals(['male', 'female'])),
      }),
    },
  },
  description: 'Profile to add',
  required: true,
}
export const ProviderRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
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
          Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['paris', 'comptabilité']] }),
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
    },
  },
  description: 'Provider to add (except name, class and archivaldate)',
  required: true,
}
export const RegistrationRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['OJFOA'] })),
        Secret: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [123456] })),
      }),
    },
  },
  description: 'code and secret to accept the invitation',
  required: true,
}
export const RequiredDocumentRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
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
    },
    'multipart/form-data': {
      schema: Schema.Struct({
        File: Schema.optionalKey(Schema.instanceOf(File)),
        Name: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
        ),
      }),
    },
  },
  description: 'Required Document to add',
  required: true,
}
export const SendInvitationRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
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
    },
  },
  description: 'content of invitation message to send',
  required: true,
}
export const SocialContractRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Union([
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
          Position: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['cadre'] })),
          WageDevelopments: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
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
          Position: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['cadre'] })),
          Title: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
          ),
          WageDevelopments: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [1548.63] }),
          ),
        }),
      ]),
    },
    'multipart/form-data': {
      schema: Schema.Struct({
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
            YearMonth: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [201902] })),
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).annotate({ jsonSchemaExamples: [1548.63] }),
        ),
      }),
    },
  },
  description:
    'Social contract to add (either DocumentId either (File,Name,Content64Encoded,Title) is mandatory)',
  required: true,
}
export const SocialDeclarationRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Union([
        Schema.Struct({
          Amount: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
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
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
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
    },
    'multipart/form-data': {
      schema: Schema.Struct({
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
            YearMonth: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [201902] })),
          }),
        ),
        Amount: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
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
    },
  },
  description:
    'Social declaration to add (either (Reference,DocumentId) either (File,Name,Content64Encoded,Title,Reference) is mandatory)',
  required: true,
}
export const SocialRegimeRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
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
          Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['paris', 'comptabilité']] }),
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
    },
  },
  description: 'SocialRegime to add (except name, class and archivaldate)',
  required: true,
}
export const SpaceRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        LegalStatut: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['SA'] })),
        Logo: Schema.optionalKey(
          Schema.Struct({
            Content64Encoded: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['NIFHAZFA07GA='] }),
            ),
            Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['toto.png'] })),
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
    },
  },
  description: 'Space to add (except private)',
  required: true,
}
export const StatusRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
        Comment: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['my first code'] }),
        ),
        Label: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['code 1'] })),
      }),
    },
  },
  description: 'Status to add or replace',
  required: true,
}
export const TaxContractRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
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
          Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['paris', 'comptabilité']] }),
        ),
        Level: Schema.optionalKey(
          Schema.Literals(['confidential', 'regular', 'public']).annotate({
            jsonSchemaExamples: ['confidential'],
          }),
        ),
        Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180101'] })),
      }),
    },
  },
  description: 'Tax contract to add',
  required: true,
}
export const VATDeclarationRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Union([
        Schema.Struct({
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
          DocumentId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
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
          Begin: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160801'] })),
          Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
          CollectedVAT: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [1548.63] }),
          ),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
          ),
          CreditVAT: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [400.5] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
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
          Title: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
          ),
        }),
      ]),
    },
    'multipart/form-data': {
      schema: Schema.Struct({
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
            YearMonth: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [201902] })),
          }),
        ),
        Author: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
        ),
        Begin: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160801'] })),
        Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
        CollectedVAT: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).annotate({ jsonSchemaExamples: [1548.63] }),
        ),
        Comment: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
        ),
        CreditVAT: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).annotate({ jsonSchemaExamples: [400.5] }),
        ),
        Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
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
        File: Schema.optionalKey(Schema.instanceOf(File)),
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
        Title: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
        ),
      }),
    },
  },
  description:
    'VATDeclaration to add (either (DocumentId,End) either (File,Name,Content64Encoded,Title,End) is mandatory)',
  required: true,
}
export const VersionRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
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
    },
    'multipart/form-data': {
      schema: Schema.Struct({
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
    },
  },
  description: 'Version to add',
  required: true,
}
export const ZipRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        DocumentId: Schema.optionalKey(
          Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['POFA872498'] })),
        ),
      }),
    },
  },
  description: 'Documents to archive',
  required: true,
}

export const AccountingResponse = {
  content: { 'application/json': { schema: Schema.Array(AccountingSchema) } },
  description: 'A list of accountings document of the folder',
}
export const AccountingYearResponse = {
  content: {
    'application/json': {
      schema: Schema.Array(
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
    },
  },
  description: 'A list of accounting years',
}
export const AccountingsJournalResponse = {
  content: {
    'application/json': {
      schema: Schema.Array(
        Schema.Struct({
          AccountingDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20181123'] }),
          ),
          AccountingDocumentId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['P0I4UIBH91'] }),
          ),
          Class: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['invoice'] })),
          Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['delivered'] })),
          DeliveryDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20181123082356'] }),
          ),
          Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PJDAKAZ9299'] })),
          Number: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [12] }),
          ),
          TargetFolder: Schema.optionalKey(
            Schema.Struct({
              Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P90742HB'] })),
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
          YearMonth: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['201811'] })),
        }),
      ),
    },
  },
  description: 'A list of accountings document (journal)',
}
export const BankResponse = {
  content: { 'application/json': { schema: Schema.Array(BankSchema) } },
  description: 'A list of bank folders',
}
export const BankStatementResponse = {
  content: { 'application/json': { schema: Schema.Array(BankStatementSchema) } },
  description: 'A list of bank statements of the folder bank',
}
export const BusinessGroupResponse = {
  content: { 'application/json': { schema: Schema.Array(BusinessGroupSchema) } },
  description: 'A list of groups',
}
export const CollectiveDecisionResponse = {
  content: {
    'application/json': {
      schema: Schema.Array(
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
    },
  },
  description: 'A list of collective decisions',
}
export const CompanyEntityResponse = {
  content: { 'application/json': { schema: Schema.Array(CompanyEntitySchema) } },
  description: 'A list of company entities',
}
export const ContractResponse = {
  content: { 'application/json': { schema: Schema.Array(ContractSchema) } },
  description: 'A list of contracts folders',
}
export const ContractingCustomerResponse = {
  content: {
    'application/json': {
      schema: Schema.Array(
        (() => {
          const M0 = CustomerSchema
          const M1 = Schema.Struct({
            Contracting: Schema.optionalKey(
              Schema.Struct({
                Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P12345'] })),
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
    },
  },
  description: 'A list of customer folders',
}
export const ContractingPartnerResponse = {
  content: {
    'application/json': {
      schema: Schema.Array(
        Schema.Struct({
          Class: Schema.optionalKey(
            Schema.Literals(['CompanyEntity', 'Person']).annotate({
              jsonSchemaExamples: ['Person'],
            }),
          ),
          Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P12345'] })),
          Role: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['employee'] })),
        }),
      ),
    },
  },
  description: 'A list of contracting partners',
}
export const ContractingSpaceResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        SpaceId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P12345'] })),
      }),
    },
  },
  description: 'Id of contracting space',
}
export const ContractualRelationshipResponse = {
  content: { 'application/json': { schema: Schema.Array(ContractualRelationshipSchema) } },
  description: 'A list of other contract folders',
}
export const ContractualDocumentResponse = {
  content: { 'application/json': { schema: Schema.Array(ContractualDocumentSchema) } },
  description: 'A list of documents of the folder',
}
export const CorporateTaxDeclarationResponse = {
  content: { 'application/json': { schema: Schema.Array(CorporateTaxDeclarationSchema) } },
  description: 'A list of Corporate Tax declarations',
}
export const CurrentDocumentResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        Author: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
        ),
        Class: Schema.optionalKey(
          Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [['Contract', 'Invoice']] })),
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
    },
  },
  description: 'current version of the document',
}
export const CustomerResponse = {
  content: { 'application/json': { schema: Schema.Array(CustomerSchema) } },
  description: 'A list of customer folders',
}
export const DeliveriesJournalResponse = {
  content: {
    'application/json': {
      schema: Schema.Array(
        Schema.Struct({
          Author: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
          Class: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['invoice'] })),
          DeleteDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20220223'] }),
          ),
          DeliveryDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20181123082356'] }),
          ),
          Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PJDAKAZ9299'] })),
          Number: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [12] }),
          ),
          TargetFolder: Schema.optionalKey(
            Schema.Struct({
              Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P90742HB'] })),
              Name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Exercice clos le'] }),
              ),
            }),
          ),
        }),
      ),
    },
  },
  description: 'A list of document (journal)',
}
export const DetailsResponse = {
  content: {
    'application/json': {
      schema: Schema.Array(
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
    },
  },
  description: 'A list of contact details of a person',
}
export const DocumentResponse = {
  content: { 'application/json': { schema: Schema.Array(DocumentSchema) } },
  description: 'A list of documents of the folder',
}
export const DocumentDataResponse = {
  content: {
    'application/json': {
      schema: Schema.Array(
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
    },
  },
  description: 'A list of documents of the folder',
}
export const DocumentSearchResponse = {
  content: {
    'application/json': {
      schema: Schema.Array(
        Schema.Struct({
          Author: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
          ),
          Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
          Extension: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['pdf'] })),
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
    },
  },
  description: 'A list of documents returned by the search',
}
export const EmployeeResponse = {
  content: { 'application/json': { schema: Schema.Array(EmployeeSchema) } },
  description: 'A list of employees folders',
}
export const EmployerResponse = {
  content: { 'application/json': { schema: Schema.Array(EmployerSchema) } },
  description: 'A list of employers folders',
}
export const ExpenseProofResponse = {
  content: { 'application/json': { schema: Schema.Array(ExpenseProofSchema) } },
  description:
    'A list of expense proof of the folder (if the folder is social the PersonId is also returned)',
}
export const ExpenseReportResponse = {
  content: { 'application/json': { schema: Schema.Array(ExpenseReportSchema) } },
  description:
    'A list of expense reports of the folder (if the folder is social the PersonId is also returned)',
}
export const FolderResponse = {
  content: { 'application/json': { schema: Schema.Array(FolderSchema) } },
  description: 'A list of folders',
}
export const FollowUpResponse = {
  content: { 'application/json': { schema: FollowUpSchema } },
  description: 'the folder of a person',
}
export const GroupResponse = {
  content: { 'application/json': { schema: Schema.Array(GroupSchema) } },
  description: 'A list of groups',
}
export const InsuranceResponse = {
  content: { 'application/json': { schema: Schema.Array(InsuranceSchema) } },
  description: 'A list of insurance folders',
}
export const InvoiceResponse = {
  content: { 'application/json': { schema: Schema.Array(InvoiceSchema) } },
  description:
    'A list of invoices of the folder  (if the folder is the root folder (Customers of Providers) the FolderId, the Designation and the Contracting  of the contract are also returned)',
}
export const LegalEntityFollowResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        Class: Schema.optionalKey(
          Schema.Literals(['CompanyEntity', 'Person']).annotate({ jsonSchemaExamples: ['Person'] }),
        ),
        Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P12345'] })),
      }),
    },
  },
  description: 'legal entity of the folder',
}
export const LoanResponse = {
  content: { 'application/json': { schema: Schema.Array(LoanSchema) } },
  description: 'A list of loan folders',
}
export const LogsResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        Enabled: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
      }),
    },
  },
  description: 'State of activation of the logs',
}
export const MailingResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        PageNb: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [2] })),
        Price: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1.37'] })),
      }),
    },
  },
  description: 'A list of documents of the folder',
}
export const MenusResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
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
    },
  },
  description: 'menus of the hub',
}
export const MessageResponse = {
  content: { 'application/json': { schema: Schema.Array(MessageSchema) } },
  description: 'A list of messages',
}
export const NSDResponse = {
  content: {
    'application/json': {
      schema: Schema.Array(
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
    },
  },
  description: 'A list of nominative social declarations of the folder social',
}
export const OneAccessResponse = {
  content: {
    'application/json': {
      schema: (() => {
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
      })(),
    },
  },
  description: 'An access to a folder',
}
export const OneAccessDocumentResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        Access: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              DownloadedOn: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20210205'] }),
              ),
              FirstName: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Martin'] }),
              ),
              Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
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
          Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [['Contract', 'Invoice']] })),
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
    },
  },
  description: 'accesses of one document (without folder date)',
}
export const OneAccountingResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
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
        Author: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
        ),
        Class: Schema.optionalKey(
          Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [['Contract', 'Invoice']] })),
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
    },
  },
  description: 'document with accounting property',
}
export const OneBankResponse = {
  content: { 'application/json': { schema: BankSchema } },
  description: 'A bank folder',
}
export const OneBusinessGroupResponse = {
  content: {
    'application/json': {
      schema: (() => {
        const M0 = BusinessGroupSchema
        const M1 = Schema.Struct({
          Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P45IHFA'] })),
        })
        const M2 = Schema.Struct({
          ModificationDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20190325125042'] }),
          ),
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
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
      })(),
    },
  },
  description: 'A group',
}
export const OneCompanyEntityResponse = {
  content: { 'application/json': { schema: CompanyEntitySchema } },
  description: 'A company entity',
}
export const OneContractualRelationshipResponse = {
  content: { 'application/json': { schema: ContractualRelationshipSchema } },
  description: 'A contractual relationship folder',
}
export const OneCustomerResponse = {
  content: {
    'application/json': {
      schema: (() => {
        const M0 = CustomerSchema
        const M1 = Schema.Struct({
          Actors: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                Active: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['no'] })),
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
      })(),
    },
  },
  description: 'A customer folder',
}
export const OneDocumentResponse = {
  content: {
    '*/*': { schema: Schema.Struct({ File: Schema.optionalKey(Schema.instanceOf(File)) }) },
    'application/json': {
      schema: Schema.Struct({
        Author: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
        ),
        Class: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['Contract', 'Invoice']] }),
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
    },
    'multipart/form-data': {
      schema: Schema.Struct({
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
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
            Extension: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['png'] })),
            Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P45IHFA'] })),
            Title: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
            ),
          }),
        ),
        File: Schema.optionalKey(Schema.instanceOf(File)),
      }),
    },
  },
  description: 'content of one document (without folder date)',
}
export const OneDocumentFoldersResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        Author: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
        ),
        Class: Schema.optionalKey(
          Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [['Contract', 'Invoice']] })),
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
              Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PHFIHA393'] })),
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
    },
  },
  description: 'document with folders',
}
export const OneEmployeeResponse = {
  content: { 'application/json': { schema: EmployeeSchema } },
  description: 'An employee folder',
}
export const OneFolderResponse = {
  content: {
    'application/json': {
      schema: (() => {
        const M0 = FolderSchema
        const M1 = Schema.Struct({
          Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T45IHFA'] })),
        })
        const M2 = Schema.Struct({
          ModificationDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20190325125042'] }),
          ),
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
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
      })(),
    },
  },
  description: 'A folder',
}
export const OneGroupResponse = {
  content: {
    'application/json': {
      schema: (() => {
        const M0 = GroupSchema
        const M1 = Schema.Struct({
          Accesses: Schema.optionalKey(
            Schema.Struct({
              Id: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['PAHIA1564165'] }),
              ),
              Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Social'] })),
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
      })(),
    },
  },
  description: 'A company entity',
}
export const OneInsuranceResponse = {
  content: { 'application/json': { schema: InsuranceSchema } },
  description: 'An insurance folder',
}
export const OneLegalResponse = {
  content: { 'application/json': { schema: LegalSchema } },
  description: 'Legal informations of a space',
}
export const OneLoanResponse = {
  content: { 'application/json': { schema: LoanSchema } },
  description: 'A loan folder',
}
export const OneMessageResponse = {
  content: {
    'application/json': {
      schema: (() => {
        const M0 = MessageSchema
        const M1 = Schema.Struct({
          Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T45IHFA'] })),
        })
        const M2 = Schema.Struct({
          ModificationDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20190325125042'] }),
          ),
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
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
      })(),
    },
  },
  description: 'A message',
}
export const OneNSDResponse = {
  content: {
    'application/json': {
      schema: (() => {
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
      })(),
    },
  },
  description: 'A nominative social declaration of the folder social',
}
export const OnePasswordResponse = {
  content: {
    'application/json': {
      schema: (() => {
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
      })(),
    },
  },
  description: 'A password',
}
export const OnePersonResponse = {
  content: {
    'application/json': {
      schema: (() => {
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
      })(),
    },
  },
  description: 'A person',
}
export const OneProviderResponse = {
  content: { 'application/json': { schema: ProviderSchema } },
  description: 'A provider folder',
}
export const OneSocialRegimeResponse = {
  content: { 'application/json': { schema: SocialRegimeSchema } },
  description: 'A social regime folder',
}
export const OneSpaceResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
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
    },
  },
  description: 'A space',
}
export const OneSpaceWithExtendResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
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
    },
  },
  description: 'A space',
}
export const OneSpaceWithLogoResponse = {
  content: {
    'application/json': { schema: SpaceSchema },
    'multipart/form-data': { schema: SpaceSchema },
  },
  description: 'A space',
}
export const OtherTaxResponse = {
  content: { 'application/json': { schema: Schema.Array(OtherTaxSchema) } },
  description: 'A list of other taxes declarations',
}
export const PartialProfileResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        Birth: Schema.optionalKey(
          Schema.Struct({
            City: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Créteil'] })),
            Country: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['FR'] })),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['19800101'] })),
            ZipCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['94000'] })),
          }),
        ),
        BirthName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
        FirstName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Paule'] })),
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
    },
  },
  description: 'the status of the member',
}
export const PasswordResponse = {
  content: {
    'application/json': {
      schema: Schema.Array(
        (() => {
          const M0 = PasswordSchema
          const M1 = Schema.Struct({
            Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['TJVPJAJJAFA'] })),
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
    },
  },
  description: 'A list of passwords',
}
export const PaySlipResponse = {
  content: { 'application/json': { schema: Schema.Array(PaySlipSchema) } },
  description: 'A list of payslips of the folder employee',
}
export const PayrollResponse = {
  content: { 'application/json': { schema: Schema.Array(PayrollSchema) } },
  description: 'A list of payrolls of the folder social',
}
export const PersonResponse = {
  content: { 'application/json': { schema: Schema.Array(PersonSchema) } },
  description: 'A list of persons',
}
export const PersonAccessResponse = {
  content: {
    'application/json': {
      schema: Schema.Array(
        Schema.Struct({
          Active: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['no'] })),
          IsAdmin: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['yes'] })),
          MemberId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P12345'] })),
          Name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
          ),
          Role: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['collaborator'] }),
          ),
        }),
      ),
    },
  },
  description: 'the access of a person to a customer contract folder',
}
export const PortfoliosResponse = {
  content: {
    'application/json': {
      schema: Schema.Array(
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
    },
  },
  description: 'A list of portfolios',
}
export const ProfessionalVehicleResponse = {
  content: {
    'application/json': {
      schema: Schema.Array(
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
    },
  },
  description: 'A list of professional Vehicles',
}
export const ProfileResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        Birth: Schema.optionalKey(
          Schema.Struct({
            City: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Créteil'] })),
            Country: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['FR'] })),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['19800101'] })),
            ZipCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['94000'] })),
          }),
        ),
        BirthName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
        FirstName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Paule'] })),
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
    },
    'multipart/form-data': {
      schema: Schema.Struct({
        Birth: Schema.optionalKey(
          Schema.Struct({
            City: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Créteil'] })),
            Country: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['France'] })),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['19800101'] })),
            ZipCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['94000'] })),
          }),
        ),
        BirthName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
        FirstName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Paule'] })),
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
    },
  },
  description: 'the status of the member',
}
export const ProviderResponse = {
  content: { 'application/json': { schema: Schema.Array(ProviderSchema) } },
  description: 'A list of provider folders',
}
export const RegistrationResponse = {
  content: {
    'application/json': {
      schema: Schema.Union([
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
    },
  },
  description: 'the method to get the validation code or the registration link',
}
export const RequiredDocumentResponse = {
  content: {
    'application/json': {
      schema: Schema.Array(
        Schema.Struct({
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['recto verso'] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
          DocIds: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({ jsonSchemaExamples: [['PIHFAHAF', 'PPJFAJHFHR94982']] }),
            ),
          ),
          Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['TPKAZ9299'] })),
          Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['passeport'] })),
          Status: Schema.optionalKey(Schema.Literals(['waiting', 'validated', 'ended'])),
        }),
      ),
    },
  },
  description: 'A list of required documents',
}
export const SearchResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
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
              Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P94901'] })),
              Label: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Document 1'] }),
              ),
              Location: Schema.optionalKey(
                Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['Document 1'] })),
              ),
              Score: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [15.5656] })),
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
    },
  },
  description: 'result object of search',
}
export const SectionResponse = {
  content: {
    'application/json': {
      schema: Schema.Array(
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
    },
  },
  description: 'A list of sections of the folder',
}
export const SessionResponse = {
  content: { 'application/json': { schema: SessionSchema } },
  description: 'A session',
}
export const SocialContractResponse = {
  content: { 'application/json': { schema: Schema.Array(SocialContractSchema) } },
  description: 'A list of social contracts of the folder employee',
}
export const SocialDeclarationResponse = {
  content: { 'application/json': { schema: Schema.Array(SocialDeclarationSchema) } },
  description: 'A list of social declarations',
}
export const SocialRegimeResponse = {
  content: { 'application/json': { schema: Schema.Array(SocialRegimeSchema) } },
  description: 'A list of social regime folders',
}
export const SpaceResponse = {
  content: {
    'application/json': {
      schema: Schema.Array(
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
    },
  },
  description: 'A list of Spaces',
}
export const SpaceMenusResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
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
        SpaceId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PFHIAH4684'] })),
        SpaceName: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Mon entreprise'] }),
        ),
      }),
    },
  },
  description: 'menus tree of the hub/box',
}
export const SpaceMenusAllResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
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
        SpaceId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PFHIAH4684'] })),
        SpaceName: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Mon entreprise'] }),
        ),
      }),
    },
  },
  description: 'menus tree of the hub',
}
export const SpaceOneMenusResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        Label: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Dossier banque'] }),
        ),
        MenuId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PFHIAH4684'] })),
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
    },
  },
  description: 'menu tree of the hub/box',
}
export const SpacesInvoicingResponse = {
  content: { 'application/json': { schema: Schema.Array(SpacesInvoicingSchema) } },
  description: 'A list of csv invoicings',
}
export const StatusResponse = {
  content: {
    'application/json': {
      schema: Schema.Array(
        Schema.Struct({
          Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my first code'] }),
          ),
          Label: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['code 1'] })),
        }),
      ),
    },
  },
  description: 'A list of status of',
}
export const SumInvoiceResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        BeforeVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1229.5] })),
        InclVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1329.5] })),
        VAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [29.5] })),
      }),
    },
  },
  description: 'Sum of the invoices of the folder',
}
export const TaxContractResponse = {
  content: {
    'application/json': {
      schema: Schema.Array(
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
    },
  },
  description: 'A list of tax contracts',
}
export const TriggersResponse = {
  content: { 'application/json': { schema: Schema.Array(TriggerSchema) } },
  description: 'A list of triggers',
}
export const VATDeclarationResponse = {
  content: { 'application/json': { schema: Schema.Array(VATDeclarationSchema) } },
  description: 'A list of VAT declarations',
}

export const getBoxMenusHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Menus: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            Class: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Customer'] })),
            Id: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['/F/Piozhgzihgiahgoi'] }),
            ),
            Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['My Folder'] })),
          }),
        ),
      ),
      SpaceId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PFHIAH4684'] })),
      SpaceName: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Mon entreprise'] }),
      ),
    }),
  ),
})

export const getBusinessGroupsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(BusinessGroupSchema)),
})

export const postBusinessGroupsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Client Durand'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P1234'] })),
    }),
  ),
})

export const patchBusinessGroupsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Client Durand'] })),
    }),
  ),
})

export const getBusinessGroupsAllHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ Name: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Array(BusinessGroupSchema)),
})

export const getBusinessGroupsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }) }),
  ),
  response: Schema.toStandardSchemaV1(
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
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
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
    })(),
  ),
})

export const getBusinessGroupsIdSpacesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Mon Entreprise'] })),
      Type: Schema.optionalKey(
        Schema.Literals(['private', 'enterprise', 'company', 'association']).annotate({
          jsonSchemaExamples: ['private'],
        }),
      ),
      RegistrationNumber: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['12345'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
})

export const deleteBusinessGroupsIdSpacesSpaceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
    }),
  ),
})

export const postBusinessGroupsIdSpacesSpaceIdLegalEntitiesPersonIdCustomersFolderIdGuestInSpaceHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
        spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
        personId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
        folderId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
      }),
    ),
    json: Schema.toStandardSchemaV1(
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
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P1234'] })),
      }),
    ),
  })

export const postBusinessGroupsIdSpacesSpaceIdLegalEntitiesPersonIdCustomersFolderIdSpacesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
        spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
        personId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
        folderId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
      }),
    ),
    json: Schema.toStandardSchemaV1(
      Schema.Struct({
        Logo: Schema.optionalKey(
          Schema.Struct({
            Content64Encoded: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['NIFHAZFA07GA='] }),
            ),
            Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['toto.png'] })),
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
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P1234'] })),
      }),
    ),
  })

export const getHubBusinessGroupsIdMenusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ Id: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Menus: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            Class: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Customer'] })),
            Id: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['/F/Piozhgzihgiahgoi'] }),
            ),
            Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['My Folder'] })),
          }),
        ),
      ),
      SpaceId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PFHIAH4684'] })),
      SpaceName: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Mon entreprise'] }),
      ),
    }),
  ),
})

export const postHubDocumentsHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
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
          YearMonth: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [201902] })),
        }),
      ),
      Author: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
      ),
      Comment: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['my document'] })),
      Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
      File: Schema.instanceOf(File),
      Title: Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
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
          YearMonth: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [201902] })),
        }),
      ),
      AddContractAllowed: Schema.optionalKey(
        Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
      ),
      Author: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
      ),
      Comment: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['my document'] })),
      Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
      File: Schema.Struct({
        Content64Encoded: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
        ),
        Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Mon Document'] })),
      }),
      Title: Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
    }),
  ),
})

export const getHubMenusHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Menus: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            Class: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Customer'] })),
            Id: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['/F/Piozhgzihgiahgoi'] }),
            ),
            Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['My Folder'] })),
          }),
        ),
      ),
      SpaceId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PFHIAH4684'] })),
      SpaceName: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Mon entreprise'] }),
      ),
    }),
  ),
})

export const getHubMenusAllHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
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
            Class: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Customer'] })),
            Id: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['/F/Piozhgzihgiahgoi'] }),
            ),
            Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['My Folder'] })),
          }),
        ),
      ),
      SpaceId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PFHIAH4684'] })),
      SpaceName: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Mon entreprise'] }),
      ),
    }),
  ),
})

export const postHubPayslipsHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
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
          YearMonth: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [201902] })),
        }),
      ),
      Author: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
      ),
      Comment: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['my document'] })),
      Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
      File: Schema.instanceOf(File),
      Title: Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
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
          YearMonth: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [201902] })),
        }),
      ),
      AddContractAllowed: Schema.optionalKey(
        Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
      ),
      Author: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
      ),
      Comment: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['my document'] })),
      Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
      File: Schema.Struct({
        Content64Encoded: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
        ),
        Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Mon Document'] })),
      }),
      Title: Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
    }),
  ),
})

export const postHubSpacesSpaceIdDocumentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }) }),
  ),
  form: Schema.toStandardSchemaV1(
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
          YearMonth: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [201902] })),
        }),
      ),
      Author: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
      ),
      Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
      Comment: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['my document'] })),
      Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
      File: Schema.instanceOf(File),
      Title: Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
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
          YearMonth: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [201902] })),
        }),
      ),
      Author: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
      ),
      Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
      Comment: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['my document'] })),
      Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
      File: Schema.Struct({
        Content64Encoded: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
        ),
        Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Mon Document'] })),
      }),
      Title: Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
    }),
  ),
})

export const getHubSpacesSpaceIdMenusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Folders: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PIHDOIAH81'] })),
            Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['My Folder'] })),
          }),
        ),
      ),
      Workbooks: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['customer'] })),
      ),
    }),
  ),
})

export const postHubSpacesSpaceIdPayslipsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }) }),
  ),
  form: Schema.toStandardSchemaV1(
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
          YearMonth: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [201902] })),
        }),
      ),
      Author: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
      ),
      Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
      Comment: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['my document'] })),
      Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
      File: Schema.instanceOf(File),
      Title: Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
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
          YearMonth: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [201902] })),
        }),
      ),
      Author: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
      ),
      Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
      Comment: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['my document'] })),
      Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
      File: Schema.Struct({
        Content64Encoded: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
        ),
        Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Mon Document'] })),
      }),
      Title: Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
    }),
  ),
})

export const getMenusHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Label: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dossier banque'] })),
      MenuId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PFHIAH4684'] })),
      Pictogram: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['KPFJAPFJKA'] })),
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
})

export const postMenusMenuIdDocumentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ menuId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }) }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      Author: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
      ),
      Comment: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['my document'] })),
      Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
      File: Schema.instanceOf(File),
      Title: Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      Author: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
      ),
      Comment: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['my document'] })),
      Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
      File: Schema.Struct({
        Content64Encoded: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
        ),
        Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Mon Document'] })),
      }),
      Title: Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Report: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: ['T1234'] })),
    }),
  ),
})

export const getProfileHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Contract: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['member'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Birth: Schema.optionalKey(
        Schema.Struct({
          City: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Créteil'] })),
          Country: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['FR'] })),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['19800101'] })),
          ZipCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['94000'] })),
        }),
      ),
      BirthName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
      FirstName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Paule'] })),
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
})

export const postProfileHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      Birth: Schema.optionalKey(
        Schema.Struct({
          City: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Créteil'] })),
          Country: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['France'] })),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['19800101'] })),
          ZipCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['94000'] })),
        }),
      ),
      BirthName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
      Email: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['paule@durand.fr'] }),
      ),
      FirstName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Paule'] })),
      IDFile: Schema.optionalKey(Schema.instanceOf(File)),
      Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Durand'] })),
      Sex: Schema.optionalKey(Schema.Literals(['male', 'female'])),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      Birth: Schema.optionalKey(
        Schema.Struct({
          City: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Créteil'] })),
          Country: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['FR'] })),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['19800101'] })),
          ZipCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['94000'] })),
        }),
      ),
      BirthName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
      Email: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['paule@durand.fr'] }),
      ),
      FirstName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Paule'] })),
      IDFile: Schema.optionalKey(
        Schema.Struct({
          Content64Encoded: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['PIHFPAH20FBIA='] }),
          ),
          Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['id.png'] })),
        }),
      ),
      Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Durand'] })),
      Sex: Schema.optionalKey(Schema.Literals(['male', 'female'])),
    }),
  ),
})

export const patchProfileHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      Birth: Schema.optionalKey(
        Schema.Struct({
          City: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Créteil'] })),
          Country: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['France'] })),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['19800101'] })),
          ZipCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['94000'] })),
        }),
      ),
      BirthName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
      Email: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['paule@durand.fr'] }),
      ),
      FirstName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Paule'] })),
      IDFile: Schema.optionalKey(Schema.instanceOf(File)),
      Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Durand'] })),
      Sex: Schema.optionalKey(Schema.Literals(['male', 'female'])),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      Birth: Schema.optionalKey(
        Schema.Struct({
          City: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Créteil'] })),
          Country: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['FR'] })),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['19800101'] })),
          ZipCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['94000'] })),
        }),
      ),
      BirthName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
      Email: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['paule@durand.fr'] }),
      ),
      FirstName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Paule'] })),
      IDFile: Schema.optionalKey(
        Schema.Struct({
          Content64Encoded: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['PIHFPAH20FBIA='] }),
          ),
          Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['id.png'] })),
        }),
      ),
      Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Durand'] })),
      Sex: Schema.optionalKey(Schema.Literals(['male', 'female'])),
    }),
  ),
})

export const patchProfileEmailHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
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
        EmailCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1256'] })),
        SMSCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['FAHF'] })),
      }),
    ]),
  ),
})

export const getProfileIdFileHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Contract: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['member'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Birth: Schema.optionalKey(
        Schema.Struct({
          City: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Créteil'] })),
          Country: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['FR'] })),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['19800101'] })),
          ZipCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['94000'] })),
        }),
      ),
      BirthName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
      FirstName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Paule'] })),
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
})

export const patchProfileMobileHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        Mobile: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [33606060606] })),
      }),
      Schema.Struct({
        Mobile: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [33606060606] })),
        Password: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['azerty'] })),
        SMSCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['FAHF'] })),
      }),
    ]),
  ),
})

export const getRegistrationHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ Code: Schema.String.annotate({ jsonSchemaExamples: ['HFIHA'] }) }),
  ),
  response: Schema.toStandardSchemaV1(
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
})

export const postRegistrationHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['OJFOA'] })),
      Secret: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [123456] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Private: Schema.optionalKey(
        Schema.Struct({
          FolderId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['POJFA987EA'] }),
          ),
          SpaceId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P1234'] })),
        }),
      ),
    }),
  ),
})

export const getSessionHandler = defineHandler({
  response: Schema.toStandardSchemaV1(SessionSchema),
})

export const getSpacesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Mon Entreprise'] })),
      Type: Schema.optionalKey(
        Schema.Literals(['private', 'enterprise', 'company', 'association']).annotate({
          jsonSchemaExamples: ['private'],
        }),
      ),
      RegistrationNumber: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['12345'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
})

export const postSpacesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      LegalStatut: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['SA'] })),
      Logo: Schema.optionalKey(
        Schema.Struct({
          Content64Encoded: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['NIFHAZFA07GA='] }),
          ),
          Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['toto.png'] })),
        }),
      ),
      Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Mon Entreprise'] })),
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P1234'] })),
    }),
  ),
})

export const getSpacesAllHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Mon Entreprise'] })),
      Type: Schema.optionalKey(
        Schema.Literals(['private', 'enterprise', 'company', 'association']).annotate({
          jsonSchemaExamples: ['private'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
})

export const getSpacesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P12345'] })),
      ModificationDate: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['20190325125042'] }),
      ),
      Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Mon Entreprise'] })),
      Type: Schema.optionalKey(
        Schema.Literals(['private', 'enterprise', 'company', 'association']).annotate({
          jsonSchemaExamples: ['company'],
        }),
      ),
    }),
  ),
})

export const deleteSpacesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }) }),
  ),
})

export const patchSpacesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      Logo: Schema.optionalKey(
        Schema.Struct({
          Content64Encoded: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['NIFHAZFA07GA='] }),
          ),
          Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['toto.png'] })),
        }),
      ),
      Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Mon Entreprise'] })),
      TemplateSpaceId: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['PHAOH8486'] }),
      ),
    }),
  ),
})

export const getSpacesIdAccountingYearHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['201603'] })),
      EffectiveDate: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['20160301'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
      })(),
    ),
  ),
})

export const postSpacesIdAccountingYearHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P198746'] }) }),
  ),
  json: Schema.toStandardSchemaV1(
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
        Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['paris', 'comptabilité']] }),
      ),
      Level: Schema.optionalKey(
        Schema.Literals(['confidential', 'regular', 'public']).annotate({
          jsonSchemaExamples: ['confidential'],
        }),
      ),
      NetIncome: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [52634.36] })),
      NetPosition: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [14580.36] })),
      Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180101'] })),
      Tax: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [45698.36] })),
      TaxableIncome: Schema.optionalKey(
        Schema.Number.annotate({ jsonSchemaExamples: [869523.36] }),
      ),
      Turnover: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1025.36] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
    }),
  ),
})

export const getSpacesIdCollectiveDecisionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160302,null'] })),
      Event: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['OGM'] })),
      Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
      HasCompanyRegistrationCertificate: Schema.optionalKey(
        Schema.Literals(['true', 'false']).annotate({ jsonSchemaExamples: ['true'] }),
      ),
      HasStatus: Schema.optionalKey(
        Schema.Literals(['true', 'false']).annotate({ jsonSchemaExamples: ['true'] }),
      ),
      HasSireneRegister: Schema.optionalKey(
        Schema.Literals(['true', 'false']).annotate({ jsonSchemaExamples: ['true'] }),
      ),
      HasMinutes: Schema.optionalKey(
        Schema.Literals(['true', 'false']).annotate({ jsonSchemaExamples: ['true'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
      })(),
    ),
  ),
})

export const postSpacesIdCollectiveDecisionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P198746'] }) }),
  ),
  json: Schema.toStandardSchemaV1(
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
        Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['paris', 'comptabilité']] }),
      ),
      Level: Schema.optionalKey(
        Schema.Literals(['confidential', 'regular', 'public']).annotate({
          jsonSchemaExamples: ['confidential'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
    }),
  ),
})

export const getSpacesIdCompanyEntitiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Name: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Source de France'] }),
      ),
      LegalName: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Source de France SAS'] }),
      ),
      RegistrationNumber: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['12356213854'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(CompanyEntitySchema)),
})

export const postSpacesIdCompanyEntitiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['T198746'] }) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      ApeCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['420F'] })),
      ArchivalDate: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['20160203'] }),
      ),
      Comment: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['my brother'] })),
      LegalName: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Mon entreprise Dupond'] }),
      ),
      LegalStatut: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['SAS'] })),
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
    }),
  ),
})

export const getSpacesIdCompanyEntitiesAllHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Name: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Source de France'] }),
      ),
      RegistrationNumber: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['12356213854'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(CompanyEntitySchema)),
})

export const getSpacesIdCompanyEntitiesCompanyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }),
      companyId: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(CompanyEntitySchema),
})

export const patchSpacesIdCompanyEntitiesCompanyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P187867864'] }),
      companyId: Schema.String.annotate({ jsonSchemaExamples: ['P1863763784'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      ApeCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['420F'] })),
      ArchivalDate: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['20160203'] }),
      ),
      Comment: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['my brother'] })),
      LegalName: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Mon entreprise Dupond'] }),
      ),
      LegalStatut: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['SAS'] })),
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
})

export const getSpacesIdCompanyEntitiesPersonIdDetailsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }),
      personId: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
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
        Designation: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Office'] })),
        Email: Schema.optionalKey(
          Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [['bertrand@monmail.com']] })),
        ),
        Phone: Schema.optionalKey(
          Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [['+33606060606']] })),
        ),
      }),
    ),
  ),
})

export const postSpacesIdCompanyEntitiesPersonIdDetailsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
      personId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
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
      Designation: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Office'] })),
      Email: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [['bertrand@monmail.com']] })),
      ),
      Phone: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [['+33606060606']] })),
      ),
    }),
  ),
})

export const deleteSpacesIdCompanyEntitiesPersonIdDetailsDesignationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
      personId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
      designation: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
    }),
  ),
})

export const postSpacesIdDocumentsDownloadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P198746'] }) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      DocumentId: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['POFA872498'] })),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ZipFile: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['KPFKPKAAFKFJ'] })),
    }),
  ),
})

export const getSpacesIdFoldersFolderIdPersonsMemberIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
      memberId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
      folderId: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        Active: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['no'] })),
        IsAdmin: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['yes'] })),
        MemberId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P12345'] })),
        Name: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
        ),
        Role: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['collaborator'] })),
      }),
    ),
  ),
})

export const patchSpacesIdFoldersFolderIdPersonsMemberIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
      memberId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
      folderId: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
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
})

export const patchSpacesIdFoldersFolderIdPersonsMemberIdActiveaccessHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
      memberId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
      folderId: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
    }),
  ),
})

export const patchSpacesIdFoldersFolderIdPersonsMemberIdUnactiveaccessHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
      memberId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
      folderId: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
    }),
  ),
})

export const postSpacesIdFoldersFolderIdPersonsPersonIdGuestInSpaceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      folderId: Schema.String.annotate({ jsonSchemaExamples: ['T198NFNIAJFAA46'] }),
      personId: Schema.String.annotate({ jsonSchemaExamples: ['P198NFNIAJFAA46'] }),
      id: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(InvitationPersonSchema),
})

export const getSpacesIdGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['RH'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(GroupSchema)),
})

export const postSpacesIdGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['T198746'] }) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      EndDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160203'] })),
      Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['RH'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
    }),
  ),
})

export const getSpacesIdGroupsAllHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['RH'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(GroupSchema)),
})

export const getSpacesIdGroupsGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }),
      groupId: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = GroupSchema
      const M1 = Schema.Struct({
        Accesses: Schema.optionalKey(
          Schema.Struct({
            Id: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['PAHIA1564165'] }),
            ),
            Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Social'] })),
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
    })(),
  ),
})

export const patchSpacesIdGroupsGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P187867864'] }),
      groupId: Schema.String.annotate({ jsonSchemaExamples: ['P1863763784'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      EndDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160203'] })),
      Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['RH'] })),
    }),
  ),
})

export const deleteSpacesIdGroupsGroupIdFoldersFolderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P187867864'] }),
      groupId: Schema.String.annotate({ jsonSchemaExamples: ['P1863763784'] }),
      folderId: Schema.String.annotate({ jsonSchemaExamples: ['P1863763784'] }),
    }),
  ),
})

export const patchSpacesIdGroupsGroupIdFoldersFolderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P187867864'] }),
      groupId: Schema.String.annotate({ jsonSchemaExamples: ['P1863763784'] }),
      folderId: Schema.String.annotate({ jsonSchemaExamples: ['P1863763784'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      Right: Schema.optionalKey(
        Schema.Literals(['read', 'write']).annotate({ jsonSchemaExamples: ['read'] }),
      ),
    }),
  ),
})

export const deleteSpacesIdGroupsGroupIdPersonsMemberIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P187867864'] }),
      groupId: Schema.String.annotate({ jsonSchemaExamples: ['P1863763784'] }),
      memberId: Schema.String.annotate({ jsonSchemaExamples: ['P1863763784'] }),
    }),
  ),
})

export const patchSpacesIdGroupsGroupIdPersonsMemberIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P187867864'] }),
      groupId: Schema.String.annotate({ jsonSchemaExamples: ['P1863763784'] }),
      memberId: Schema.String.annotate({ jsonSchemaExamples: ['P1863763784'] }),
    }),
  ),
})

export const getSpacesIdLegalHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }) }),
  ),
  response: Schema.toStandardSchemaV1(LegalSchema),
})

export const patchSpacesIdLegalHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }) }),
  ),
  json: Schema.toStandardSchemaV1(LegalSchema),
})

export const getSpacesIdLogoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }) }),
  ),
  response: Schema.toStandardSchemaV1(SpaceSchema),
})

export const getSpacesIdPersonsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Function: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['employee'] })),
      Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
      Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Germain'] })),
      Validated: Schema.optionalKey(
        Schema.Literals(['true', 'false']).annotate({ jsonSchemaExamples: ['true'] }),
      ),
      Email: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['maxgermain@maxgermain.com'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PersonSchema)),
})

export const postSpacesIdPersonsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P198746'] }) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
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
      ArchivalDate: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['20160203'] }),
      ),
      Birth: Schema.optionalKey(
        Schema.Struct({
          Date: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [19671231] }),
          ),
          Place: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Lille'] })),
        }),
      ),
      Comment: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['my brother'] })),
      Email: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['bertrand@monmail.com'] }),
      ),
      FirstName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Bertrand'] })),
      Mobile: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['+33606060606'] })),
      Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
      Sex: Schema.optionalKey(
        Schema.Literals(['male', 'female']).annotate({ jsonSchemaExamples: ['male'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
    }),
  ),
})

export const getSpacesIdPersonsAllHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Germain'] })),
      Function: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['employee'] })),
      Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
      Validated: Schema.optionalKey(
        Schema.Literals(['true', 'false']).annotate({ jsonSchemaExamples: ['true'] }),
      ),
      Email: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['maxgermain@maxgermain.com'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PersonSchema)),
})

export const patchSpacesIdPersonsMemberIdPlayerHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
      memberId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      ClientManagement: Schema.optionalKey(Schema.Literals(['no', 'manager', 'adn'])),
      IsAdmin: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
      Player: Schema.Literals(['guest', 'owner', 'manager', 'assistant', 'collaborator']).annotate({
        jsonSchemaExamples: ['guest'],
      }),
      PlayerEnd: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20210203'] })),
    }),
  ),
})

export const getSpacesIdPersonsPersonIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }),
      personId: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
        Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input) && Schema.is(M3)(input)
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
    })(),
  ),
})

export const deleteSpacesIdPersonsPersonIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
      personId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
    }),
  ),
})

export const patchSpacesIdPersonsPersonIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
      personId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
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
      ArchivalDate: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['20160203'] }),
      ),
      Birth: Schema.optionalKey(
        Schema.Struct({
          Date: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [19671231] }),
          ),
          Place: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Lille'] })),
        }),
      ),
      Comment: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['my brother'] })),
      Email: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['bertrand@monmail.com'] }),
      ),
      FirstName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Bertrand'] })),
      Mobile: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['+33606060606'] })),
      Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
      Sex: Schema.optionalKey(
        Schema.Literals(['male', 'female']).annotate({ jsonSchemaExamples: ['male'] }),
      ),
    }),
  ),
})

export const getSpacesIdPersonsPersonIdDetailsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }),
      personId: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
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
        Designation: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Office'] })),
        Email: Schema.optionalKey(
          Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [['bertrand@monmail.com']] })),
        ),
        Phone: Schema.optionalKey(
          Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [['+33606060606']] })),
        ),
      }),
    ),
  ),
})

export const postSpacesIdPersonsPersonIdDetailsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
      personId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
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
      Designation: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Office'] })),
      Email: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [['bertrand@monmail.com']] })),
      ),
      Phone: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [['+33606060606']] })),
      ),
    }),
  ),
})

export const deleteSpacesIdPersonsPersonIdDetailsDesignationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
      personId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
      designation: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
    }),
  ),
})

export const getSpacesIdPersonsPersonIdFoldersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }),
      personId: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(FolderSchema)),
})

export const getSpacesIdPersonsPersonIdGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }),
      personId: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(GroupSchema)),
})

export const getSpacesIdPersonsPersonIdPortfoliosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }),
      personId: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
      })(),
    ),
  ),
})

export const postSpacesIdPersonsPersonIdPortfoliosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P198746'] }),
      personId: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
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
        Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['paris', 'comptabilité']] }),
      ),
      Level: Schema.optionalKey(
        Schema.Literals(['confidential', 'regular', 'public']).annotate({
          jsonSchemaExamples: ['confidential'],
        }),
      ),
      Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P1234'] })),
    }),
  ),
})

export const patchSpacesIdPortfoliosPortfolioIdPersonsMemberIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
      memberId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
      portfolioId: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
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
})

export const getSpacesIdProfessionalVehiclesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Designation: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['peugeot'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
      })(),
    ),
  ),
})

export const postSpacesIdProfessionalVehiclesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P198746'] }) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      About: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
      ),
      Brand: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Renault'] })),
      Comment: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Peugeot Lyon'] })),
      CompanyTax: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
      DateIn: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20201802'] })),
      DateOut: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20201802'] })),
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
    }),
  ),
})

export const getSpacesIdSettingsNf203LogsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Enabled: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
    }),
  ),
})

export const postSpacesIdSettingsNf203LogsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P198746'] }) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      Enabled: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
    }),
  ),
})

export const getSpacesIdStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }) }),
  ),
  response: Schema.toStandardSchemaV1(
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
})

export const postSpacesIdStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
      Comment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['my first code'] }),
      ),
      Label: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['code 1'] })),
    }),
  ),
})

export const deleteSpacesIdStatusCodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
      code: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
    }),
  ),
})

export const getSpacesIdTaxContractsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }) }),
  ),
  response: Schema.toStandardSchemaV1(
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
      })(),
    ),
  ),
})

export const postSpacesIdTaxContractsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P198746'] }) }),
  ),
  json: Schema.toStandardSchemaV1(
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
        Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['paris', 'comptabilité']] }),
      ),
      Level: Schema.optionalKey(
        Schema.Literals(['confidential', 'regular', 'public']).annotate({
          jsonSchemaExamples: ['confidential'],
        }),
      ),
      Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180101'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
    }),
  ),
})

export const getSpacesIdTriggersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TriggerSchema)),
})

export const postSpacesIdTriggersNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P198746'] }),
      name: Schema.String.annotate({ jsonSchemaExamples: ['collect'] }),
    }),
  ),
})

export const deleteSpacesIdTriggersNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P198746'] }),
      name: Schema.String.annotate({ jsonSchemaExamples: ['collect'] }),
    }),
  ),
})

export const deleteSpacesSpaceIdCommonFoldersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
})

export const patchSpacesSpaceIdCommonFoldersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      About: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
      ),
      ArchivalDate: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['20160203'] }),
      ),
      Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
      Keywords: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['paris', 'comptabilité']] }),
      ),
      Level: Schema.optionalKey(
        Schema.Literals(['confidential', 'regular', 'public']).annotate({
          jsonSchemaExamples: ['confidential'],
        }),
      ),
      Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
    }),
  ),
})

export const getSpacesSpaceIdCompanyEntitiesIdFollowUpsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(FolderSchema)),
})

export const getSpacesSpaceIdCustomersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      CustomerNumber: Schema.optionalKey(Schema.String),
      WithContractingPartner: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(CustomerSchema)),
})

export const getSpacesSpaceIdCustomersAllHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      CustomerNumber: Schema.optionalKey(Schema.String),
      WithContractingPartner: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(CustomerSchema)),
})

export const getSpacesSpaceIdDocumentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      FullText: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['durand'] })),
      Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
      Class: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['payslip'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        Author: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
        ),
        Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
        Comment: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
        ),
        Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
        Extension: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['pdf'] })),
        Folders: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PHFIHA393'] })),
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
})

export const patchSpacesSpaceIdDocumentsDocumentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
      documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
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
          YearMonth: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [201802] })),
        }),
      ),
      Author: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
      ),
      Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
      Comment: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['my document'] })),
      Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
      Title: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
      ),
    }),
  ),
})

export const getSpacesSpaceIdDocumentsDocumentIdExtendHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      documentId: Schema.String.annotate({ jsonSchemaExamples: ['P15646IFHA476'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
      })(),
    ),
  ),
})

export const postSpacesSpaceIdDocumentsDocumentIdExtendHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      documentId: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P1234'] })),
    }),
  ),
})

export const getSpacesSpaceIdDocumentsDocumentIdFoldersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      documentId: Schema.String.annotate({ jsonSchemaExamples: ['P15646IFHA476'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Author: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
      ),
      Class: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [['Contract', 'Invoice']] })),
      ),
      Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
      Comment: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['my document'] })),
      Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
      Extension: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['png'] })),
      FolderDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
      Folders: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PHFIHA393'] })),
            Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['My Folder'] })),
          }),
        ),
      ),
      Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P45IHFA'] })),
      Title: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
      ),
    }),
  ),
})

export const postSpacesSpaceIdDocumentsDocumentIdMailingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      documentId: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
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
      Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Société Dupond'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      PageNb: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [2] })),
      Price: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1.37'] })),
    }),
  ),
})

export const getSpacesSpaceIdDocumentsDocumentIdMailingpriceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      documentId: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      PageNb: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [2] })),
      Price: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1.37'] })),
    }),
  ),
})

export const getSpacesSpaceIdDocumentsDocumentIdVersionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      documentId: Schema.String.annotate({ jsonSchemaExamples: ['P15646IFHA476'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(DocumentSchema)),
})

export const postSpacesSpaceIdDocumentsDocumentIdVersionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      documentId: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      Author: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
      ),
      Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
      Comment: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['my document'] })),
      Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
      File: Schema.optionalKey(Schema.instanceOf(File)),
      Title: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      Author: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
      ),
      Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
      Comment: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['my document'] })),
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P1234'] })),
    }),
  ),
})

export const getSpacesSpaceIdDocumentsDocumentIdVersionsCurrentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      documentId: Schema.String.annotate({ jsonSchemaExamples: ['P15646IFHA476'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Author: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
      ),
      Class: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [['Contract', 'Invoice']] })),
      ),
      Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
      Comment: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['my document'] })),
      Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
      Extension: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['png'] })),
      Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P45IHFA'] })),
      Title: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
      ),
    }),
  ),
})

export const getSpacesSpaceIdDocumentsIdAccessHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P15646IFHA476'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
            Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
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
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [['Contract', 'Invoice']] })),
      ),
      Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
      Comment: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['my document'] })),
      Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
      Extension: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['png'] })),
      Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P45IHFA'] })),
      Title: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
      ),
    }),
  ),
})

export const getSpacesSpaceIdDocumentsIdAccountingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P15646IFHA476'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
          YearMonth: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [201802] })),
        }),
      ),
      Author: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
      ),
      Class: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [['Contract', 'Invoice']] })),
      ),
      Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
      Comment: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['my document'] })),
      Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
      Extension: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['png'] })),
      Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P45IHFA'] })),
      Title: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
      ),
    }),
  ),
})

export const getSpacesSpaceIdDocumentsIdDownloadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P15646IFHA476'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Author: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
      ),
      Class: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['Contract', 'Invoice']] }),
      ),
      Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
      Comment: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['my document'] })),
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
})

export const getSpacesSpaceIdEmployeesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      SSNumber: Schema.optionalKey(Schema.String),
      EmployeeNumber: Schema.optionalKey(Schema.String),
      WithContractingPartner: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(EmployeeSchema)),
})

export const getSpacesSpaceIdEmployeesAllHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      SSNumber: Schema.optionalKey(Schema.String),
      EmployeeNumber: Schema.optionalKey(Schema.String),
      WithContractingPartner: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(EmployeeSchema)),
})

export const getSpacesSpaceIdEmployersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployeeNumber: Schema.optionalKey(Schema.String),
      WithContractingPartner: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(EmployeeSchema)),
})

export const getSpacesSpaceIdEmployersAllHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployeeNumber: Schema.optionalKey(Schema.String),
      WithContractingPartner: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(EmployeeSchema)),
})

export const getSpacesSpaceIdExtendHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Extend: Schema.optionalKey(
        Schema.Struct({}).annotate({ jsonSchemaExamples: [{ test: 'test' }] }),
      ),
      Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P12345'] })),
      ModificationDate: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['20190325125042'] }),
      ),
      Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Mon Entreprise'] })),
      Type: Schema.optionalKey(
        Schema.Literals(['private', 'enterprise', 'company', 'association']).annotate({
          jsonSchemaExamples: ['company'],
        }),
      ),
    }),
  ),
})

export const postSpacesSpaceIdExtendHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }) }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P1234'] })),
    }),
  ),
})

export const getSpacesSpaceIdFoldersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Name: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Secrétariat juridique'] }),
      ),
      Keywords: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['juridique'] })),
      RootFolders: Schema.optionalKey(
        Schema.Literal('all').annotate({ jsonSchemaExamples: ['all'] }),
      ),
      Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
      Class: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['social'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(FolderSchema)),
})

export const getSpacesSpaceIdFoldersAllHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Name: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Secrétariat juridique'] }),
      ),
      Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
      Keywords: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['juridique'] })),
      Class: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['social'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(FolderSchema)),
})

export const deleteSpacesSpaceIdFoldersFolderIdBankStatementsDocumentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
      folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
      documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
    }),
  ),
})

export const patchSpacesSpaceIdFoldersFolderIdBankStatementsDocumentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
      folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
      documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      Balance: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1352.63] })),
      Number: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: ['10015848'] })),
      StatementDate: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
      ),
    }),
  ),
})

export const deleteSpacesSpaceIdFoldersFolderIdContractualDocumentsDocumentIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
      }),
    ),
  })

export const patchSpacesSpaceIdFoldersFolderIdContractualDocumentsDocumentIdHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
      }),
    ),
    json: Schema.toStandardSchemaV1(
      Schema.Struct({
        Amount: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1001.36'] })),
        Designation: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['contrat client'] }),
        ),
        Reference: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['151465AFHIA'] }),
        ),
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
      }),
    ),
  },
)

export const deleteSpacesSpaceIdFoldersFolderIdCorporateTaxDeclarationsDocumentIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
      }),
    ),
  })

export const patchSpacesSpaceIdFoldersFolderIdCorporateTaxDeclarationsDocumentIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
      }),
    ),
    json: Schema.toStandardSchemaV1(
      Schema.Struct({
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
      }),
    ),
  })

export const deleteSpacesSpaceIdFoldersFolderIdExpenseProofsDocumentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
      folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
      documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
    }),
  ),
})

export const patchSpacesSpaceIdFoldersFolderIdExpenseProofsDocumentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
      folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
      documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      Account: Schema.optionalKey(
        Schema.Literals(['CAB', 'IKM', 'PRK', 'TXI', 'VOY', 'PTT', 'FHR', 'DIV', 'RES']).annotate({
          jsonSchemaExamples: ['CAB'],
        }),
      ),
      ArchivalDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [20211231] })),
      BeforeVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1000] })),
      ExpenseDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20200202'] })),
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
})

export const deleteSpacesSpaceIdFoldersFolderIdExpenseReportsDocumentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
      folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
      documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
    }),
  ),
})

export const patchSpacesSpaceIdFoldersFolderIdExpenseReportsDocumentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
      folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
      documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      BeforeVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1000] })),
      ExpenseDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20200202'] })),
      InclVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1200] })),
      ProcessingDate: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['20200203'] }),
      ),
      VAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [19.5] })),
    }),
  ),
})

export const deleteSpacesSpaceIdFoldersFolderIdInvoicesDocumentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
      folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
      documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
    }),
  ),
})

export const patchSpacesSpaceIdFoldersFolderIdInvoicesDocumentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
      folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
      documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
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
    }),
  ),
})

export const getSpacesSpaceIdFoldersFolderIdNominativeSocialDeclarationsDocumentIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
      }),
    ),
    response: Schema.toStandardSchemaV1(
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
      })(),
    ),
  })

export const deleteSpacesSpaceIdFoldersFolderIdOtherTaxesDocumentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
      folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
      documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
    }),
  ),
})

export const patchSpacesSpaceIdFoldersFolderIdOtherTaxesDocumentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
      folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
      documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      Amount: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({ jsonSchemaExamples: [132.63] }),
      ),
      DeclarationDate: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
      ),
      Reference: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['décla CFE'] })),
    }),
  ),
})

export const deleteSpacesSpaceIdFoldersFolderIdPayrollsDocumentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
      folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
      documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
    }),
  ),
})

export const patchSpacesSpaceIdFoldersFolderIdPayrollsDocumentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
      folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
      documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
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
    }),
  ),
})

export const postSpacesSpaceIdFoldersFolderIdPayrollsDocumentIdRefreshHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
      folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
      documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
    }),
  ),
})

export const deleteSpacesSpaceIdFoldersFolderIdPayslipsDocumentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
      folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
      documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
    }),
  ),
})

export const patchSpacesSpaceIdFoldersFolderIdPayslipsDocumentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
      folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
      documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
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
    }),
  ),
})

export const deleteSpacesSpaceIdFoldersFolderIdSocialContractsDocumentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
      folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
      documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
    }),
  ),
})

export const patchSpacesSpaceIdFoldersFolderIdSocialContractsDocumentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
      folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
      documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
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
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({ jsonSchemaExamples: [1548.63] }),
      ),
    }),
  ),
})

export const deleteSpacesSpaceIdFoldersFolderIdSocialDeclarationsDocumentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
      folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
      documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
    }),
  ),
})

export const patchSpacesSpaceIdFoldersFolderIdSocialDeclarationsDocumentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
      folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
      documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      Amount: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({ jsonSchemaExamples: [132.63] }),
      ),
      DeclarationDate: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
      ),
    }),
  ),
})

export const deleteSpacesSpaceIdFoldersFolderIdVatDeclarationsDocumentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
      folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
      documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
    }),
  ),
})

export const patchSpacesSpaceIdFoldersFolderIdVatDeclarationsDocumentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
      folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
      documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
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
    }),
  ),
})

export const getSpacesSpaceIdFoldersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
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
    })(),
  ),
})

export const patchSpacesSpaceIdFoldersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      About: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
      ),
      Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
      Keywords: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['paris', 'comptabilité']] }),
      ),
      Level: Schema.optionalKey(
        Schema.Literals(['confidential', 'regular', 'public']).annotate({
          jsonSchemaExamples: ['confidential'],
        }),
      ),
    }),
  ),
})

export const deleteSpacesSpaceIdFoldersIdAccountingYearHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
})

export const patchSpacesSpaceIdFoldersIdAccountingYearHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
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
        Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['paris', 'comptabilité']] }),
      ),
      Level: Schema.optionalKey(
        Schema.Literals(['confidential', 'regular', 'public']).annotate({
          jsonSchemaExamples: ['confidential'],
        }),
      ),
      NetIncome: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [52634.36] })),
      NetPosition: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [14580.36] })),
      Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180101'] })),
      Tax: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [45698.36] })),
      TaxableIncome: Schema.optionalKey(
        Schema.Number.annotate({ jsonSchemaExamples: [869523.36] }),
      ),
      Turnover: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1025.36] })),
    }),
  ),
})

export const getSpacesSpaceIdFoldersIdAccountingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160321,null'] })),
      FolderDate: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['20180306,null'] }),
      ),
      Title: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Accounting'] })),
      Workbook: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Accounting'] })),
      Class: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Invoice'] })),
      AccountedOn: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['20180201,null'] }),
      ),
      WithFolders: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['yes'] })),
      Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AccountingSchema)),
})

export const getSpacesSpaceIdFoldersIdAccountingsJournalHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      DeliveryDate: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['20191123082536,null'] }),
      ),
      AccountingDate: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['20170215,null'] }),
      ),
      Number: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ jsonSchemaExamples: ['12,17'] }),
      ),
      Workbook: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['cashwoucher'] })),
      YearMonth: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['201802'] })),
      Class: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['invoice'] })),
      Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['delivered'] })),
      TargetFolderName: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Exercice*'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        AccountingDate: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['20181123'] }),
        ),
        AccountingDocumentId: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['P0I4UIBH91'] }),
        ),
        Class: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['invoice'] })),
        Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['delivered'] })),
        DeliveryDate: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['20181123082356'] }),
        ),
        Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PJDAKAZ9299'] })),
        Number: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [12] }),
        ),
        TargetFolder: Schema.optionalKey(
          Schema.Struct({
            Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P90742HB'] })),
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
        YearMonth: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['201811'] })),
      }),
    ),
  ),
})

export const getSpacesSpaceIdFoldersIdBankHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(BankSchema),
})

export const deleteSpacesSpaceIdFoldersIdBankHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
})

export const patchSpacesSpaceIdFoldersIdBankHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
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
        Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['paris', 'comptabilité']] }),
      ),
      Level: Schema.optionalKey(
        Schema.Literals(['confidential', 'regular', 'public']).annotate({
          jsonSchemaExamples: ['confidential'],
        }),
      ),
      Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
    }),
  ),
})

export const getSpacesSpaceIdFoldersIdBankStatementsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160321, null'] })),
      Number: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['201603'] })),
      Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(BankStatementSchema)),
})

export const postSpacesSpaceIdFoldersIdBankStatementsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  form: Schema.toStandardSchemaV1(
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
          YearMonth: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [201902] })),
        }),
      ),
      Author: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
      ),
      Balance: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1352.63] }),
      ),
      Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
      Comment: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['my document'] })),
      Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
      File: Schema.optionalKey(Schema.instanceOf(File)),
      Number: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: ['10015848'] }),
      ),
      StatementDate: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
      ),
      Title: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        Balance: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1352.63] })),
        DocumentId: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
        ),
        Number: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: ['10015848'] })),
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
            YearMonth: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [201902] })),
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
        Number: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: ['10015848'] })),
        StatementDate: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
        ),
        Title: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
        ),
      }),
    ]),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
    }),
  ),
})

export const patchSpacesSpaceIdFoldersIdCollectiveDecisionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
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
        Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['paris', 'comptabilité']] }),
      ),
      Level: Schema.optionalKey(
        Schema.Literals(['confidential', 'regular', 'public']).annotate({
          jsonSchemaExamples: ['confidential'],
        }),
      ),
    }),
  ),
})

export const getSpacesSpaceIdFoldersIdCommonFoldersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P15646IFHA476'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Folder one'] })),
      Keywords: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['juridique'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(FolderSchema)),
})

export const postSpacesSpaceIdFoldersIdCommonFoldersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      About: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
      ),
      ArchivalDate: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['20160203'] }),
      ),
      Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
      Keywords: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['paris', 'comptabilité']] }),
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
    }),
  ),
})

export const getSpacesSpaceIdFoldersIdCommonFoldersAllHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P15646IFHA476'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Folder one'] })),
      Keywords: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['juridique'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(FolderSchema)),
})

export const getSpacesSpaceIdFoldersIdContractingPartnerHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        Class: Schema.optionalKey(
          Schema.Literals(['CompanyEntity', 'Person']).annotate({ jsonSchemaExamples: ['Person'] }),
        ),
        Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P12345'] })),
        Role: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['employee'] })),
      }),
    ),
  ),
})

export const getSpacesSpaceIdFoldersIdContractingPartnerSpaceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        Class: Schema.optionalKey(
          Schema.Literals(['CompanyEntity', 'Person']).annotate({ jsonSchemaExamples: ['Person'] }),
        ),
        Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P12345'] })),
        Role: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['employee'] })),
      }),
    ),
  ),
})

export const getSpacesSpaceIdFoldersIdContractualDocumentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160321,null'] })),
      FolderDate: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['20180306,null'] }),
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
        ]).annotate({ jsonSchemaExamples: ['amendment'] }),
      ),
      Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ContractualDocumentSchema)),
})

export const postSpacesSpaceIdFoldersIdContractualDocumentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  form: Schema.toStandardSchemaV1(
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
          YearMonth: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [201902] })),
        }),
      ),
      Amount: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1001.36'] })),
      Author: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
      ),
      Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
      Comment: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['my document'] })),
      Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
      Designation: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['contrat client'] }),
      ),
      File: Schema.optionalKey(Schema.instanceOf(File)),
      Reference: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['151465AFHIA'] }),
      ),
      StartDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20181128'] })),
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
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        Amount: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1001.36'] })),
        Designation: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['contrat client'] }),
        ),
        DocumentId: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
        ),
        Reference: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['151465AFHIA'] }),
        ),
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
            YearMonth: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [201902] })),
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
        StartDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20181128'] })),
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
    }),
  ),
})

export const getSpacesSpaceIdFoldersIdContractualRelationshipHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ContractualRelationshipSchema),
})

export const getSpacesSpaceIdFoldersIdCoporateTaxDeclarationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160321, null'] })),
      Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(CorporateTaxDeclarationSchema)),
})

export const postSpacesSpaceIdFoldersIdCoporateTaxDeclarationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  form: Schema.toStandardSchemaV1(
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
          YearMonth: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [201902] })),
        }),
      ),
      Amount: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          )
          .annotate({ jsonSchemaExamples: [132.63] }),
      ),
      Author: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
      ),
      Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
      Comment: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['my document'] })),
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
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          )
          .annotate({ jsonSchemaExamples: [10.63] }),
      ),
      TaxBase: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          )
          .annotate({ jsonSchemaExamples: [123.36] }),
      ),
      Title: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        Amount: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).annotate({ jsonSchemaExamples: [10.63] }),
        ),
        TaxBase: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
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
            YearMonth: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [201902] })),
          }),
        ),
        Amount: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).annotate({ jsonSchemaExamples: [10.63] }),
        ),
        TaxBase: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).annotate({ jsonSchemaExamples: [123.36] }),
        ),
        Title: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
        ),
      }),
    ]),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
    }),
  ),
})

export const getSpacesSpaceIdFoldersIdCustomerHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = CustomerSchema
      const M1 = Schema.Struct({
        Actors: Schema.optionalKey(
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
    })(),
  ),
})

export const deleteSpacesSpaceIdFoldersIdCustomerHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
})

export const patchSpacesSpaceIdFoldersIdCustomerHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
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
        Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['paris', 'comptabilité']] }),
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
})

export const getSpacesSpaceIdFoldersIdDeliveriesJournalHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      DeliveryDate: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['20191123082536,null'] }),
      ),
      AccountingDate: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['20170215,null'] }),
      ),
      Number: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ jsonSchemaExamples: ['12,17'] }),
      ),
      Class: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['invoice'] })),
      TargetFolderName: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Exercice*'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        Author: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
        Class: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['invoice'] })),
        DeleteDate: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['20220223'] }),
        ),
        DeliveryDate: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['20181123082356'] }),
        ),
        Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PJDAKAZ9299'] })),
        Number: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [12] }),
        ),
        TargetFolder: Schema.optionalKey(
          Schema.Struct({
            Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P90742HB'] })),
            Name: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Exercice clos le'] }),
            ),
          }),
        ),
      }),
    ),
  ),
})

export const getSpacesSpaceIdFoldersIdDocumentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160321,null'] })),
      Title: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Facture EDF'] })),
      FolderDate: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['20180306,null'] }),
      ),
      Class: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Contract'] })),
      Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(DocumentSchema)),
})

export const postSpacesSpaceIdFoldersIdDocumentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  form: Schema.toStandardSchemaV1(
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
          YearMonth: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [201902] })),
        }),
      ),
      Author: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
      ),
      Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
      Comment: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['my document'] })),
      Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
      File: Schema.optionalKey(Schema.instanceOf(File)),
      Title: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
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
            YearMonth: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [201902] })),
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P1234'] })),
    }),
  ),
})

export const patchSpacesSpaceIdFoldersIdDocumentsDocumentIdDetachHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
      documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
    }),
  ),
})

export const getSpacesSpaceIdFoldersIdEmployeeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmployeeSchema),
})

export const deleteSpacesSpaceIdFoldersIdEmployeeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
})

export const patchSpacesSpaceIdFoldersIdEmployeeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      About: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
      ),
      Comment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
      ),
      ContractType: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['01'] })),
      EmployeeNumber: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['13587FAZCD420F'] }),
      ),
      End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
      Function: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['commercial'] })),
      Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
      Keywords: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['paris', 'comptabilité']] }),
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
})

export const getSpacesSpaceIdFoldersIdExpenseProofsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160321,null'] })),
      FolderDate: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['20180306,null'] }),
      ),
      Status: Schema.optionalKey(
        Schema.Literals(['R', 'W', 'V']).annotate({ jsonSchemaExamples: ['R'] }),
      ),
      NoExpenseReport: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: ['1'] }),
      ),
      Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ExpenseProofSchema)),
})

export const postSpacesSpaceIdFoldersIdExpenseProofsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      Account: Schema.optionalKey(
        Schema.Literals(['CAB', 'IKM', 'PRK', 'TXI', 'VOY', 'PTT', 'FHR', 'DIV', 'RES']).annotate({
          jsonSchemaExamples: ['CAB'],
        }),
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
          YearMonth: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [201902] })),
        }),
      ),
      ArchivalDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [20211231] })),
      Author: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
      ),
      BeforeVAT: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1000] }),
      ),
      Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
      Comment: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['my document'] })),
      Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
      ExpenseDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20200202'] })),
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
      VAT: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [19.5] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        Account: Schema.optionalKey(
          Schema.Literals(['CAB', 'IKM', 'PRK', 'TXI', 'VOY', 'PTT', 'FHR', 'DIV', 'RES']).annotate(
            { jsonSchemaExamples: ['CAB'] },
          ),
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
          Schema.Literals(['CAB', 'IKM', 'PRK', 'TXI', 'VOY', 'PTT', 'FHR', 'DIV', 'RES']).annotate(
            { jsonSchemaExamples: ['CAB'] },
          ),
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
            YearMonth: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [201902] })),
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
    }),
  ),
})

export const getSpacesSpaceIdFoldersIdExpenseReportsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160321,null'] })),
      FolderDate: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['20180306,null'] }),
      ),
      WithExtend: Schema.optionalKey(
        Schema.Literals(['true', 'false']).annotate({ jsonSchemaExamples: ['true'] }),
      ),
      Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
      ProcessingDate: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['20180526,null'] }),
      ),
      ExpenseDate: Schema.optionalKey(
        Schema.Unknown.annotate({ jsonSchemaExamples: ['20180526,null'] }),
      ),
      SortOrder: Schema.optionalKey(
        Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
      ),
      SortName: Schema.optionalKey(
        Schema.Literals(['ExpenseDate', 'InclVAT', 'Title']).annotate({
          jsonSchemaExamples: ['ExpenseDate'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ExpenseReportSchema)),
})

export const postSpacesSpaceIdFoldersIdExpenseReportsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  form: Schema.toStandardSchemaV1(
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
          YearMonth: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [201902] })),
        }),
      ),
      Author: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
      ),
      BeforeVAT: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1000] }),
      ),
      Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
      Comment: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['my document'] })),
      Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
      ExpenseDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20200202'] })),
      File: Schema.optionalKey(Schema.instanceOf(File)),
      InclVAT: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1200] }),
      ),
      ProcessingDate: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['20200203'] }),
      ),
      Title: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
      ),
      VAT: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [19.5] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        BeforeVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1000] })),
        Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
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
            YearMonth: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [201902] })),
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
    }),
  ),
})

export const getSpacesSpaceIdFoldersIdExpenseReportsExpenseReportIdExpenseProofsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
        spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        expenseReportId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160321'] })),
        Status: Schema.optionalKey(
          Schema.Literals(['R', 'W', 'V']).annotate({ jsonSchemaExamples: ['R'] }),
        ),
        FolderDate: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: [20180202000000] }),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(ExpenseProofSchema)),
  })

export const getSpacesSpaceIdFoldersIdInsuranceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(InsuranceSchema),
})

export const deleteSpacesSpaceIdFoldersIdInsuranceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
})

export const patchSpacesSpaceIdFoldersIdInsuranceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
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
        Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['paris', 'comptabilité']] }),
      ),
      Level: Schema.optionalKey(
        Schema.Literals(['confidential', 'regular', 'public']).annotate({
          jsonSchemaExamples: ['confidential'],
        }),
      ),
      PolicyNumber: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1358'] })),
      Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
    }),
  ),
})

export const getSpacesSpaceIdFoldersIdInvoicesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Title: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['factrure'] })),
      Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160321,null'] })),
      Number: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [23585] })),
      InclVAT: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: ['100.50,123.69'] }),
      ),
      BeforeVAT: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: ['102.50,123.69'] }),
      ),
      DueDate: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['20201231,20211231'] }),
      ),
      PaymentDate: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['20201201,20211201'] }),
      ),
      InvoiceDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20201201'] })),
      FolderDate: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['20180306,null'] }),
      ),
      AccountedOn: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20220101'] })),
      WithExtend: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['202102,null'] }),
      ),
      Extend: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            '[{"Name":"field1","Equals":"test"},{"Name":"field2","Start":"20180101"},{"Name":"field3","End":"20190101"}]',
          ],
        }),
      ),
      Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
      SortOrder: Schema.optionalKey(
        Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
      ),
      SortName: Schema.optionalKey(
        Schema.Literals([
          'DueDate',
          'PaymentDate',
          'InvoiceDate',
          'InclVAT',
          'Contracting',
          'Title',
        ]).annotate({ jsonSchemaExamples: ['PaymentDate'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(InvoiceSchema)),
})

export const postSpacesSpaceIdFoldersIdInvoicesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  form: Schema.toStandardSchemaV1(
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
          YearMonth: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [201902] })),
        }),
      ),
      Author: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
      ),
      BeforeVAT: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1000] }),
      ),
      Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
      Comment: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['my document'] })),
      Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
      DueDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [20190130] })),
      File: Schema.optionalKey(Schema.instanceOf(File)),
      InclVAT: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [1200] }),
      ),
      InvoiceDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20200202'] })),
      Number: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['036459879874'] })),
      PaymentDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [20190131] })),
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
      VAT: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [19.5] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        BeforeVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1000] })),
        Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
        DocumentId: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
        ),
        DueDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [20190130] })),
        InclVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1200] })),
        InvoiceDate: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['20200202'] }),
        ),
        Number: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['036459879874'] }),
        ),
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
            YearMonth: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [201902] })),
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
        PaymentDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [20190131] })),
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
    }),
  ),
})

export const getSpacesSpaceIdFoldersIdLegalEntityHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Class: Schema.optionalKey(
        Schema.Literals(['CompanyEntity', 'Person']).annotate({ jsonSchemaExamples: ['Person'] }),
      ),
      Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P12345'] })),
    }),
  ),
})

export const getSpacesSpaceIdFoldersIdLoanHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(LoanSchema),
})

export const deleteSpacesSpaceIdFoldersIdLoanHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
})

export const patchSpacesSpaceIdFoldersIdLoanHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      About: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
      ),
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
      Comment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
      ),
      Designation: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['emprunt entreprise'] }),
      ),
      DueAmount: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({ jsonSchemaExamples: [1000.6] }),
      ),
      End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
      Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
      Keywords: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['paris', 'comptabilité']] }),
      ),
      Level: Schema.optionalKey(
        Schema.Literals(['confidential', 'regular', 'public']).annotate({
          jsonSchemaExamples: ['confidential'],
        }),
      ),
      MonthsNumber: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [12] })),
      Rate: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({ jsonSchemaExamples: [2.5] }),
      ),
      Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
      TotalCost: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({ jsonSchemaExamples: [10200] }),
      ),
    }),
  ),
})

export const getSpacesSpaceIdFoldersIdMessagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
      id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Text: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['*welcom*'] })),
      Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
      MessageDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190202'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(MessageSchema)),
})

export const postSpacesSpaceIdFoldersIdMessagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      Level: Schema.optionalKey(
        Schema.Literals(['confidential', 'regular']).annotate({
          jsonSchemaExamples: ['confidential'],
        }),
      ),
      MessageDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160203'] })),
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
})

export const getSpacesSpaceIdFoldersIdMessagesMessageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
      messageId: Schema.String.annotate({ jsonSchemaExamples: ['TJOFJAFA8Y'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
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
    })(),
  ),
})

export const patchSpacesSpaceIdFoldersIdMessagesMessageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
      messageId: Schema.String.annotate({ jsonSchemaExamples: ['TJOFJAFA8Y'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      Level: Schema.optionalKey(
        Schema.Literals(['confidential', 'regular']).annotate({
          jsonSchemaExamples: ['confidential'],
        }),
      ),
      MessageDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160203'] })),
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
})

export const getSpacesSpaceIdFoldersIdNominativeSocialDeclarationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160321, null'] })),
      Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
      })(),
    ),
  ),
})

export const getSpacesSpaceIdFoldersIdOtherTaxesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160321, null'] })),
      Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(OtherTaxSchema)),
})

export const postSpacesSpaceIdFoldersIdOtherTaxesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  form: Schema.toStandardSchemaV1(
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
          YearMonth: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [201902] })),
        }),
      ),
      Amount: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          )
          .annotate({ jsonSchemaExamples: [132.63] }),
      ),
      Author: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
      ),
      Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
      Comment: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['my document'] })),
      Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
      DeclarationDate: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
      ),
      File: Schema.optionalKey(Schema.instanceOf(File)),
      Reference: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['décla CFE'] })),
      Title: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        Amount: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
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
            YearMonth: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [201902] })),
          }),
        ),
        Amount: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
    }),
  ),
})

export const getSpacesSpaceIdFoldersIdPasswordsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
      id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      (() => {
        const M0 = PasswordSchema
        const M1 = Schema.Struct({
          Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['TJVPJAJJAFA'] })),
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
      })(),
    ),
  ),
})

export const postSpacesSpaceIdFoldersIdPasswordsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      Comment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['mon compte google'] }),
      ),
      Designation: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['compte google'] }),
      ),
      Ident: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['test'] })),
      Link: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['www.google.fr'] })),
      Password: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['azerty'] })),
    }),
  ),
})

export const getSpacesSpaceIdFoldersIdPasswordsPasswordIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
      passwordId: Schema.String.annotate({ jsonSchemaExamples: ['TJOFJAFA8Y'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
    })(),
  ),
})

export const deleteSpacesSpaceIdFoldersIdPasswordsPasswordIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
      passwordId: Schema.String.annotate({ jsonSchemaExamples: ['TJOFJAFA8Y'] }),
    }),
  ),
})

export const patchSpacesSpaceIdFoldersIdPasswordsPasswordIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
      passwordId: Schema.String.annotate({ jsonSchemaExamples: ['TJOFJAFA8Y'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      Comment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['mon compte google'] }),
      ),
      Designation: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['compte google'] }),
      ),
      Ident: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['test'] })),
      Link: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['www.google.fr'] })),
      Password: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['azerty'] })),
    }),
  ),
})

export const getSpacesSpaceIdFoldersIdPayrollsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160321, null'] })),
      Begin: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160321,null'] })),
      End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160321,null'] })),
      Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PayrollSchema)),
})

export const postSpacesSpaceIdFoldersIdPayrollsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  form: Schema.toStandardSchemaV1(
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
          YearMonth: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [201902] })),
        }),
      ),
      Author: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
      ),
      Begin: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160801'] })),
      Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
      Comment: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['my document'] })),
      Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
      EmployeeContributions: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          )
          .annotate({ jsonSchemaExamples: [1352.63] }),
      ),
      EmployerContributions: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          )
          .annotate({ jsonSchemaExamples: [132.63] }),
      ),
      End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160831'] })),
      File: Schema.optionalKey(Schema.instanceOf(File)),
      NetAmount: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          )
          .annotate({ jsonSchemaExamples: [1005.63] }),
      ),
      Title: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
      ),
      TotalGrossAmount: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          )
          .annotate({ jsonSchemaExamples: [1548.63] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        Begin: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160801'] })),
        DocumentId: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
        ),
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
            YearMonth: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [201902] })),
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).annotate({ jsonSchemaExamples: [1352.63] }),
        ),
        EmployerContributions: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).annotate({ jsonSchemaExamples: [1005.63] }),
        ),
        Title: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
        ),
        TotalGrossAmount: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).annotate({ jsonSchemaExamples: [1548.63] }),
        ),
      }),
    ]),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
    }),
  ),
})

export const postSpacesSpaceIdFoldersIdPayrollsPayrollIdNominativeSocialDeclarationHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
        spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        payrollId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
      }),
    ),
    form: Schema.toStandardSchemaV1(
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
            YearMonth: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [201902] })),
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
    json: Schema.toStandardSchemaV1(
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
      ]),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
      }),
    ),
  })

export const deleteSpacesSpaceIdFoldersIdPayrollsPayrollIdNominativeSocialDeclarationHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
        spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        payrollId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
      }),
    ),
  })

export const getSpacesSpaceIdFoldersIdPayslipsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160321, null'] })),
      Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PaySlipSchema)),
})

export const postSpacesSpaceIdFoldersIdPayslipsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  form: Schema.toStandardSchemaV1(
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
          YearMonth: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [201902] })),
        }),
      ),
      Author: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
      ),
      Begin: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160801'] })),
      Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
      Comment: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['my document'] })),
      Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
      EmployeeContributions: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          )
          .annotate({ jsonSchemaExamples: [2000.5] }),
      ),
      EmployerContributions: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          )
          .annotate({ jsonSchemaExamples: [400.5] }),
      ),
      End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160831'] })),
      File: Schema.optionalKey(Schema.instanceOf(File)),
      FixedGrossAmount: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          )
          .annotate({ jsonSchemaExamples: [1352.63] }),
      ),
      NetAmount: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          )
          .annotate({ jsonSchemaExamples: [1005.63] }),
      ),
      Title: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
      ),
      TotalGrossAmount: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          )
          .annotate({ jsonSchemaExamples: [1548.63] }),
      ),
      Vacation: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          )
          .annotate({ jsonSchemaExamples: [20.5] }),
      ),
      VariableGrossAmount: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          )
          .annotate({ jsonSchemaExamples: [132.63] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        Begin: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160801'] })),
        DocumentId: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
        ),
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
            YearMonth: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [201902] })),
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).annotate({ jsonSchemaExamples: [2000.5] }),
        ),
        EmployerContributions: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).annotate({ jsonSchemaExamples: [1352.63] }),
        ),
        NetAmount: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).annotate({ jsonSchemaExamples: [1005.63] }),
        ),
        Title: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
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
      }),
    ]),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
    }),
  ),
})

export const deleteSpacesSpaceIdFoldersIdPortfolioPortfolioIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
      portfolioId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
})

export const deleteSpacesSpaceIdFoldersIdProfessionalVehicleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
})

export const patchSpacesSpaceIdFoldersIdProfessionalVehicleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      About: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
      ),
      Brand: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Renault'] })),
      Comment: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Peugeot Lyon'] })),
      CompanyTax: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
      DateIn: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20201802'] })),
      DateOut: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20201802'] })),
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
})

export const getSpacesSpaceIdFoldersIdProviderHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProviderSchema),
})

export const deleteSpacesSpaceIdFoldersIdProviderHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
})

export const patchSpacesSpaceIdFoldersIdProviderHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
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
        Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['paris', 'comptabilité']] }),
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
})

export const getSpacesSpaceIdFoldersIdRequiredDocumentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        Comment: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['recto verso'] }),
        ),
        Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
        DocIds: Schema.optionalKey(
          Schema.Array(
            Schema.String.annotate({ jsonSchemaExamples: [['PIHFAHAF', 'PPJFAJHFHR94982']] }),
          ),
        ),
        Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['TPKAZ9299'] })),
        Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['passeport'] })),
        Status: Schema.optionalKey(Schema.Literals(['waiting', 'validated', 'ended'])),
      }),
    ),
  ),
})

export const postSpacesSpaceIdFoldersIdRequiredDocumentsRequireddocumentidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
      requireddocumentid: Schema.String.annotate({ jsonSchemaExamples: ['T156HUFHA476'] }),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      File: Schema.optionalKey(Schema.instanceOf(File)),
      Name: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P1234'] })),
    }),
  ),
})

export const patchSpacesSpaceIdFoldersIdRequiredDocumentsRequireddocumentidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
      requireddocumentid: Schema.String.annotate({ jsonSchemaExamples: ['T156HUFHA476'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      Status: Schema.optionalKey(
        Schema.Literals(['waiting', 'ended', 'validated']).annotate({
          jsonSchemaExamples: ['waiting'],
        }),
      ),
    }),
  ),
})

export const deleteSpacesSpaceIdFoldersIdRequiredDocumentsRequireddocumentidDocumentsDocumentIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
        spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        requireddocumentid: Schema.String.annotate({ jsonSchemaExamples: ['T156HUFHA476'] }),
        documentId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
      }),
    ),
  })

export const getSpacesSpaceIdFoldersIdSectionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
      })(),
    ),
  ),
})

export const getSpacesSpaceIdFoldersIdSocialContractsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160321, null'] })),
      Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SocialContractSchema)),
})

export const postSpacesSpaceIdFoldersIdSocialContractsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  form: Schema.toStandardSchemaV1(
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
          YearMonth: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [201902] })),
        }),
      ),
      Author: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
      ),
      Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
      Comment: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['my document'] })),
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
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          )
          .annotate({ jsonSchemaExamples: [1548.63] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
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
        Position: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['cadre'] })),
        WageDevelopments: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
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
            YearMonth: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [201902] })),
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
        Position: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['cadre'] })),
        Title: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
        ),
        WageDevelopments: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).annotate({ jsonSchemaExamples: [1548.63] }),
        ),
      }),
    ]),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
    }),
  ),
})

export const getSpacesSpaceIdFoldersIdSocialDeclarationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160321, null'] })),
      Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SocialDeclarationSchema)),
})

export const postSpacesSpaceIdFoldersIdSocialDeclarationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  form: Schema.toStandardSchemaV1(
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
          YearMonth: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [201902] })),
        }),
      ),
      Amount: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          )
          .annotate({ jsonSchemaExamples: [132.63] }),
      ),
      Author: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
      ),
      Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
      Comment: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['my document'] })),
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
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        Amount: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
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
            YearMonth: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [201902] })),
          }),
        ),
        Amount: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
    }),
  ),
})

export const getSpacesSpaceIdFoldersIdSocialRegimesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(SocialRegimeSchema),
})

export const deleteSpacesSpaceIdFoldersIdSocialRegimesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
})

export const patchSpacesSpaceIdFoldersIdSocialRegimesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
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
        Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['paris', 'comptabilité']] }),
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
})

export const getSpacesSpaceIdFoldersIdSumInvoicesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Number: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [23585] })),
      InclVat: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: ['100.50,101.50'] }),
      ),
      BeforeVAT: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: ['102.50,101.50'] }),
      ),
      DueDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20201231'] })),
      PaymentDate: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['20201201,null'] }),
      ),
      InvoiceDate: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['20201201,null'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      BeforeVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1229.5] })),
      InclVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1329.5] })),
      VAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [29.5] })),
    }),
  ),
})

export const deleteSpacesSpaceIdFoldersIdTaxContractHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
})

export const patchSpacesSpaceIdFoldersIdTaxContractHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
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
        Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['paris', 'comptabilité']] }),
      ),
      Level: Schema.optionalKey(
        Schema.Literals(['confidential', 'regular', 'public']).annotate({
          jsonSchemaExamples: ['confidential'],
        }),
      ),
      Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
    }),
  ),
})

export const getSpacesSpaceIdFoldersIdVatDeclarationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160321, null'] })),
      Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(VATDeclarationSchema)),
})

export const postSpacesSpaceIdFoldersIdVatDeclarationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  form: Schema.toStandardSchemaV1(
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
          YearMonth: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [201902] })),
        }),
      ),
      Author: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
      ),
      Begin: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160801'] })),
      Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
      CollectedVAT: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          )
          .annotate({ jsonSchemaExamples: [1548.63] }),
      ),
      Comment: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['my document'] })),
      CreditVAT: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          )
          .annotate({ jsonSchemaExamples: [400.5] }),
      ),
      Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
      DeductibleVAT: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          )
          .annotate({ jsonSchemaExamples: [20.5] }),
      ),
      End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160831'] })),
      ExemptTurnover: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          )
          .annotate({ jsonSchemaExamples: [132.63] }),
      ),
      File: Schema.optionalKey(Schema.instanceOf(File)),
      Number: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['153126'] })),
      PayableVAT: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          )
          .annotate({ jsonSchemaExamples: [2000.5] }),
      ),
      TaxableTurnover: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          )
          .annotate({ jsonSchemaExamples: [1352.63] }),
      ),
      Title: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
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
        DocumentId: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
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
            YearMonth: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [201902] })),
          }),
        ),
        Author: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
        ),
        Begin: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160801'] })),
        Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
        CollectedVAT: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).annotate({ jsonSchemaExamples: [1548.63] }),
        ),
        Comment: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
        ),
        CreditVAT: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).annotate({ jsonSchemaExamples: [400.5] }),
        ),
        Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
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
        Title: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
        ),
      }),
    ]),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
    }),
  ),
})

export const getSpacesSpaceIdFoldersIdDocumentClassHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
      documentClass: Schema.String.annotate({ jsonSchemaExamples: ['birthCertificate'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(DocumentSchema)),
})

export const postSpacesSpaceIdFoldersIdDocumentClassHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
      documentClass: Schema.String.annotate({ jsonSchemaExamples: ['birthCertificate'] }),
    }),
  ),
  form: Schema.toStandardSchemaV1(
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
          YearMonth: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [201902] })),
        }),
      ),
      Author: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
      ),
      Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
      Comment: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['my document'] })),
      Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
      File: Schema.optionalKey(Schema.instanceOf(File)),
      Title: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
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
            YearMonth: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [201902] })),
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P123'] })),
    }),
  ),
})

export const deleteSpacesSpaceIdFoldersIdDocumentClassHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
      id: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
      documentClass: Schema.String.annotate({ jsonSchemaExamples: ['birthCertificate'] }),
    }),
  ),
})

export const getSpacesSpaceIdLegalEntitiesIdBanksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(BankSchema)),
})

export const postSpacesSpaceIdLegalEntitiesIdBanksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T1987HGFA46'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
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
        Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['paris', 'comptabilité']] }),
      ),
      Level: Schema.optionalKey(
        Schema.Literals(['confidential', 'regular', 'public']).annotate({
          jsonSchemaExamples: ['confidential'],
        }),
      ),
      Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
    }),
  ),
})

export const getSpacesSpaceIdLegalEntitiesIdBanksAllHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(BankSchema)),
})

export const getSpacesSpaceIdLegalEntitiesIdContractsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ContractSchema)),
})

export const getSpacesSpaceIdLegalEntitiesIdContractualRelationshipsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ContractualRelationshipSchema)),
})

export const getSpacesSpaceIdLegalEntitiesIdContractualRelationshipsAllHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ContractualRelationshipSchema)),
})

export const getSpacesSpaceIdLegalEntitiesIdCustomersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(CustomerSchema)),
})

export const postSpacesSpaceIdLegalEntitiesIdCustomersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T1987HGFA46'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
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
        Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['paris', 'comptabilité']] }),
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
    }),
  ),
})

export const getSpacesSpaceIdLegalEntitiesIdCustomersAllHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(CustomerSchema)),
})

export const getSpacesSpaceIdLegalEntitiesIdInsurancesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(InsuranceSchema)),
})

export const postSpacesSpaceIdLegalEntitiesIdInsurancesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T1987HGFA46'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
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
        Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['paris', 'comptabilité']] }),
      ),
      Level: Schema.optionalKey(
        Schema.Literals(['confidential', 'regular', 'public']).annotate({
          jsonSchemaExamples: ['confidential'],
        }),
      ),
      PolicyNumber: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1358'] })),
      Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
    }),
  ),
})

export const getSpacesSpaceIdLegalEntitiesIdInsurancesAllHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(InsuranceSchema)),
})

export const getSpacesSpaceIdLegalEntitiesIdLoansHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(LoanSchema)),
})

export const postSpacesSpaceIdLegalEntitiesIdLoansHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T1987HGFA46'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      About: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
      ),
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
      Comment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
      ),
      Designation: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['emprunt entreprise'] }),
      ),
      DueAmount: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({ jsonSchemaExamples: [1000.6] }),
      ),
      End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
      Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
      Keywords: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['paris', 'comptabilité']] }),
      ),
      Level: Schema.optionalKey(
        Schema.Literals(['confidential', 'regular', 'public']).annotate({
          jsonSchemaExamples: ['confidential'],
        }),
      ),
      MonthsNumber: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [12] })),
      Rate: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({ jsonSchemaExamples: [2.5] }),
      ),
      Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
      TotalCost: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({ jsonSchemaExamples: [10200] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
    }),
  ),
})

export const getSpacesSpaceIdLegalEntitiesIdLoansAllHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(LoanSchema)),
})

export const getSpacesSpaceIdLegalEntitiesIdProvidersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ProviderSchema)),
})

export const postSpacesSpaceIdLegalEntitiesIdProvidersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFA46'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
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
        Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['paris', 'comptabilité']] }),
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
    }),
  ),
})

export const getSpacesSpaceIdLegalEntitiesIdProvidersAllHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ProviderSchema)),
})

export const getSpacesSpaceIdLegalEntitiesIdSocialRegimesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SocialRegimeSchema)),
})

export const postSpacesSpaceIdLegalEntitiesIdSocialRegimesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFA46'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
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
        Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['paris', 'comptabilité']] }),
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
    }),
  ),
})

export const getSpacesSpaceIdLegalEntitiesIdSocialRegimesAllHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SocialRegimeSchema)),
})

export const getSpacesSpaceIdLoansHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(LoanSchema)),
})

export const getSpacesSpaceIdLoansAllHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(LoanSchema)),
})

export const postSpacesSpaceIdPersonsIdCallForDocumentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P198NFNIAJFAA46'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(CallForDocumentSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T12FJOAHJ34'] })),
    }),
  ),
})

export const patchSpacesSpaceIdPersonsIdCallForDocumentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P198NFNIAJFAA46'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(ModifyCollectSchema),
})

export const getSpacesSpaceIdPersonsIdEmployeesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P15HBGUFA76'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(EmployeeSchema)),
})

export const postSpacesSpaceIdPersonsIdEmployeesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P198JFUAFA46'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      About: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
      ),
      Comment: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
      ),
      ContractType: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['01'] })),
      EmployeeNumber: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['13587FAZCD420F'] }),
      ),
      End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
      Function: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['commercial'] })),
      Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
      Keywords: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['paris', 'comptabilité']] }),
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
    }),
  ),
})

export const getSpacesSpaceIdPersonsIdEmployeesAllHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P15HBGUFA76'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(EmployeeSchema)),
})

export const getSpacesSpaceIdPersonsIdExchangeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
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
    })(),
  ),
})

export const getSpacesSpaceIdPersonsIdFollowUpsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(FollowUpSchema),
})

export const postSpacesSpaceIdPersonsIdGuestInSpaceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P198NFNIAJFAA46'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(GuestInSpaceSchema),
})

export const deleteSpacesSpaceIdPersonsIdGuestInSpaceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P198NFNIAJFAA46'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
})

export const patchSpacesSpaceIdPersonsIdGuestInSpaceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P198NFNIAJFAA46'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(ModifyInvitationSchema),
})

export const getSpacesSpaceIdPersonsIdInvitationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P198NFNIAJFAA46'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
})

export const postSpacesSpaceIdPersonsIdInvitationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P198NFNIAJFAA46'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      ClientManagement: Schema.optionalKey(Schema.Literals(['no', 'manager', 'adn'])),
      EmployeeAccess: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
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
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
    }),
  ),
})

export const deleteSpacesSpaceIdPersonsIdInvitationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P198NFNIAJFAA46'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
})

export const patchSpacesSpaceIdPersonsIdInvitationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P198NFNIAJFAA46'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      ClientManagement: Schema.optionalKey(Schema.Literals(['no', 'manager', 'adn'])),
      EmployeeAccess: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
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
    }),
  ),
})

export const postSpacesSpaceIdPersonsIdInvitationInvitationIdSendHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['P198NFNIAJFAA46'] }),
      invitationId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T1234'] })),
    }),
  ),
})

export const getSpacesSpaceIdPersonsMemberIdFoldersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
      memberId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
    })(),
  ),
})

export const patchSpacesSpaceIdPersonsMemberIdFoldersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
      spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
      memberId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      ...Schema.Struct({
        Right: Schema.optionalKey(
          Schema.Literals(['write', 'read', 'none']).annotate({ jsonSchemaExamples: ['write'] }),
        ),
      }).fields,
      ...Schema.Struct({
        About: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
        ),
        Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
        Keywords: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['paris', 'comptabilité']] }),
        ),
        Level: Schema.optionalKey(
          Schema.Literals(['confidential', 'regular', 'public']).annotate({
            jsonSchemaExamples: ['confidential'],
          }),
        ),
      }).fields,
    }),
  ),
})

export const getSpacesSpaceIdProvidersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ WithContractingPartner: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ProviderSchema)),
})

export const getSpacesSpaceIdProvidersAllHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ WithContractingPartner: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ProviderSchema)),
})

export const getSpacesSpaceIdSearchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['durand'] })),
      Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
      QueryContext: Schema.optionalKey(
        Schema.Struct({
          Class: Schema.optionalKey(
            Schema.Literals(['Folder', 'Document', 'Message']).annotate({
              jsonSchemaExamples: ['Folder'],
            }),
          ),
          Filters: Schema.optionalKey(
            Schema.Struct({
              DocumentClass: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['payslip'] }),
              ),
              ExcludedFolders: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.String)),
                ),
              ),
              IncludedFolders: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [['POJFA9492']] })),
                  ),
                ),
              ),
            }),
          ),
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
            Id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['P94901'] })),
            Label: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Document 1'] }),
            ),
            Location: Schema.optionalKey(
              Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['Document 1'] })),
            ),
            Score: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [15.5656] })),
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
})

export const getSpacesSpaceIdSocialRegimesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ WithContractingPartner: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SocialRegimeSchema)),
})

export const getSpacesSpaceIdSocialRegimesAllHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ WithContractingPartner: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SocialRegimeSchema)),
})

export const getSpacesSpaceIdSpacesInvoicingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160321,null'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SpacesInvoicingSchema)),
})
