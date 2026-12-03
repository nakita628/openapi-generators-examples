import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AccessSchema = Type.Object(
  {
    Id: Type.Optional(Type.String({ examples: ['T45IHFA'] })),
    Right: Type.Optional(
      Type.Union([Type.Literal('write'), Type.Literal('read'), Type.Literal('none')], {
        examples: ['write'],
      }),
    ),
  },
  { ref: 'Access' },
)

export type Access = Static<typeof AccessSchema>

export const DocumentSchema = Type.Object(
  {
    Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
    Class: Type.Optional(Type.Array(Type.String({ examples: [['Contract', 'Invoice']] }))),
    Code: Type.Optional(Type.String({ examples: ['COD'] })),
    Comment: Type.Optional(Type.String({ examples: ['my document'] })),
    Date: Type.Optional(Type.String({ examples: ['20161203'] })),
    Extension: Type.Optional(Type.String({ examples: ['pdf'] })),
    FolderDate: Type.Optional(Type.String({ examples: ['20161203020506'] })),
    Id: Type.Optional(Type.String({ examples: ['P45IHFA'] })),
    Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
  },
  { ref: 'Document' },
)

export type Document = Static<typeof DocumentSchema>

export const AccountingSchema = Type.Intersect(
  [
    DocumentSchema,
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
          YearMonth: Type.Optional(Type.String({ examples: [201802] })),
        }),
      ),
    }),
  ],
  { ref: 'Accounting' },
)

export type Accounting = Static<typeof AccountingSchema>

export const FolderSchema = Type.Object(
  {
    About: Type.Optional(Type.String({ examples: ['<b> Mon premier dossier </b>'] })),
    ArchivalDate: Type.Optional(Type.String({ examples: ['20160203'] })),
    Class: Type.Optional(Type.String({ examples: ['social'] })),
    Home: Type.Optional(Type.Boolean({ examples: ['yes'] })),
    Id: Type.Optional(Type.String({ examples: ['T45IHFA'] })),
    Keywords: Type.Optional(Type.Array(Type.String(), { examples: [['paris', 'comptabilité']] })),
    Level: Type.Optional(
      Type.Union([Type.Literal('confidential'), Type.Literal('regular'), Type.Literal('public')], {
        examples: ['confidential'],
      }),
    ),
    ModificationDate: Type.Optional(Type.String({ examples: ['20190325125042'] })),
    Name: Type.Optional(Type.String({ examples: ['Dupond'] })),
    Parent: Type.Optional(Type.String({ examples: ['TIOPHNA'] })),
  },
  { ref: 'Folder' },
)

export type Folder = Static<typeof FolderSchema>

export const AccountingYearSchema = Type.Intersect(
  [
    FolderSchema,
    Type.Object({
      Comment: Type.Optional(Type.String({ examples: ['ogm of the company'] })),
      End: Type.Optional(Type.String({ examples: ['20181231'] })),
      NetIncome: Type.Optional(Type.Number({ examples: [52634.36] })),
      NetPosition: Type.Optional(Type.Number({ examples: [14580.36] })),
      Start: Type.Optional(Type.String({ examples: ['20171231'] })),
      Tax: Type.Optional(Type.Number({ examples: [45698.36] })),
      TaxableIncome: Type.Optional(Type.Number({ examples: [869523.36] })),
      Turnover: Type.Optional(Type.Number({ examples: [1025.36] })),
    }),
  ],
  { ref: 'AccountingYear' },
)

export type AccountingYear = Static<typeof AccountingYearSchema>

export const ContractSchema = Type.Intersect(
  [
    FolderSchema,
    Type.Object({
      Comment: Type.Optional(Type.String({ examples: ['pieces company'] })),
      End: Type.Optional(Type.String({ examples: ['20190101'] })),
      Start: Type.Optional(Type.String({ examples: ['20180630'] })),
    }),
  ],
  { ref: 'Contract' },
)

export type Contract = Static<typeof ContractSchema>

export const BankSchema = Type.Intersect(
  [
    ContractSchema,
    Type.Object({
      ContractReference: Type.Optional(Type.String({ examples: ['13587449420F'] })),
      Designation: Type.Optional(Type.String({ examples: ['banque prêt entreprise'] })),
    }),
  ],
  { ref: 'Bank' },
)

export type Bank = Static<typeof BankSchema>

export const BankStatementSchema = Type.Intersect(
  [
    DocumentSchema,
    Type.Object({
      AccountedOn: Type.Optional(Type.String({ examples: [20201231] })),
      Balance: Type.Optional(Type.Number({ examples: [1352.63] })),
      Number: Type.Optional(Type.Number({ examples: ['10015848'] })),
      StatementDate: Type.Optional(Type.String({ examples: ['20160801'] })),
    }),
  ],
  { ref: 'BankStatement' },
)

export type BankStatement = Static<typeof BankStatementSchema>

export const BusinessGroupSchema = Type.Object(
  {
    Id: Type.Optional(Type.String({ examples: ['P45IHFA'] })),
    ModificationDate: Type.Optional(Type.String({ examples: ['20190325125042'] })),
    Name: Type.Optional(Type.String({ examples: ['Client Durand'] })),
  },
  { ref: 'BusinessGroup' },
)

export type BusinessGroup = Static<typeof BusinessGroupSchema>

export const CallForDocumentSchema = Type.Object(
  {
    Categories: Type.Optional(Type.Array(Type.String(), { examples: [['ID', 'Invoices']] })),
    ClientManagement: Type.Optional(
      Type.Union([Type.Literal('no'), Type.Literal('manager'), Type.Literal('adn')]),
    ),
    Comment: Type.Optional(Type.String({ examples: ['first invitation'] })),
    Contact: Type.Optional(Type.String({ examples: ['Dupond'] })),
    IsAdmin: Type.Optional(Type.Boolean({ examples: [true] })),
    Message: Type.Optional(
      Type.String({ examples: ["<p> Bienvenue dans l'espace de l'entreprise SOCIETE </p>"] }),
    ),
    Player: Type.Optional(
      Type.Union(
        [
          Type.Literal('guest'),
          Type.Literal('owner'),
          Type.Literal('manager'),
          Type.Literal('assistant'),
          Type.Literal('collaborator'),
        ],
        { examples: ['guest'] },
      ),
    ),
    PlayerEnd: Type.Optional(Type.String({ examples: ['20190601'] })),
    Signature: Type.Optional(Type.String({ examples: ['cordialement'] })),
    Subject: Type.Optional(Type.String({ examples: ['invitation sur le coffre'] })),
  },
  { ref: 'CallForDocument' },
)

export type CallForDocument = Static<typeof CallForDocumentSchema>

export const CollectiveDecisionSchema = Type.Intersect(
  [
    FolderSchema,
    Type.Object({
      Comment: Type.Optional(Type.String({ examples: ['ogm of the company'] })),
      Date: Type.Optional(Type.String({ examples: ['20180202'] })),
      DividendDistributions: Type.Optional(Type.Number({ examples: [1025.36] })),
      DividendDistributionsDate: Type.Optional(Type.String({ examples: ['20180203'] })),
      Event: Type.Optional(
        Type.Union(
          [
            Type.Literal('EGM'),
            Type.Literal('CGM'),
            Type.Literal('OGM'),
            Type.Literal('ConstituentAssembly'),
            Type.Literal('SolePartner'),
            Type.Literal('OtherEvent'),
            Type.Literal('Other'),
            Type.Literal('Office'),
            Type.Literal('ExecutiveCommittee'),
            Type.Literal('Consulting'),
            Type.Literal('Board'),
            Type.Literal('PartnersMeeting'),
          ],
          { examples: ['EGM'] },
        ),
      ),
    }),
  ],
  { ref: 'CollectiveDecision' },
)

export type CollectiveDecision = Static<typeof CollectiveDecisionSchema>

export const LegalEntitySchema = Type.Object(
  {
    ArchivalDate: Type.Optional(Type.String({ examples: ['20160203'] })),
    Comment: Type.Optional(Type.String({ examples: ['my brother'] })),
    Id: Type.Optional(Type.String({ examples: ['T45IHFA'] })),
    ModificationDate: Type.Optional(Type.String({ examples: ['20190325125042'] })),
    Name: Type.Optional(Type.String({ examples: ['Dupond'] })),
  },
  { ref: 'LegalEntity' },
)

export type LegalEntity = Static<typeof LegalEntitySchema>

export const CompanyEntitySchema = Type.Intersect(
  [
    LegalEntitySchema,
    Type.Object({
      ApeCode: Type.Optional(Type.String({ examples: ['420F'] })),
      LegalName: Type.Optional(Type.String({ examples: ['Mon entreprise Dupond'] })),
      LegalStatut: Type.Optional(Type.String({ examples: ['SAS'] })),
      RegistrationNumber: Type.Optional(Type.String({ examples: ['236542158'] })),
      Type: Type.Optional(Type.String({ examples: ['EPT'] })),
      VatNumber: Type.Optional(Type.String({ examples: ['46546847864'] })),
    }),
  ],
  { ref: 'CompanyEntity' },
)

export type CompanyEntity = Static<typeof CompanyEntitySchema>

export const ContractualRelationshipSchema = Type.Intersect(
  [
    ContractSchema,
    Type.Object({
      ContractReference: Type.Optional(Type.String({ examples: ['13587449420F'] })),
      Designation: Type.Optional(Type.String({ examples: ['autre contrat'] })),
    }),
  ],
  { ref: 'Contractual-Relationship' },
)

export type ContractualRelationship = Static<typeof ContractualRelationshipSchema>

export const ContractualDocumentSchema = Type.Intersect(
  [
    DocumentSchema,
    Type.Object({
      Amount: Type.Optional(Type.String({ examples: ['1001.36'] })),
      Designation: Type.Optional(Type.String({ examples: ['contrat client'] })),
      Reference: Type.Optional(Type.String({ examples: ['151465AFHIA'] })),
      StartDate: Type.Optional(Type.String({ examples: ['20181128'] })),
      Type: Type.Optional(
        Type.Union(
          [
            Type.Literal('contract'),
            Type.Literal('engagement-letter'),
            Type.Literal('amendment'),
            Type.Literal('purchase-order'),
            Type.Literal('delivery-order'),
            Type.Literal('quotation'),
            Type.Literal('other'),
          ],
          { examples: ['quotation'] },
        ),
      ),
    }),
  ],
  { ref: 'ContractualDocument' },
)

export type ContractualDocument = Static<typeof ContractualDocumentSchema>

export const CorporateTaxDeclarationSchema = Type.Intersect(
  [
    DocumentSchema,
    Type.Object({
      Amount: Type.Optional(Type.Number({ examples: [132.63] })),
      DeclarationDate: Type.Optional(Type.String({ examples: ['20160801'] })),
      Order: Type.Optional(
        Type.Union(
          [
            Type.Literal('1st advance'),
            Type.Literal('2nd advance'),
            Type.Literal('3rd advance'),
            Type.Literal('4th advance'),
            Type.Literal('regularization'),
          ],
          { examples: ['1st advance'] },
        ),
      ),
      Rate: Type.Optional(Type.Number({ examples: [10.63] })),
      TaxBase: Type.Optional(Type.Number({ examples: [123.36] })),
    }),
  ],
  { ref: 'CorporateTaxDeclaration' },
)

export type CorporateTaxDeclaration = Static<typeof CorporateTaxDeclarationSchema>

export const CustomerSchema = Type.Intersect(
  [
    ContractSchema,
    Type.Object({
      CustomerNumber: Type.Optional(Type.String({ examples: ['13587449420F'] })),
      Designation: Type.Optional(Type.String({ examples: ['client pièces détachées'] })),
    }),
  ],
  { ref: 'Customer' },
)

export type Customer = Static<typeof CustomerSchema>

export const EmployeeSchema = Type.Intersect(
  [
    ContractSchema,
    Type.Object({
      ContractType: Type.Optional(Type.String({ examples: ['01'] })),
      EmployeeNumber: Type.Optional(Type.String({ examples: ['13587FAZCD420F'] })),
      Function: Type.Optional(Type.String({ examples: ['commercial'] })),
      PostalMail: Type.Optional(Type.Boolean({ examples: [true] })),
      SSNumber: Type.Optional(Type.String({ examples: ['1542012365985215'] })),
    }),
  ],
  { ref: 'Employee' },
)

export type Employee = Static<typeof EmployeeSchema>

export const EmployerSchema = Type.Intersect(
  [
    ContractSchema,
    Type.Object({
      EmployeeNumber: Type.Optional(Type.String({ examples: ['13587FAZCD420F'] })),
      Function: Type.Optional(Type.String({ examples: ['commercial'] })),
      SSNumber: Type.Optional(Type.String({ examples: ['1542012365985215'] })),
    }),
  ],
  { ref: 'Employer' },
)

export type Employer = Static<typeof EmployerSchema>

export const ExchangeSchema = FolderSchema

export type Exchange = Static<typeof ExchangeSchema>

export const ExpenseProofSchema = Type.Intersect(
  [
    DocumentSchema,
    Type.Object({
      Account: Type.Optional(
        Type.Union(
          [
            Type.Literal('CAB'),
            Type.Literal('IKM'),
            Type.Literal('PRK'),
            Type.Literal('TXI'),
            Type.Literal('VOY'),
            Type.Literal('PTT'),
            Type.Literal('FHR'),
            Type.Literal('DIV'),
            Type.Literal('RES'),
          ],
          { examples: ['CAB'] },
        ),
      ),
      ArchivalDate: Type.Optional(Type.String({ examples: [20211231] })),
      ExpenseDate: Type.Optional(Type.String({ examples: ['20200202'] })),
      InclVAT: Type.Optional(Type.Number({ examples: [1000] })),
      Provider: Type.Optional(Type.String({ examples: ['G7'] })),
      Reason: Type.Optional(Type.String({ examples: ['taxi'] })),
      Status: Type.Optional(
        Type.Union([Type.Literal('R'), Type.Literal('V'), Type.Literal('W')], { examples: ['R'] }),
      ),
      VAT: Type.Optional(Type.Number({ examples: [19.5] })),
    }),
  ],
  { ref: 'ExpenseProof' },
)

export type ExpenseProof = Static<typeof ExpenseProofSchema>

export const ExpenseReportSchema = Type.Intersect(
  [
    DocumentSchema,
    Type.Object({
      BeforeVAT: Type.Optional(Type.Number({ examples: [1000] })),
      ExpenseDate: Type.Optional(Type.String({ examples: ['20200202'] })),
      InclVAT: Type.Optional(Type.Number({ examples: [1200] })),
      ProcessingDate: Type.Optional(Type.String({ examples: ['20200203'] })),
      VAT: Type.Optional(Type.Number({ examples: [19.5] })),
    }),
  ],
  { ref: 'ExpenseReport' },
)

export type ExpenseReport = Static<typeof ExpenseReportSchema>

export const FollowUpSchema = Type.Intersect(
  [
    FolderSchema,
    Type.Object({
      ClientManagement: Type.Optional(
        Type.Union([Type.Literal('manager'), Type.Literal('adn'), Type.Literal('null')]),
      ),
      Invitation: Type.Optional(
        Type.Object({
          Comment: Type.Optional(Type.String({ examples: ['salarié invité'] })),
          PlayerEnd: Type.Optional(Type.String({ examples: ['20190203'] })),
          Status: Type.Optional(
            Type.Union(
              [
                Type.Null(),
                Type.Literal('on'),
                Type.Literal('refused'),
                Type.Literal('accepted'),
                Type.Literal('finished'),
                Type.Literal('expired'),
                Type.Literal('waiting for validation'),
              ],
              { examples: ['accepted'] },
            ),
          ),
        }),
      ),
      Player: Type.Optional(
        Type.Union(
          [
            Type.Literal('guest'),
            Type.Literal('manager'),
            Type.Literal('collaborator'),
            Type.Literal('owner'),
            Type.Literal('assistant'),
          ],
          { examples: ['manager'] },
        ),
      ),
    }),
  ],
  { ref: 'FollowUp' },
)

export type FollowUp = Static<typeof FollowUpSchema>

export const GroupSchema = Type.Object(
  {
    EndDate: Type.Optional(Type.String({ examples: ['20160203'] })),
    Id: Type.Optional(Type.String({ examples: ['T45IHFA'] })),
    Name: Type.Optional(Type.String({ examples: ['RH'] })),
  },
  { ref: 'Group' },
)

export type Group = Static<typeof GroupSchema>

export const GuestInSpaceSchema = Type.Object(
  {
    ClientManagement: Type.Optional(
      Type.Union([Type.Literal('no'), Type.Literal('manager'), Type.Literal('adn')]),
    ),
    Comment: Type.Optional(Type.String({ examples: ['first invitation'] })),
    Contact: Type.Optional(Type.String({ examples: ['Dupond'] })),
    Folders: Type.Optional(
      Type.Array(
        Type.Object({
          Id: Type.Optional(Type.String({ examples: ['PK8481482'] })),
          Right: Type.Optional(
            Type.Union([Type.Literal('read'), Type.Literal('write')], { examples: ['read'] }),
          ),
        }),
      ),
    ),
    GroupIds: Type.Optional(Type.Array(Type.String({ examples: [['PJFIA84', 'PHAJHFJHA']] }))),
    IsAdmin: Type.Optional(Type.Boolean({ examples: [true] })),
    MemberId: Type.Optional(Type.String({ examples: ['PAIHIHFA79TFA'] })),
    Message: Type.Optional(
      Type.String({ examples: ["<p> Bienvenue dans l'espace de l'entreprise SOCIETE </p>"] }),
    ),
    Player: Type.Optional(
      Type.Union(
        [
          Type.Literal('guest'),
          Type.Literal('owner'),
          Type.Literal('manager'),
          Type.Literal('assistant'),
          Type.Literal('collaborator'),
        ],
        { examples: ['guest'] },
      ),
    ),
    PlayerEnd: Type.Optional(Type.String({ examples: ['20190601'] })),
    Signature: Type.Optional(Type.String({ examples: ['cordialement'] })),
    Subject: Type.Optional(Type.String({ examples: ['invitation sur le coffre'] })),
  },
  { ref: 'GuestInSpace' },
)

export type GuestInSpace = Static<typeof GuestInSpaceSchema>

export const InsuranceSchema = Type.Intersect(
  [
    ContractSchema,
    Type.Object({
      CustomerNumber: Type.Optional(Type.String({ examples: ['13587449420F'] })),
      Designation: Type.Optional(Type.String({ examples: ['assurance civile'] })),
      PolicyNumber: Type.Optional(Type.String({ examples: ['13587449420F'] })),
    }),
  ],
  { ref: 'Insurance' },
)

export type Insurance = Static<typeof InsuranceSchema>

export const InvitationSchema = Type.Object(
  {
    ClientManagement: Type.Optional(
      Type.Union([Type.Literal('no'), Type.Literal('manager'), Type.Literal('adn')]),
    ),
    CodeMethod: Type.Optional(
      Type.Union([
        Type.Object({
          Code: Type.Optional(Type.String({ examples: ['1234'] })),
          Type: Type.Optional(Type.Literal('manual')),
        }),
        Type.Object({
          Month: Type.Optional(Type.String()),
          Type: Type.Optional(Type.Literal('payslip')),
        }),
        Type.Object({ Type: Type.Optional(Type.Literal('SMS')) }),
      ]),
    ),
    EmployeeAccess: Type.Optional(Type.Boolean({ examples: [true] })),
    Folders: Type.Optional(
      Type.Array(
        Type.Object({
          Id: Type.Optional(Type.String({ examples: ['PK8481482'] })),
          Name: Type.Optional(Type.String({ examples: ['Social'] })),
          Right: Type.Optional(
            Type.Union([Type.Literal('read'), Type.Literal('write')], { examples: ['read'] }),
          ),
        }),
      ),
    ),
    GroupIds: Type.Optional(Type.Array(Type.String({ examples: [['PJFIA84', 'PHAJHFJHA']] }))),
    Groups: Type.Optional(
      Type.Array(
        Type.Object({
          EndDate: Type.Optional(Type.String({ examples: ['20230202'] })),
          Id: Type.Optional(Type.String({ examples: ['PK8481482'] })),
          Name: Type.Optional(Type.String({ examples: ['Mon Groupe'] })),
        }),
      ),
    ),
    IsAdmin: Type.Optional(Type.Boolean({ examples: [true] })),
    LinkMethod: Type.Optional(
      Type.Object({
        Type: Type.Optional(
          Type.Union([Type.Literal('Postal'), Type.Literal('Email')], { examples: ['Postal'] }),
        ),
      }),
    ),
    Player: Type.Optional(
      Type.Union(
        [
          Type.Literal('guest'),
          Type.Literal('owner'),
          Type.Literal('manager'),
          Type.Literal('assistant'),
          Type.Literal('collaborator'),
        ],
        { examples: ['guest'] },
      ),
    ),
    PlayerEnd: Type.Optional(Type.String({ examples: ['20190601'] })),
    Status: Type.Optional(
      Type.Union(
        [
          Type.Literal('sent'),
          Type.Literal('accepted'),
          Type.Literal('refused'),
          Type.Literal('expired'),
          Type.Literal('finished'),
          Type.Literal('waiting for validation'),
          Type.Literal('waiting for password and userid'),
          Type.Literal('waiting for login'),
          Type.Literal('not sent'),
          Type.Literal('waiting for invitation'),
        ],
        { examples: ['accepted'] },
      ),
    ),
  },
  { ref: 'Invitation' },
)

export type Invitation = Static<typeof InvitationSchema>

export const InvitationPersonSchema = Type.Object(
  { PersonId: Type.Optional(Type.String({ examples: ['PAIHIHFA79TFA'] })) },
  { ref: 'InvitationPerson' },
)

export type InvitationPerson = Static<typeof InvitationPersonSchema>

export const InvoiceSchema = Type.Intersect(
  [
    DocumentSchema,
    Type.Object({
      AccountedOn: Type.Optional(Type.String({ examples: [20201231] })),
      BeforeVAT: Type.Optional(Type.Number({ examples: [1000] })),
      DueDate: Type.Optional(Type.String({ examples: [20190130] })),
      InclVAT: Type.Optional(Type.Number({ examples: [1200] })),
      InvoiceDate: Type.Optional(Type.String({ examples: ['20200202'] })),
      Number: Type.Optional(Type.String({ examples: ['036459879874'] })),
      PaymentDate: Type.Optional(Type.String({ examples: [20190131] })),
      Type: Type.Optional(
        Type.Union(
          [
            Type.Literal('commercial-invoice'),
            Type.Literal('credit-note'),
            Type.Literal('amending-invoice'),
            Type.Literal('self-billing'),
            Type.Literal('credit-self-billing'),
            Type.Literal('down-payment-invoice'),
            Type.Literal('informations-invoice'),
          ],
          { examples: ['commercial-invoice'] },
        ),
      ),
      VAT: Type.Optional(Type.Number({ examples: [19.5] })),
    }),
  ],
  { ref: 'Invoice' },
)

export type Invoice = Static<typeof InvoiceSchema>

export const LegalSchema = Type.Object(
  {
    IdentificationNumber: Type.Optional(Type.String({ examples: ['548'] })),
    RegistrationDate: Type.Optional(Type.String({ examples: ['20190325'] })),
    RegistrationNumber: Type.Optional(Type.String({ examples: ['123456'] })),
    VATNumber: Type.Optional(Type.String({ examples: ['123'] })),
  },
  { ref: 'Legal' },
)

export type Legal = Static<typeof LegalSchema>

export const LoanSchema = Type.Intersect(
  [
    ContractSchema,
    Type.Object({
      Amount: Type.Optional(Type.Number({ examples: [1000] })),
      Category: Type.Optional(
        Type.Union(
          [
            Type.Literal('debt spreading'),
            Type.Literal('bank loan'),
            Type.Literal('current account'),
            Type.Literal('overdraft agreement'),
            Type.Literal('leasing'),
            Type.Literal('obligation'),
          ],
          { examples: ['debt spreading'] },
        ),
      ),
      Designation: Type.Optional(Type.String({ examples: ['emprunt entreprise'] })),
      DueAmount: Type.Optional(Type.Number({ examples: [1000.6] })),
      MonthsNumber: Type.Optional(Type.Number({ examples: [12] })),
      Rate: Type.Optional(Type.Number({ examples: [2.5] })),
      TotalCost: Type.Optional(Type.Number({ examples: [10200] })),
    }),
  ],
  { ref: 'Loan' },
)

export type Loan = Static<typeof LoanSchema>

export const MessageSchema = Type.Object(
  {
    Author: Type.Optional(Type.String({ examples: ['PKPOFJA7655TFA'] })),
    Id: Type.Optional(Type.String({ examples: ['T45IHFA'] })),
    Level: Type.Optional(
      Type.Union([Type.Literal('confidential'), Type.Literal('regular')], {
        examples: ['confidential'],
      }),
    ),
    MessageDate: Type.Optional(Type.String({ examples: ['20160203'] })),
    ModificationAuthor: Type.Optional(Type.String({ examples: ['P8Y80FAVUV24'] })),
    ModificationDate: Type.Optional(Type.String({ examples: ['20190325125042'] })),
    Text: Type.Optional(Type.String({ examples: ['<p> hello world </p>'] })),
  },
  { ref: 'Message' },
)

export type Message = Static<typeof MessageSchema>

export const ModifyCollectSchema = Type.Object(
  {
    Categories: Type.Optional(Type.Array(Type.String({ examples: [['ID', 'Invoices']] }))),
    ClientManagement: Type.Optional(
      Type.Union([Type.Literal('no'), Type.Literal('manager'), Type.Literal('adn')]),
    ),
    IsAdmin: Type.Optional(Type.Boolean({ examples: [true] })),
    Player: Type.Optional(
      Type.Union(
        [
          Type.Literal('guest'),
          Type.Literal('owner'),
          Type.Literal('manager'),
          Type.Literal('assistant'),
          Type.Literal('collaborator'),
        ],
        { examples: ['guest'] },
      ),
    ),
    PlayerEnd: Type.Optional(Type.String({ examples: ['20190601'] })),
  },
  { ref: 'ModifyCollect' },
)

export type ModifyCollect = Static<typeof ModifyCollectSchema>

export const ModifyInvitationSchema = Type.Object(
  {
    ClientManagement: Type.Optional(
      Type.Union([Type.Literal('no'), Type.Literal('manager'), Type.Literal('adn')]),
    ),
    Folders: Type.Optional(
      Type.Array(
        Type.Object({
          Id: Type.Optional(Type.String({ examples: ['PK8481482'] })),
          Right: Type.Optional(
            Type.Union([Type.Literal('read'), Type.Literal('write')], { examples: ['read'] }),
          ),
        }),
      ),
    ),
    GroupIds: Type.Optional(Type.Array(Type.String({ examples: [['PJFIA84', 'PHAJHFJHA']] }))),
    IsAdmin: Type.Optional(Type.Boolean({ examples: [true] })),
    Player: Type.Optional(
      Type.Union(
        [
          Type.Literal('guest'),
          Type.Literal('owner'),
          Type.Literal('manager'),
          Type.Literal('assistant'),
          Type.Literal('collaborator'),
        ],
        { examples: ['guest'] },
      ),
    ),
    PlayerEnd: Type.Optional(Type.String({ examples: ['20190601'] })),
  },
  { ref: 'ModifyInvitation' },
)

export type ModifyInvitation = Static<typeof ModifyInvitationSchema>

export const OtherTaxSchema = Type.Intersect(
  [
    DocumentSchema,
    Type.Object({
      Amount: Type.Optional(Type.Number({ examples: [132.63] })),
      DeclarationDate: Type.Optional(Type.String({ examples: ['20160801'] })),
      Reference: Type.Optional(Type.String({ examples: ['décla CFE'] })),
    }),
  ],
  { ref: 'OtherTax' },
)

export type OtherTax = Static<typeof OtherTaxSchema>

export const PasswordSchema = Type.Object(
  {
    Comment: Type.Optional(Type.String({ examples: ['mon compte google'] })),
    Designation: Type.Optional(Type.String({ examples: ['compte google'] })),
    Ident: Type.Optional(Type.String({ examples: ['test'] })),
    Link: Type.Optional(Type.String({ examples: ['https://www.google.fr'] })),
    Password: Type.Optional(Type.String({ examples: ['azerty'] })),
  },
  { ref: 'Password' },
)

export type Password = Static<typeof PasswordSchema>

export const PaySlipSchema = Type.Intersect(
  [
    DocumentSchema,
    Type.Object({
      Begin: Type.Optional(Type.String({ examples: ['20160801'] })),
      EmployeeContributions: Type.Optional(Type.Number({ examples: [2000.5] })),
      EmployerContributions: Type.Optional(Type.Number({ examples: [400.5] })),
      End: Type.Optional(Type.String({ examples: ['20160831'] })),
      FixedGrossAmount: Type.Optional(Type.Number({ examples: [1352.63] })),
      NetAmount: Type.Optional(Type.Number({ examples: [1005.63] })),
      TotalGrossAmount: Type.Optional(Type.Number({ examples: [1548.63] })),
      Vacation: Type.Optional(Type.Number({ examples: [20.5] })),
      VariableGrossAmount: Type.Optional(Type.Number({ examples: [132.63] })),
    }),
  ],
  { ref: 'PaySlip' },
)

export type PaySlip = Static<typeof PaySlipSchema>

export const PayrollSchema = Type.Intersect(
  [
    DocumentSchema,
    Type.Object({
      Begin: Type.Optional(Type.String({ examples: ['20160801'] })),
      EmployeeContributions: Type.Optional(Type.Number({ examples: [1352.63] })),
      EmployerContributions: Type.Optional(Type.Number({ examples: [132.63] })),
      End: Type.Optional(Type.String({ examples: ['20160831'] })),
      NetAmount: Type.Optional(Type.Number({ examples: [1005.63] })),
      TotalGrossAmount: Type.Optional(Type.Number({ examples: [1548.63] })),
    }),
  ],
  { ref: 'Payroll' },
)

export type Payroll = Static<typeof PayrollSchema>

export const PersonSchema = Type.Intersect(
  [
    LegalEntitySchema,
    Type.Object({
      Address: Type.Optional(
        Type.Object({
          City: Type.Optional(Type.String({ examples: ['Paris'] })),
          Complement: Type.Optional(Type.String({ examples: ['batiment A'] })),
          Country: Type.Optional(Type.String({ examples: ['France'] })),
          Street: Type.Optional(Type.String({ examples: ['2, rue du chateau'] })),
          ZipCode: Type.Optional(Type.String({ examples: ['75001'] })),
        }),
      ),
      Birth: Type.Optional(
        Type.Object({
          Date: Type.Optional(Type.Integer({ examples: [19671231] })),
          Place: Type.Optional(Type.String({ examples: ['Lille'] })),
        }),
      ),
      Email: Type.Optional(Type.String({ examples: ['bertrand@monmail.com'] })),
      FirstName: Type.Optional(Type.String({ examples: ['Bertrand'] })),
      Function: Type.Optional(Type.Array(Type.String(), { examples: [['employee', 'provider']] })),
      MemberId: Type.Optional(Type.String({ examples: ['P1A6FD090A'] })),
      Mobile: Type.Optional(Type.String({ examples: ['+33606060606'] })),
      Sex: Type.Optional(
        Type.Union([Type.Literal('male'), Type.Literal('female')], { examples: ['male'] }),
      ),
      Validated: Type.Optional(
        Type.Union([Type.Literal('true'), Type.Literal('false')], { examples: ['true'] }),
      ),
    }),
  ],
  { ref: 'Person' },
)

export type Person = Static<typeof PersonSchema>

export const PortfolioSchema = Type.Intersect(
  [
    FolderSchema,
    Type.Object({ Designation: Type.Optional(Type.String({ examples: ['My Portfolio'] })) }),
  ],
  { ref: 'Portfolio' },
)

export type Portfolio = Static<typeof PortfolioSchema>

export const ProfessionalPropertiesSchema = Type.Intersect(
  [
    FolderSchema,
    Type.Object({
      Comment: Type.Optional(Type.String({ examples: ['Peugeot Lyon'] })),
      DateIn: Type.Optional(Type.String({ examples: ['20201802'] })),
      DateOut: Type.Optional(Type.String({ examples: ['20201802'] })),
      Designation: Type.Optional(Type.String({ examples: ['peugeot siège'] })),
      Value: Type.Optional(Type.Number({ examples: [1500.23] })),
    }),
  ],
  { ref: 'ProfessionalProperties' },
)

export type ProfessionalProperties = Static<typeof ProfessionalPropertiesSchema>

export const ProfessionalVehicleSchema = Type.Intersect(
  [
    ProfessionalPropertiesSchema,
    Type.Object({
      Brand: Type.Optional(Type.String({ examples: ['Renault'] })),
      CompanyTax: Type.Optional(Type.Boolean({ examples: [true] })),
      Model: Type.Optional(Type.String({ examples: ['Clio'] })),
      RegistrationDate: Type.Optional(Type.String({ examples: ['20181231'] })),
      RegistrationNumber: Type.Optional(Type.String({ examples: ['AA001AA'] })),
      Type: Type.Optional(Type.String({ examples: ['car'] })),
    }),
  ],
  { ref: 'ProfessionalVehicle' },
)

export type ProfessionalVehicle = Static<typeof ProfessionalVehicleSchema>

export const ProviderSchema = Type.Intersect(
  [
    ContractSchema,
    Type.Object({
      About: Type.Optional(Type.String({ examples: ['<b> Mon premier fournisseur </b>'] })),
      Designation: Type.Optional(Type.String({ examples: ['fournisseur pièces détachées'] })),
      ProviderNumber: Type.Optional(Type.String({ examples: ['13587449420F'] })),
    }),
  ],
  { ref: 'Provider' },
)

export type Provider = Static<typeof ProviderSchema>

export const SectionSchema = Type.Object(
  {
    Keywords: Type.Optional(Type.Array(Type.String({ examples: [['paris', 'comptabilité']] }))),
    Name: Type.Optional(Type.String({ examples: ['Journal'] })),
    State: Type.Optional(
      Type.Union([Type.Literal('folded'), Type.Literal('unfolded'), Type.Literal('hidden')], {
        examples: ['folded'],
      }),
    ),
    Type: Type.Optional(
      Type.Union(
        [
          Type.Literal('about'),
          Type.Literal('notes'),
          Type.Literal('documents'),
          Type.Literal('tasks'),
          Type.Literal('codes'),
          Type.Literal('subfolders'),
          Type.Literal('contacts'),
          Type.Literal('any other specific type'),
        ],
        { examples: ['notes'] },
      ),
    ),
  },
  { ref: 'Section' },
)

export type Section = Static<typeof SectionSchema>

export const SessionSchema = Type.Object(
  {
    MemberId: Type.Optional(Type.String({ examples: ['PIFIAJHNFA972BUBF'] })),
    Scope: Type.Optional(Type.String({ examples: ['collaborator'] })),
  },
  { ref: 'Session' },
)

export type Session = Static<typeof SessionSchema>

export const SocialContractSchema = Type.Intersect(
  [
    DocumentSchema,
    Type.Object({
      ContractDate: Type.Optional(Type.String({ examples: ['20190202'] })),
      ContractDuration: Type.Optional(Type.String({ examples: ['6 mois'] })),
      ContractualChange: Type.Optional(Type.String({ examples: ['augmentation'] })),
      Position: Type.Optional(Type.String({ examples: ['cadre'] })),
      WageDevelopments: Type.Optional(Type.Number({ examples: [1548.63] })),
    }),
  ],
  { ref: 'SocialContract' },
)

export type SocialContract = Static<typeof SocialContractSchema>

export const SocialDeclarationSchema = Type.Intersect(
  [
    DocumentSchema,
    Type.Object({
      Amount: Type.Optional(Type.Number({ examples: [132.63] })),
      DeclarationDate: Type.Optional(Type.String({ examples: ['20160801'] })),
    }),
  ],
  { ref: 'SocialDeclaration' },
)

export type SocialDeclaration = Static<typeof SocialDeclarationSchema>

export const SocialRegimeSchema = Type.Intersect(
  [
    ContractSchema,
    Type.Object({
      About: Type.Optional(Type.String({ examples: ['<b> Mon premier fournisseur </b>'] })),
      Designation: Type.Optional(Type.String({ examples: ['fournisseur pièces détachées'] })),
      Periodicity: Type.Optional(
        Type.Union(
          [
            Type.Literal('monthly'),
            Type.Literal('quarterly'),
            Type.Literal('half-yearly'),
            Type.Literal('annual'),
            Type.Literal('null'),
          ],
          { examples: ['monthly'] },
        ),
      ),
      Type: Type.Optional(
        Type.Union([Type.Literal('mandatory'), Type.Literal('optional'), Type.Literal('null')], {
          examples: ['mandatory'],
        }),
      ),
    }),
  ],
  { ref: 'SocialRegime' },
)

export type SocialRegime = Static<typeof SocialRegimeSchema>

export const SpaceSchema = Type.Object(
  {
    Id: Type.Optional(Type.String({ examples: ['P12345'] })),
    Logo: Type.Optional(
      Type.Object({
        Content64Encoded: Type.Optional(Type.String({ examples: ['PHNUOAFAFOPFAF'] })),
        Extension: Type.Optional(Type.String({ examples: ['png'] })),
      }),
    ),
    ModificationDate: Type.Optional(Type.String({ examples: ['20190325125042'] })),
    Name: Type.Optional(Type.String({ examples: ['Mon Entreprise'] })),
    Type: Type.Optional(
      Type.Union(
        [
          Type.Literal('private'),
          Type.Literal('enterprise'),
          Type.Literal('company'),
          Type.Literal('association'),
        ],
        { examples: ['company'] },
      ),
    ),
  },
  { ref: 'Space' },
)

export type Space = Static<typeof SpaceSchema>

export const SpacesInvoicingSchema = Type.Intersect(
  [
    DocumentSchema,
    Type.Object({ InvoiceNumber: Type.Optional(Type.String({ examples: ['A123'] })) }),
  ],
  { ref: 'SpacesInvoicing' },
)

export type SpacesInvoicing = Static<typeof SpacesInvoicingSchema>

export const TaxContractSchema = Type.Intersect(
  [
    FolderSchema,
    Type.Object({
      Comment: Type.Optional(Type.String({ examples: ['ogm of the company'] })),
      Designation: Type.Optional(Type.String({ examples: ['année 2019'] })),
      End: Type.Optional(Type.String({ examples: ['20181231'] })),
      Start: Type.Optional(Type.String({ examples: ['20171231'] })),
    }),
  ],
  { ref: 'TaxContract' },
)

export type TaxContract = Static<typeof TaxContractSchema>

export const TriggerSchema = Type.Object(
  {
    Date: Type.Optional(Type.String()),
    Event: Type.Optional(
      Type.Union([Type.Literal('person'), Type.Literal('collect'), Type.Literal('document')]),
    ),
  },
  { ref: 'Trigger' },
)

export type Trigger = Static<typeof TriggerSchema>

export const VATDeclarationSchema = Type.Intersect(
  [
    DocumentSchema,
    Type.Object({
      Begin: Type.Optional(Type.String({ examples: ['20160801'] })),
      CollectedVAT: Type.Optional(Type.Number({ examples: [1548.63] })),
      CreditVAT: Type.Optional(Type.Number({ examples: [400.5] })),
      DeductibleVAT: Type.Optional(Type.Number({ examples: [20.5] })),
      End: Type.Optional(Type.String({ examples: ['20160831'] })),
      ExemptTurnover: Type.Optional(Type.Number({ examples: [132.63] })),
      Number: Type.Optional(Type.String({ examples: ['153126'] })),
      PayableVAT: Type.Optional(Type.Number({ examples: [2000.5] })),
      TaxableTurnover: Type.Optional(Type.Number({ examples: [1352.63] })),
    }),
  ],
  { ref: 'VATDeclaration' },
)

export type VATDeclaration = Static<typeof VATDeclarationSchema>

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
        toStandardSchemaV1(
          Type.Object({
            About: Type.Optional(Type.String({ examples: ['<b> Mon premier dossier </b>'] })),
            Comment: Type.Optional(Type.String({ examples: ['ogm of the company'] })),
            End: Type.Optional(Type.String({ examples: ['20181231'] })),
            Home: Type.Optional(Type.Boolean({ examples: ['yes'] })),
            Keywords: Type.Optional(
              Type.Array(Type.String(), { examples: [['paris', 'comptabilité']] }),
            ),
            Level: Type.Optional(
              Type.Union(
                [Type.Literal('confidential'), Type.Literal('regular'), Type.Literal('public')],
                { examples: ['confidential'] },
              ),
            ),
            NetIncome: Type.Optional(Type.Number({ examples: [52634.36] })),
            NetPosition: Type.Optional(Type.Number({ examples: [14580.36] })),
            Start: Type.Optional(Type.String({ examples: ['20180101'] })),
            Tax: Type.Optional(Type.Number({ examples: [45698.36] })),
            TaxableIncome: Type.Optional(Type.Number({ examples: [869523.36] })),
            Turnover: Type.Optional(Type.Number({ examples: [1025.36] })),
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
        toStandardSchemaV1(
          Type.Object({
            Logo: Type.Optional(
              Type.Object({
                Content64Encoded: Type.Optional(Type.String({ examples: ['NIFHAZFA07GA='] })),
                Name: Type.Optional(Type.String({ examples: ['toto.png'] })),
              }),
            ),
            Name: Type.Optional(Type.String({ examples: ['Mon Entreprise'] })),
            TemplateSpaceId: Type.Optional(Type.String({ examples: ['PKOJOFOFKAOKF'] })),
            Type: Type.Optional(
              Type.Union(
                [Type.Literal('enterprise'), Type.Literal('company'), Type.Literal('association')],
                { examples: ['company'] },
              ),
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
        toStandardSchemaV1(
          Type.Object({
            About: Type.Optional(Type.String({ examples: ['<b> Mon premier dossier </b>'] })),
            Comment: Type.Optional(Type.String({ examples: ['pieces company'] })),
            ContractReference: Type.Optional(Type.String({ examples: ['13587449420F'] })),
            Designation: Type.Optional(Type.String({ examples: ['client pièces détachées'] })),
            End: Type.Optional(Type.String({ examples: ['20190101'] })),
            Home: Type.Optional(Type.Boolean({ examples: ['yes'] })),
            Keywords: Type.Optional(
              Type.Array(Type.String(), { examples: [['paris', 'comptabilité']] }),
            ),
            Level: Type.Optional(
              Type.Union(
                [Type.Literal('confidential'), Type.Literal('regular'), Type.Literal('public')],
                { examples: ['confidential'] },
              ),
            ),
            Start: Type.Optional(Type.String({ examples: ['20180630'] })),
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
        toStandardSchemaV1(
          Type.Union([
            Type.Object({
              Balance: Type.Optional(Type.Number({ examples: [1352.63] })),
              DocumentId: Type.Optional(Type.String({ examples: ['PBUFBAUBF1531'] })),
              Number: Type.Optional(Type.Number({ examples: ['10015848'] })),
              StatementDate: Type.Optional(Type.String({ examples: ['20160801'] })),
            }),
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
              Balance: Type.Optional(Type.Number({ examples: [1352.63] })),
              Code: Type.Optional(Type.String({ examples: ['COD'] })),
              Comment: Type.Optional(Type.String({ examples: ['my document'] })),
              Date: Type.Optional(Type.String({ examples: ['20161203'] })),
              File: Type.Optional(
                Type.Object({
                  Content64Encoded: Type.Optional(
                    Type.String({ examples: ['gjgjJ9FJA829H9HA18B'] }),
                  ),
                  Name: Type.Optional(Type.String({ examples: ['MonDocument.pdf'] })),
                }),
              ),
              Number: Type.Optional(Type.Number({ examples: ['10015848'] })),
              StatementDate: Type.Optional(Type.String({ examples: ['20160801'] })),
              Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
            }),
          ]),
        ),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        toStandardSchemaV1(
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
            Balance: Type.Optional(Type.Number({ examples: [1352.63] })),
            Code: Type.Optional(Type.String({ examples: ['COD'] })),
            Comment: Type.Optional(Type.String({ examples: ['my document'] })),
            Date: Type.Optional(Type.String({ examples: ['20161203'] })),
            File: Type.Optional(Type.String()),
            Number: Type.Optional(Type.Number({ examples: ['10015848'] })),
            StatementDate: Type.Optional(Type.String({ examples: ['20160801'] })),
            Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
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
        toStandardSchemaV1(
          Type.Object({ Name: Type.Optional(Type.String({ examples: ['Client Durand'] })) }),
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
        toStandardSchemaV1(
          Type.Object({
            About: Type.Optional(Type.String({ examples: ['<b> Mon premier dossier </b>'] })),
            Comment: Type.Optional(Type.String({ examples: ['ogm of the company'] })),
            Date: Type.Optional(Type.String({ examples: ['20180202'] })),
            DividendDistributions: Type.Optional(Type.Number({ examples: [1025.36] })),
            DividendDistributionsDate: Type.Optional(Type.String({ examples: ['20180203'] })),
            Event: Type.Optional(
              Type.Union(
                [
                  Type.Literal('EGM'),
                  Type.Literal('CGM'),
                  Type.Literal('OGM'),
                  Type.Literal('ConstituentAssembly'),
                  Type.Literal('SolePartner'),
                  Type.Literal('OtherEvent'),
                  Type.Literal('Other'),
                  Type.Literal('Office'),
                  Type.Literal('ExecutiveCommittee'),
                  Type.Literal('Consulting'),
                  Type.Literal('Board'),
                  Type.Literal('PartnersMeeting'),
                ],
                {
                  description:
                    "for space type 'company' enums allowed are  'EGM','CGM','OGM','ConstituentAssembly','SolePartner','OtherEvent','Office','ExecutiveCommittee','Consulting','Board','PartnersMeeting' and for space type 'association' enums allowed are 'EGM','CGM','OGM','Other','Office','ExecutiveCommittee'",
                  examples: ['EGM'],
                },
              ),
            ),
            Home: Type.Optional(Type.Boolean({ examples: ['yes'] })),
            Keywords: Type.Optional(
              Type.Array(Type.String(), { examples: [['paris', 'comptabilité']] }),
            ),
            Level: Type.Optional(
              Type.Union(
                [Type.Literal('confidential'), Type.Literal('regular'), Type.Literal('public')],
                { examples: ['confidential'] },
              ),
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
        toStandardSchemaV1(
          Type.Object({
            About: Type.Optional(Type.String({ examples: ['<b> Mon premier dossier </b>'] })),
            ArchivalDate: Type.Optional(Type.String({ examples: ['20160203'] })),
            Home: Type.Optional(Type.Boolean({ examples: ['yes'] })),
            Keywords: Type.Optional(
              Type.Array(Type.String(), { examples: [['paris', 'comptabilité']] }),
            ),
            Level: Type.Optional(
              Type.Union(
                [Type.Literal('confidential'), Type.Literal('regular'), Type.Literal('public')],
                { examples: ['confidential'] },
              ),
            ),
            Name: Type.Optional(Type.String({ examples: ['Dupond'] })),
            Rights: Type.Optional(Type.Boolean({ examples: [true] })),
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
        toStandardSchemaV1(
          Type.Object({
            ApeCode: Type.Optional(Type.String({ examples: ['420F'] })),
            ArchivalDate: Type.Optional(Type.String({ examples: ['20160203'] })),
            Comment: Type.Optional(Type.String({ examples: ['my brother'] })),
            LegalName: Type.Optional(Type.String({ examples: ['Mon entreprise Dupond'] })),
            LegalStatut: Type.Optional(Type.String({ examples: ['SAS'] })),
            Name: Type.Optional(Type.String({ examples: ['Dupond'] })),
            RegistrationNumber: Type.Optional(Type.String({ examples: ['236542158'] })),
            Type: Type.Optional(Type.String({ examples: ['EPT'] })),
            VatNumber: Type.Optional(Type.String({ examples: ['46546847864'] })),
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
        toStandardSchemaV1(
          Type.Union([
            Type.Object({
              Amount: Type.Optional(Type.String({ examples: ['1001.36'] })),
              Designation: Type.Optional(Type.String({ examples: ['contrat client'] })),
              DocumentId: Type.Optional(Type.String({ examples: ['PBUFBAUBF1531'] })),
              Reference: Type.Optional(Type.String({ examples: ['151465AFHIA'] })),
              StartDate: Type.Optional(Type.String({ examples: ['20181128'] })),
              Type: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('contract'),
                    Type.Literal('engagement-letter'),
                    Type.Literal('amendment'),
                    Type.Literal('purchase-order'),
                    Type.Literal('delivery-order'),
                    Type.Literal('quotation'),
                    Type.Literal('other'),
                  ],
                  { examples: ['quotation'] },
                ),
              ),
            }),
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
              Amount: Type.Optional(Type.String({ examples: ['1001.36'] })),
              Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
              Code: Type.Optional(Type.String({ examples: ['COD'] })),
              Comment: Type.Optional(Type.String({ examples: ['my document'] })),
              Date: Type.Optional(Type.String({ examples: ['20161203'] })),
              Designation: Type.Optional(Type.String({ examples: ['contrat client'] })),
              File: Type.Optional(
                Type.Object({
                  Content64Encoded: Type.Optional(
                    Type.String({ examples: ['gjgjJ9FJA829H9HA18B'] }),
                  ),
                  Name: Type.Optional(Type.String({ examples: ['MonDocument.pdf'] })),
                }),
              ),
              Reference: Type.Optional(Type.String({ examples: ['151465AFHIA'] })),
              StartDate: Type.Optional(Type.String({ examples: ['20181128'] })),
              Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
              Type: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('contract'),
                    Type.Literal('engagement-letter'),
                    Type.Literal('amendment'),
                    Type.Literal('purchase-order'),
                    Type.Literal('delivery-order'),
                    Type.Literal('quotation'),
                    Type.Literal('other'),
                  ],
                  { examples: ['quotation'] },
                ),
              ),
            }),
          ]),
        ),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        toStandardSchemaV1(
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
            Amount: Type.Optional(Type.String({ examples: ['1001.36'] })),
            Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
            Code: Type.Optional(Type.String({ examples: ['COD'] })),
            Comment: Type.Optional(Type.String({ examples: ['my document'] })),
            Date: Type.Optional(Type.String({ examples: ['20161203'] })),
            Designation: Type.Optional(Type.String({ examples: ['contrat client'] })),
            File: Type.Optional(Type.String()),
            Reference: Type.Optional(Type.String({ examples: ['151465AFHIA'] })),
            StartDate: Type.Optional(Type.String({ examples: ['20181128'] })),
            Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
            Type: Type.Optional(
              Type.Union(
                [
                  Type.Literal('contract'),
                  Type.Literal('engagement-letter'),
                  Type.Literal('amendment'),
                  Type.Literal('purchase-order'),
                  Type.Literal('delivery-order'),
                  Type.Literal('quotation'),
                  Type.Literal('other'),
                ],
                { examples: ['quotation'] },
              ),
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
        toStandardSchemaV1(
          Type.Union([
            Type.Object({
              Amount: Type.Optional(Type.Number({ examples: [132.63] })),
              DeclarationDate: Type.Optional(Type.String({ examples: ['20160801'] })),
              DocumentId: Type.Optional(Type.String({ examples: ['PBUFBAUBF1531'] })),
              Order: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('1st advance'),
                    Type.Literal('2nd advance'),
                    Type.Literal('3rd advance'),
                    Type.Literal('4th advance'),
                    Type.Literal('regularization'),
                  ],
                  { examples: ['1st advance'] },
                ),
              ),
              Rate: Type.Optional(Type.Number({ examples: [10.63] })),
              TaxBase: Type.Optional(Type.Number({ examples: [123.36] })),
            }),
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
              Amount: Type.Optional(Type.Number({ examples: [132.63] })),
              Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
              Code: Type.Optional(Type.String({ examples: ['COD'] })),
              Comment: Type.Optional(Type.String({ examples: ['my document'] })),
              Date: Type.Optional(Type.String({ examples: ['20161203'] })),
              DeclarationDate: Type.Optional(Type.String({ examples: ['20160801'] })),
              File: Type.Optional(
                Type.Object({
                  Content64Encoded: Type.Optional(
                    Type.String({ examples: ['gjgjJ9FJA829H9HA18B'] }),
                  ),
                  Name: Type.Optional(Type.String({ examples: ['MonDocument.pdf'] })),
                }),
              ),
              Order: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('1st advance'),
                    Type.Literal('2nd advance'),
                    Type.Literal('3rd advance'),
                    Type.Literal('4th advance'),
                    Type.Literal('regularization'),
                  ],
                  { examples: ['1st advance'] },
                ),
              ),
              Rate: Type.Optional(Type.Number({ examples: [10.63] })),
              TaxBase: Type.Optional(Type.Number({ examples: [123.36] })),
              Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
            }),
          ]),
        ),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        toStandardSchemaV1(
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
            Amount: Type.Optional(Type.Number({ examples: [132.63] })),
            Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
            Code: Type.Optional(Type.String({ examples: ['COD'] })),
            Comment: Type.Optional(Type.String({ examples: ['my document'] })),
            Date: Type.Optional(Type.String({ examples: ['20161203'] })),
            DeclarationDate: Type.Optional(Type.String({ examples: ['20160801'] })),
            File: Type.Optional(Type.String()),
            Order: Type.Optional(
              Type.Union(
                [
                  Type.Literal('1st advance'),
                  Type.Literal('2nd advance'),
                  Type.Literal('3rd advance'),
                  Type.Literal('4th advance'),
                  Type.Literal('regularization'),
                ],
                { examples: ['1st advance'] },
              ),
            ),
            Rate: Type.Optional(Type.Number({ examples: [10.63] })),
            TaxBase: Type.Optional(Type.Number({ examples: [123.36] })),
            Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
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
        toStandardSchemaV1(
          Type.Object({
            ClientManagement: Type.Optional(
              Type.Union([Type.Literal('no'), Type.Literal('manager'), Type.Literal('adn')]),
            ),
            EmployeeAccess: Type.Optional(Type.Boolean({ examples: [true] })),
            Folders: Type.Optional(
              Type.Array(
                Type.Object({
                  Id: Type.Optional(Type.String({ examples: ['PK8481482'] })),
                  Right: Type.Optional(
                    Type.Union([Type.Literal('read'), Type.Literal('write')], {
                      examples: ['read'],
                    }),
                  ),
                }),
              ),
            ),
            GroupIds: Type.Optional(
              Type.Array(Type.String({ examples: [['PJFIA84', 'PHAJHFJHA']] })),
            ),
            IsAdmin: Type.Optional(Type.Boolean({ examples: [true] })),
            Player: Type.Optional(
              Type.Union(
                [
                  Type.Literal('guest'),
                  Type.Literal('owner'),
                  Type.Literal('manager'),
                  Type.Literal('assistant'),
                  Type.Literal('collaborator'),
                ],
                { examples: ['guest'] },
              ),
            ),
            PlayerEnd: Type.Optional(Type.String({ examples: ['20190601'] })),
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
        toStandardSchemaV1(
          Type.Object({
            About: Type.Optional(Type.String({ examples: ['<b> Mon premier dossier </b>'] })),
            Comment: Type.Optional(Type.String({ examples: ['pieces company'] })),
            CustomerNumber: Type.Optional(Type.String({ examples: ['13587449420F'] })),
            Designation: Type.Optional(Type.String({ examples: ['client pièces détachées'] })),
            End: Type.Optional(Type.String({ examples: ['20190101'] })),
            Home: Type.Optional(Type.Boolean({ examples: ['yes'] })),
            Keywords: Type.Optional(
              Type.Array(Type.String(), { examples: [['paris', 'comptabilité']] }),
            ),
            Level: Type.Optional(
              Type.Union(
                [Type.Literal('confidential'), Type.Literal('regular'), Type.Literal('public')],
                { examples: ['confidential'] },
              ),
            ),
            PortfolioId: Type.Optional(Type.String({ examples: ['T1OJFOAZ7449420F'] })),
            Start: Type.Optional(Type.String({ examples: ['20180630'] })),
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
        toStandardSchemaV1(
          Type.Object({
            Address: Type.Optional(
              Type.Object({
                City: Type.Optional(Type.String({ examples: ['Paris'] })),
                Complement: Type.Optional(Type.String({ examples: ['batiment A'] })),
                Country: Type.Optional(Type.String({ examples: ['France'] })),
                Street: Type.Optional(Type.String({ examples: ['2, rue du chateau'] })),
                ZipCode: Type.Optional(Type.String({ examples: ['75001'] })),
              }),
            ),
            Designation: Type.Optional(Type.String({ examples: ['Office'] })),
            Email: Type.Optional(Type.Array(Type.String({ examples: [['bertrand@monmail.com']] }))),
            Phone: Type.Optional(Type.Array(Type.String({ examples: [['+33606060606']] }))),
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
        toStandardSchemaV1(
          Type.Union([
            Type.Object({
              DocumentId: Type.Optional(Type.String({ examples: ['PBUFBAUBF1531'] })),
            }),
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
              File: Type.Optional(
                Type.Object({
                  Content64Encoded: Type.Optional(
                    Type.String({ examples: ['gjgjJ9FJA829H9HA18B'] }),
                  ),
                  Name: Type.Optional(Type.String({ examples: ['MonDocument.pdf'] })),
                }),
              ),
              Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
            }),
          ]),
        ),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        toStandardSchemaV1(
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
            File: Type.Optional(Type.String()),
            Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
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
        toStandardSchemaV1(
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
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        toStandardSchemaV1(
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
        toStandardSchemaV1(
          Type.Object({
            About: Type.Optional(Type.String({ examples: ['<b> Mon premier dossier </b>'] })),
            Comment: Type.Optional(Type.String({ examples: ['pieces company'] })),
            ContractType: Type.Optional(Type.String({ examples: ['01'] })),
            EmployeeNumber: Type.Optional(Type.String({ examples: ['13587FAZCD420F'] })),
            End: Type.Optional(Type.String({ examples: ['20190101'] })),
            Function: Type.Optional(Type.String({ examples: ['commercial'] })),
            Home: Type.Optional(Type.Boolean({ examples: ['yes'] })),
            Keywords: Type.Optional(
              Type.Array(Type.String(), { examples: [['paris', 'comptabilité']] }),
            ),
            Level: Type.Optional(
              Type.Union(
                [Type.Literal('confidential'), Type.Literal('regular'), Type.Literal('public')],
                { examples: ['confidential'] },
              ),
            ),
            PostalMail: Type.Optional(Type.Boolean({ examples: [true] })),
            SSNumber: Type.Optional(Type.String({ examples: ['1542012365985215'] })),
            Start: Type.Optional(Type.String({ examples: ['20180630'] })),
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
        toStandardSchemaV1(
          Type.Union([
            Type.Object({
              Account: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('CAB'),
                    Type.Literal('IKM'),
                    Type.Literal('PRK'),
                    Type.Literal('TXI'),
                    Type.Literal('VOY'),
                    Type.Literal('PTT'),
                    Type.Literal('FHR'),
                    Type.Literal('DIV'),
                    Type.Literal('RES'),
                  ],
                  { examples: ['CAB'] },
                ),
              ),
              ArchivalDate: Type.Optional(Type.String({ examples: [20211231] })),
              BeforeVAT: Type.Optional(Type.Number({ examples: [1000] })),
              DocumentId: Type.Optional(Type.String({ examples: ['PBUFBAUBF1531'] })),
              ExpenseDate: Type.Optional(Type.String({ examples: ['20200202'] })),
              ExpenseReportId: Type.Optional(Type.String({ examples: ['PFOIAHF874984'] })),
              Provider: Type.Optional(Type.String({ examples: ['G7'] })),
              Reason: Type.Optional(Type.String({ examples: ['taxi'] })),
              Status: Type.Optional(
                Type.Union([Type.Literal('R'), Type.Literal('V'), Type.Literal('W')], {
                  examples: ['R'],
                }),
              ),
              VAT: Type.Optional(Type.Number({ examples: [19.5] })),
            }),
            Type.Object({
              Account: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('CAB'),
                    Type.Literal('IKM'),
                    Type.Literal('PRK'),
                    Type.Literal('TXI'),
                    Type.Literal('VOY'),
                    Type.Literal('PTT'),
                    Type.Literal('FHR'),
                    Type.Literal('DIV'),
                    Type.Literal('RES'),
                  ],
                  { examples: ['CAB'] },
                ),
              ),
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
              ArchivalDate: Type.Optional(Type.String({ examples: [20211231] })),
              Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
              BeforeVAT: Type.Optional(Type.Number({ examples: [1000] })),
              Code: Type.Optional(Type.String({ examples: ['COD'] })),
              Comment: Type.Optional(Type.String({ examples: ['my document'] })),
              Date: Type.Optional(Type.String({ examples: ['20161203'] })),
              ExpenseDate: Type.Optional(Type.String({ examples: ['20200202'] })),
              ExpenseReportId: Type.Optional(Type.String({ examples: ['PFOIAHF874984'] })),
              File: Type.Optional(
                Type.Object({
                  Content64Encoded: Type.Optional(
                    Type.String({ examples: ['gjgjJ9FJA829H9HA18B'] }),
                  ),
                  Name: Type.Optional(Type.String({ examples: ['MonDocument.pdf'] })),
                }),
              ),
              Provider: Type.Optional(Type.String({ examples: ['G7'] })),
              Reason: Type.Optional(Type.String({ examples: ['taxi'] })),
              Status: Type.Optional(
                Type.Union([Type.Literal('R'), Type.Literal('V'), Type.Literal('W')], {
                  examples: ['R'],
                }),
              ),
              Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
              VAT: Type.Optional(Type.Number({ examples: [19.5] })),
            }),
          ]),
        ),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            Account: Type.Optional(
              Type.Union(
                [
                  Type.Literal('CAB'),
                  Type.Literal('IKM'),
                  Type.Literal('PRK'),
                  Type.Literal('TXI'),
                  Type.Literal('VOY'),
                  Type.Literal('PTT'),
                  Type.Literal('FHR'),
                  Type.Literal('DIV'),
                  Type.Literal('RES'),
                ],
                { examples: ['CAB'] },
              ),
            ),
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
            ArchivalDate: Type.Optional(Type.String({ examples: [20211231] })),
            Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
            BeforeVAT: Type.Optional(Type.Number({ examples: [1000] })),
            Code: Type.Optional(Type.String({ examples: ['COD'] })),
            Comment: Type.Optional(Type.String({ examples: ['my document'] })),
            Date: Type.Optional(Type.String({ examples: ['20161203'] })),
            ExpenseDate: Type.Optional(Type.String({ examples: ['20200202'] })),
            ExpenseReportId: Type.Optional(Type.String({ examples: ['PFOIAHF874984'] })),
            File: Type.Optional(Type.String()),
            Provider: Type.Optional(Type.String({ examples: ['G7'] })),
            Reason: Type.Optional(Type.String({ examples: ['taxi'] })),
            Status: Type.Optional(
              Type.Union([Type.Literal('R'), Type.Literal('V'), Type.Literal('W')], {
                examples: ['R'],
              }),
            ),
            Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
            VAT: Type.Optional(Type.Number({ examples: [19.5] })),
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
        toStandardSchemaV1(
          Type.Union([
            Type.Object({
              BeforeVAT: Type.Optional(Type.Number({ examples: [1000] })),
              Date: Type.Optional(Type.String({ examples: ['20161203'] })),
              DocumentId: Type.Optional(Type.String({ examples: ['PBUFBAUBF1531'] })),
              ExpenseDate: Type.Optional(Type.String({ examples: ['20200202'] })),
              InclVAT: Type.Optional(Type.Number({ examples: [1200] })),
              ProcessingDate: Type.Optional(Type.String({ examples: ['20200203'] })),
              VAT: Type.Optional(Type.Number({ examples: [19.5] })),
            }),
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
              BeforeVAT: Type.Optional(Type.Number({ examples: [1000] })),
              Code: Type.Optional(Type.String({ examples: ['COD'] })),
              Comment: Type.Optional(Type.String({ examples: ['my document'] })),
              Date: Type.Optional(Type.String({ examples: ['20161203'] })),
              ExpenseDate: Type.Optional(Type.String({ examples: ['20200202'] })),
              File: Type.Optional(
                Type.Object({
                  Content64Encoded: Type.Optional(
                    Type.String({ examples: ['gjgjJ9FJA829H9HA18B'] }),
                  ),
                  Name: Type.Optional(Type.String({ examples: ['MonDocument.pdf'] })),
                }),
              ),
              InclVAT: Type.Optional(Type.Number({ examples: [1200] })),
              ProcessingDate: Type.Optional(Type.String({ examples: ['20200203'] })),
              Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
              VAT: Type.Optional(Type.Number({ examples: [19.5] })),
            }),
          ]),
        ),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        toStandardSchemaV1(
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
            BeforeVAT: Type.Optional(Type.Number({ examples: [1000] })),
            Code: Type.Optional(Type.String({ examples: ['COD'] })),
            Comment: Type.Optional(Type.String({ examples: ['my document'] })),
            Date: Type.Optional(Type.String({ examples: ['20161203'] })),
            ExpenseDate: Type.Optional(Type.String({ examples: ['20200202'] })),
            File: Type.Optional(Type.String()),
            InclVAT: Type.Optional(Type.Number({ examples: [1200] })),
            ProcessingDate: Type.Optional(Type.String({ examples: ['20200203'] })),
            Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
            VAT: Type.Optional(Type.Number({ examples: [19.5] })),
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
        toStandardSchemaV1(
          Type.Object({
            About: Type.Optional(Type.String({ examples: ['<b> Mon premier dossier </b>'] })),
            ArchivalDate: Type.Optional(Type.String({ examples: ['20160203'] })),
            Home: Type.Optional(Type.Boolean({ examples: ['yes'] })),
            Keywords: Type.Optional(
              Type.Array(Type.String(), { examples: [['paris', 'comptabilité']] }),
            ),
            Level: Type.Optional(
              Type.Union(
                [Type.Literal('confidential'), Type.Literal('regular'), Type.Literal('public')],
                { examples: ['confidential'] },
              ),
            ),
            Name: Type.Optional(Type.String({ examples: ['Dupond'] })),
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
        toStandardSchemaV1(
          Type.Object({
            EndDate: Type.Optional(Type.String({ examples: ['20160203'] })),
            Name: Type.Optional(Type.String({ examples: ['RH'] })),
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
        toStandardSchemaV1(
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
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        toStandardSchemaV1(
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
        toStandardSchemaV1(
          Type.Object({
            About: Type.Optional(Type.String({ examples: ['<b> Mon premier dossier </b>'] })),
            Comment: Type.Optional(Type.String({ examples: ['pieces company'] })),
            CustomerNumber: Type.Optional(Type.String({ examples: ['13587449420F'] })),
            Designation: Type.Optional(Type.String({ examples: ['client pièces détachées'] })),
            End: Type.Optional(Type.String({ examples: ['20190101'] })),
            Home: Type.Optional(Type.Boolean({ examples: ['yes'] })),
            Keywords: Type.Optional(
              Type.Array(Type.String(), { examples: [['paris', 'comptabilité']] }),
            ),
            Level: Type.Optional(
              Type.Union(
                [Type.Literal('confidential'), Type.Literal('regular'), Type.Literal('public')],
                { examples: ['confidential'] },
              ),
            ),
            PolicyNumber: Type.Optional(Type.String({ examples: ['1358'] })),
            Start: Type.Optional(Type.String({ examples: ['20180630'] })),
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
        toStandardSchemaV1(
          Type.Union([
            Type.Object({
              BeforeVAT: Type.Optional(Type.Number({ examples: [1000] })),
              Date: Type.Optional(Type.String({ examples: ['20161203'] })),
              DocumentId: Type.Optional(Type.String({ examples: ['PBUFBAUBF1531'] })),
              DueDate: Type.Optional(Type.String({ examples: [20190130] })),
              InclVAT: Type.Optional(Type.Number({ examples: [1200] })),
              InvoiceDate: Type.Optional(Type.String({ examples: ['20200202'] })),
              Number: Type.Optional(Type.String({ examples: ['036459879874'] })),
              PaymentDate: Type.Optional(Type.String({ examples: [20190131] })),
              Type: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('commercial-invoice'),
                    Type.Literal('credit-note'),
                    Type.Literal('amending-invoice'),
                    Type.Literal('self-billing'),
                    Type.Literal('credit-self-billing'),
                    Type.Literal('down-payment-invoice'),
                    Type.Literal('informations-invoice'),
                  ],
                  { examples: ['commercial-invoice'] },
                ),
              ),
              VAT: Type.Optional(Type.Number({ examples: [19.5] })),
            }),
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
              BeforeVAT: Type.Optional(Type.Number({ examples: [1000] })),
              Code: Type.Optional(Type.String({ examples: ['COD'] })),
              Comment: Type.Optional(Type.String({ examples: ['my document'] })),
              Date: Type.Optional(Type.String({ examples: ['20161203'] })),
              DueDate: Type.Optional(Type.String({ examples: [20190130] })),
              File: Type.Optional(
                Type.Object({
                  Content64Encoded: Type.Optional(
                    Type.String({ examples: ['gjgjJ9FJA829H9HA18B'] }),
                  ),
                  Name: Type.Optional(Type.String({ examples: ['MonDocument.pdf'] })),
                }),
              ),
              InclVAT: Type.Optional(Type.Number({ examples: [1200] })),
              InvoiceDate: Type.Optional(Type.String({ examples: ['20200202'] })),
              Number: Type.Optional(Type.String({ examples: ['036459879874'] })),
              PaymentDate: Type.Optional(Type.String({ examples: [20190131] })),
              Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
              Type: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('commercial-invoice'),
                    Type.Literal('credit-note'),
                    Type.Literal('amending-invoice'),
                    Type.Literal('self-billing'),
                    Type.Literal('credit-self-billing'),
                    Type.Literal('down-payment-invoice'),
                    Type.Literal('informations-invoice'),
                  ],
                  { examples: ['commercial-invoice'] },
                ),
              ),
              VAT: Type.Optional(Type.Number({ examples: [19.5] })),
            }),
          ]),
        ),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        toStandardSchemaV1(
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
            BeforeVAT: Type.Optional(Type.Number({ examples: [1000] })),
            Code: Type.Optional(Type.String({ examples: ['COD'] })),
            Comment: Type.Optional(Type.String({ examples: ['my document'] })),
            Date: Type.Optional(Type.String({ examples: ['20161203'] })),
            DueDate: Type.Optional(Type.String({ examples: [20190130] })),
            File: Type.Optional(Type.String()),
            InclVAT: Type.Optional(Type.Number({ examples: [1200] })),
            InvoiceDate: Type.Optional(Type.String({ examples: ['20200202'] })),
            Number: Type.Optional(Type.String({ examples: ['036459879874'] })),
            PaymentDate: Type.Optional(Type.String({ examples: [20190131] })),
            Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
            Type: Type.Optional(
              Type.Union(
                [
                  Type.Literal('commercial-invoice'),
                  Type.Literal('credit-note'),
                  Type.Literal('amending-invoice'),
                  Type.Literal('self-billing'),
                  Type.Literal('credit-self-billing'),
                  Type.Literal('down-payment-invoice'),
                  Type.Literal('informations-invoice'),
                ],
                { examples: ['commercial-invoice'] },
              ),
            ),
            VAT: Type.Optional(Type.Number({ examples: [19.5] })),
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
        toStandardSchemaV1(
          Type.Object({
            About: Type.Optional(Type.String({ examples: ['<b> Mon premier dossier </b>'] })),
            Amount: Type.Optional(Type.Number({ examples: [1000] })),
            Category: Type.Optional(
              Type.Union(
                [
                  Type.Literal('debt spreading'),
                  Type.Literal('bank loan'),
                  Type.Literal('current account'),
                  Type.Literal('overdraft agreement'),
                  Type.Literal('leasing'),
                  Type.Literal('obligation'),
                ],
                { examples: ['debt spreading'] },
              ),
            ),
            Comment: Type.Optional(Type.String({ examples: ['pieces company'] })),
            Designation: Type.Optional(Type.String({ examples: ['emprunt entreprise'] })),
            DueAmount: Type.Optional(Type.Number({ examples: [1000.6] })),
            End: Type.Optional(Type.String({ examples: ['20190101'] })),
            Home: Type.Optional(Type.Boolean({ examples: ['yes'] })),
            Keywords: Type.Optional(
              Type.Array(Type.String(), { examples: [['paris', 'comptabilité']] }),
            ),
            Level: Type.Optional(
              Type.Union(
                [Type.Literal('confidential'), Type.Literal('regular'), Type.Literal('public')],
                { examples: ['confidential'] },
              ),
            ),
            MonthsNumber: Type.Optional(Type.Number({ examples: [12] })),
            Rate: Type.Optional(Type.Number({ examples: [2.5] })),
            Start: Type.Optional(Type.String({ examples: ['20180630'] })),
            TotalCost: Type.Optional(Type.Number({ examples: [10200] })),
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
        toStandardSchemaV1(
          Type.Object({ Enabled: Type.Optional(Type.Boolean({ examples: [true] })) }),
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
        toStandardSchemaV1(
          Type.Object({
            Address: Type.Optional(
              Type.Object({
                City: Type.Optional(Type.String({ examples: ['Paris'] })),
                Complement: Type.Optional(Type.String({ examples: ['batiment A'] })),
                Country: Type.Optional(Type.String({ examples: ['France'] })),
                Street: Type.Optional(Type.String({ examples: ['2, rue du chateau'] })),
                ZipCode: Type.Optional(Type.String({ examples: ['75001'] })),
              }),
            ),
            Name: Type.Optional(Type.String({ examples: ['Société Dupond'] })),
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
        toStandardSchemaV1(
          Type.Object({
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
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
            Comment: Type.Optional(Type.String({ examples: ['my document'] })),
            Date: Type.Optional(Type.String({ examples: ['20161203'] })),
            File: Type.String(),
            Title: Type.String({ examples: ['Facture décembre'] }),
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
        toStandardSchemaV1(
          Type.Object({
            Level: Type.Optional(
              Type.Union([Type.Literal('confidential'), Type.Literal('regular')], {
                examples: ['confidential'],
              }),
            ),
            MessageDate: Type.Optional(Type.String({ examples: ['20160203'] })),
            Notify: Type.Optional(
              Type.Object({
                How: Type.Optional(
                  Type.Union([Type.Literal('std'), Type.Literal('mail'), Type.Literal('sms')], {
                    examples: ['sms'],
                  }),
                ),
                MemberIds: Type.Optional(
                  Type.Array(Type.String({ examples: [['PJOFJAFJAOJ', 'PJFJAPJF']] })),
                ),
              }),
            ),
            Text: Type.Optional(Type.String({ examples: ['<p> hello world </p>'] })),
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
        toStandardSchemaV1(
          Type.Intersect([
            Type.Object({
              Right: Type.Optional(
                Type.Union([Type.Literal('write'), Type.Literal('read'), Type.Literal('none')], {
                  examples: ['write'],
                }),
              ),
            }),
            Type.Object({
              About: Type.Optional(Type.String({ examples: ['<b> Mon premier dossier </b>'] })),
              Home: Type.Optional(Type.Boolean({ examples: ['yes'] })),
              Keywords: Type.Optional(
                Type.Array(Type.String(), { examples: [['paris', 'comptabilité']] }),
              ),
              Level: Type.Optional(
                Type.Union(
                  [Type.Literal('confidential'), Type.Literal('regular'), Type.Literal('public')],
                  { examples: ['confidential'] },
                ),
              ),
            }),
          ]),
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
        toStandardSchemaV1(
          Type.Object({
            About: Type.Optional(Type.String({ examples: ['<b> Mon premier dossier </b>'] })),
            Comment: Type.Optional(Type.String({ examples: ['ogm of the company'] })),
            End: Type.Optional(Type.String({ examples: ['20181231'] })),
            Home: Type.Optional(Type.Boolean({ examples: ['yes'] })),
            Keywords: Type.Optional(
              Type.Array(Type.String(), { examples: [['paris', 'comptabilité']] }),
            ),
            Level: Type.Optional(
              Type.Union(
                [Type.Literal('confidential'), Type.Literal('regular'), Type.Literal('public')],
                { examples: ['confidential'] },
              ),
            ),
            NetIncome: Type.Optional(Type.Number({ examples: [52634.36] })),
            NetPosition: Type.Optional(Type.Number({ examples: [14580.36] })),
            Start: Type.Optional(Type.String({ examples: ['20180101'] })),
            Tax: Type.Optional(Type.Number({ examples: [45698.36] })),
            TaxableIncome: Type.Optional(Type.Number({ examples: [869523.36] })),
            Turnover: Type.Optional(Type.Number({ examples: [1025.36] })),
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
        toStandardSchemaV1(
          Type.Object({
            About: Type.Optional(Type.String({ examples: ['<b> Mon premier dossier </b>'] })),
            Comment: Type.Optional(Type.String({ examples: ['pieces company'] })),
            ContractReference: Type.Optional(Type.String({ examples: ['13587449420F'] })),
            Designation: Type.Optional(Type.String({ examples: ['client pièces détachées'] })),
            End: Type.Optional(Type.String({ examples: ['20190101'] })),
            Home: Type.Optional(Type.Boolean({ examples: ['yes'] })),
            Keywords: Type.Optional(
              Type.Array(Type.String(), { examples: [['paris', 'comptabilité']] }),
            ),
            Level: Type.Optional(
              Type.Union(
                [Type.Literal('confidential'), Type.Literal('regular'), Type.Literal('public')],
                { examples: ['confidential'] },
              ),
            ),
            Start: Type.Optional(Type.String({ examples: ['20180630'] })),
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
        toStandardSchemaV1(
          Type.Object({
            Balance: Type.Optional(Type.Number({ examples: [1352.63] })),
            Number: Type.Optional(Type.Number({ examples: ['10015848'] })),
            StatementDate: Type.Optional(Type.String({ examples: ['20160801'] })),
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
        toStandardSchemaV1(
          Type.Object({ Name: Type.Optional(Type.String({ examples: ['Client Durand'] })) }),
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
        toStandardSchemaV1(
          Type.Object({
            About: Type.Optional(Type.String({ examples: ['<b> Mon premier dossier </b>'] })),
            ArchivalDate: Type.Optional(Type.String({ examples: ['20160203'] })),
            Home: Type.Optional(Type.Boolean({ examples: ['yes'] })),
            Keywords: Type.Optional(
              Type.Array(Type.String(), { examples: [['paris', 'comptabilité']] }),
            ),
            Level: Type.Optional(
              Type.Union(
                [Type.Literal('confidential'), Type.Literal('regular'), Type.Literal('public')],
                { examples: ['confidential'] },
              ),
            ),
            Name: Type.Optional(Type.String({ examples: ['Dupond'] })),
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
        toStandardSchemaV1(
          Type.Object({
            About: Type.Optional(Type.String({ examples: ['<b> Mon premier dossier </b>'] })),
            Comment: Type.Optional(Type.String({ examples: ['ogm of the company'] })),
            Date: Type.Optional(Type.String({ examples: ['20180202'] })),
            DividendDistributions: Type.Optional(Type.Number({ examples: [1025.36] })),
            DividendDistributionsDate: Type.Optional(Type.String({ examples: ['20180203'] })),
            Event: Type.Optional(
              Type.Union(
                [
                  Type.Literal('EGM'),
                  Type.Literal('CGM'),
                  Type.Literal('OGM'),
                  Type.Literal('ConstituentAssembly'),
                  Type.Literal('SolePartner'),
                  Type.Literal('OtherEvent'),
                  Type.Literal('Other'),
                  Type.Literal('Office'),
                  Type.Literal('ExecutiveCommittee'),
                  Type.Literal('Consulting'),
                  Type.Literal('Board'),
                  Type.Literal('PartnersMeeting'),
                ],
                {
                  description:
                    "for space type 'company' enums allowed are  'EGM','CGM','OGM','ConstituentAssembly','SolePartner','OtherEvent','Office','ExecutiveCommittee','Consulting','Board','PartnersMeeting' and for space type 'association' enums allowed are 'EGM','CGM','OGM','Other','Office','ExecutiveCommittee'",
                  examples: ['EGM'],
                },
              ),
            ),
            Home: Type.Optional(Type.Boolean({ examples: ['yes'] })),
            Keywords: Type.Optional(
              Type.Array(Type.String(), { examples: [['paris', 'comptabilité']] }),
            ),
            Level: Type.Optional(
              Type.Union(
                [Type.Literal('confidential'), Type.Literal('regular'), Type.Literal('public')],
                { examples: ['confidential'] },
              ),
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
        toStandardSchemaV1(
          Type.Object({
            ApeCode: Type.Optional(Type.String({ examples: ['420F'] })),
            ArchivalDate: Type.Optional(Type.String({ examples: ['20160203'] })),
            Comment: Type.Optional(Type.String({ examples: ['my brother'] })),
            LegalName: Type.Optional(Type.String({ examples: ['Mon entreprise Dupond'] })),
            LegalStatut: Type.Optional(Type.String({ examples: ['SAS'] })),
            Name: Type.Optional(Type.String({ examples: ['Dupond'] })),
            RegistrationNumber: Type.Optional(Type.String({ examples: ['236542158'] })),
            Type: Type.Optional(Type.String({ examples: ['EPT'] })),
            VatNumber: Type.Optional(Type.String({ examples: ['46546847864'] })),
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
        toStandardSchemaV1(
          Type.Object({
            Amount: Type.Optional(Type.String({ examples: ['1001.36'] })),
            Designation: Type.Optional(Type.String({ examples: ['contrat client'] })),
            Reference: Type.Optional(Type.String({ examples: ['151465AFHIA'] })),
            StartDate: Type.Optional(Type.String({ examples: ['20181128'] })),
            Type: Type.Optional(
              Type.Union(
                [
                  Type.Literal('contract'),
                  Type.Literal('engagement-letter'),
                  Type.Literal('amendment'),
                  Type.Literal('purchase-order'),
                  Type.Literal('delivery-order'),
                  Type.Literal('quotation'),
                  Type.Literal('other'),
                ],
                { examples: ['quotation'] },
              ),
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
        toStandardSchemaV1(
          Type.Object({
            Amount: Type.Optional(Type.Number({ examples: [132.63] })),
            DeclarationDate: Type.Optional(Type.String({ examples: ['20160801'] })),
            Order: Type.Optional(
              Type.Union(
                [
                  Type.Literal('1st advance'),
                  Type.Literal('2nd advance'),
                  Type.Literal('3rd advance'),
                  Type.Literal('4th advance'),
                  Type.Literal('regularization'),
                ],
                { examples: ['1st advance'] },
              ),
            ),
            Rate: Type.Optional(Type.Number({ examples: [10.63] })),
            TaxBase: Type.Optional(Type.Number({ examples: [123.36] })),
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
        toStandardSchemaV1(
          Type.Object({
            About: Type.Optional(Type.String({ examples: ['<b> Mon premier dossier </b>'] })),
            Comment: Type.Optional(Type.String({ examples: ['pieces company'] })),
            CustomerNumber: Type.Optional(Type.String({ examples: ['13587449420F'] })),
            Designation: Type.Optional(Type.String({ examples: ['client pièces détachées'] })),
            End: Type.Optional(Type.String({ examples: ['20190101'] })),
            Home: Type.Optional(Type.Boolean({ examples: ['yes'] })),
            KeepOld: Type.Optional(Type.Boolean({ examples: [true] })),
            Keywords: Type.Optional(
              Type.Array(Type.String(), { examples: [['paris', 'comptabilité']] }),
            ),
            Level: Type.Optional(
              Type.Union(
                [Type.Literal('confidential'), Type.Literal('regular'), Type.Literal('public')],
                { examples: ['confidential'] },
              ),
            ),
            PortfolioId: Type.Optional(Type.String({ examples: ['T1OJFOAZ7449420F'] })),
            SecondaryPortfolioId: Type.Optional(Type.String({ examples: ['T1OJFOAZ7449420F'] })),
            Start: Type.Optional(Type.String({ examples: ['20180630'] })),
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
        toStandardSchemaV1(
          Type.Object({
            Groups: Type.Optional(
              Type.Union(
                [
                  Type.Literal('tax'),
                  Type.Literal('wealth management'),
                  Type.Literal('social'),
                  Type.Literal('social manager'),
                  Type.Literal('purchases'),
                  Type.Literal('sales'),
                  Type.Literal('legal'),
                  Type.Literal('accounting'),
                ],
                { examples: [['social', 'legal']] },
              ),
            ),
            IsAdmin: Type.Optional(Type.Boolean({ examples: [false] })),
            Role: Type.Optional(
              Type.Union(
                [Type.Literal('collaborator'), Type.Literal('assistant'), Type.Literal('empty')],
                { examples: ['collaborator'] },
              ),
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
        toStandardSchemaV1(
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
                YearMonth: Type.Optional(Type.String({ examples: [201802] })),
              }),
            ),
            Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
            Code: Type.Optional(Type.String({ examples: ['COD'] })),
            Comment: Type.Optional(Type.String({ examples: ['my document'] })),
            Date: Type.Optional(Type.String({ examples: ['20161203'] })),
            Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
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
        toStandardSchemaV1(
          Type.Union([
            Type.Object({ Email: Type.Optional(Type.String({ examples: ['paule@durand.fr'] })) }),
            Type.Object({
              Email: Type.Optional(Type.String({ examples: ['paule@durand.fr'] })),
              EmailCode: Type.Optional(Type.String({ examples: ['1256'] })),
              SMSCode: Type.Optional(Type.String({ examples: ['FAHF'] })),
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
        toStandardSchemaV1(
          Type.Object({
            About: Type.Optional(Type.String({ examples: ['<b> Mon premier dossier </b>'] })),
            Comment: Type.Optional(Type.String({ examples: ['pieces company'] })),
            ContractType: Type.Optional(Type.String({ examples: ['01'] })),
            EmployeeNumber: Type.Optional(Type.String({ examples: ['13587FAZCD420F'] })),
            End: Type.Optional(Type.String({ examples: ['20190101'] })),
            Function: Type.Optional(Type.String({ examples: ['commercial'] })),
            Home: Type.Optional(Type.Boolean({ examples: ['yes'] })),
            Keywords: Type.Optional(
              Type.Array(Type.String(), { examples: [['paris', 'comptabilité']] }),
            ),
            Level: Type.Optional(
              Type.Union(
                [Type.Literal('confidential'), Type.Literal('regular'), Type.Literal('public')],
                { examples: ['confidential'] },
              ),
            ),
            PostalMail: Type.Optional(Type.Boolean({ examples: [true] })),
            SSNumber: Type.Optional(Type.String({ examples: ['1542012365985215'] })),
            Start: Type.Optional(Type.String({ examples: ['20180630'] })),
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
        toStandardSchemaV1(
          Type.Object({
            Account: Type.Optional(
              Type.Union(
                [
                  Type.Literal('CAB'),
                  Type.Literal('IKM'),
                  Type.Literal('PRK'),
                  Type.Literal('TXI'),
                  Type.Literal('VOY'),
                  Type.Literal('PTT'),
                  Type.Literal('FHR'),
                  Type.Literal('DIV'),
                  Type.Literal('RES'),
                ],
                { examples: ['CAB'] },
              ),
            ),
            ArchivalDate: Type.Optional(Type.String({ examples: [20211231] })),
            BeforeVAT: Type.Optional(Type.Number({ examples: [1000] })),
            ExpenseDate: Type.Optional(Type.String({ examples: ['20200202'] })),
            ExpenseReportId: Type.Optional(Type.String({ examples: ['PFOIAHF874984'] })),
            Provider: Type.Optional(Type.String({ examples: ['G7'] })),
            Reason: Type.Optional(Type.String({ examples: ['taxi'] })),
            Status: Type.Optional(
              Type.Union([Type.Literal('R'), Type.Literal('V'), Type.Literal('W')], {
                examples: ['R'],
              }),
            ),
            VAT: Type.Optional(Type.Number({ examples: [19.5] })),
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
        toStandardSchemaV1(
          Type.Object({
            BeforeVAT: Type.Optional(Type.Number({ examples: [1000] })),
            ExpenseDate: Type.Optional(Type.String({ examples: ['20200202'] })),
            InclVAT: Type.Optional(Type.Number({ examples: [1200] })),
            ProcessingDate: Type.Optional(Type.String({ examples: ['20200203'] })),
            VAT: Type.Optional(Type.Number({ examples: [19.5] })),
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
        toStandardSchemaV1(
          Type.Object({
            About: Type.Optional(Type.String({ examples: ['<b> Mon premier dossier </b>'] })),
            Home: Type.Optional(Type.Boolean({ examples: ['yes'] })),
            Keywords: Type.Optional(
              Type.Array(Type.String(), { examples: [['paris', 'comptabilité']] }),
            ),
            Level: Type.Optional(
              Type.Union(
                [Type.Literal('confidential'), Type.Literal('regular'), Type.Literal('public')],
                { examples: ['confidential'] },
              ),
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
        toStandardSchemaV1(
          Type.Object({
            Right: Type.Optional(
              Type.Union([Type.Literal('read'), Type.Literal('write')], { examples: ['read'] }),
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
        toStandardSchemaV1(
          Type.Object({
            EndDate: Type.Optional(Type.String({ examples: ['20160203'] })),
            Name: Type.Optional(Type.String({ examples: ['RH'] })),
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
        toStandardSchemaV1(
          Type.Object({
            About: Type.Optional(Type.String({ examples: ['<b> Mon premier dossier </b>'] })),
            Comment: Type.Optional(Type.String({ examples: ['pieces company'] })),
            CustomerNumber: Type.Optional(Type.String({ examples: ['13587449420F'] })),
            Designation: Type.Optional(Type.String({ examples: ['client pièces détachées'] })),
            End: Type.Optional(Type.String({ examples: ['20190101'] })),
            Home: Type.Optional(Type.Boolean({ examples: ['yes'] })),
            Keywords: Type.Optional(
              Type.Array(Type.String(), { examples: [['paris', 'comptabilité']] }),
            ),
            Level: Type.Optional(
              Type.Union(
                [Type.Literal('confidential'), Type.Literal('regular'), Type.Literal('public')],
                { examples: ['confidential'] },
              ),
            ),
            PolicyNumber: Type.Optional(Type.String({ examples: ['1358'] })),
            Start: Type.Optional(Type.String({ examples: ['20180630'] })),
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
        toStandardSchemaV1(
          Type.Object({
            BeforeVAT: Type.Optional(Type.Number({ examples: [1000] })),
            DueDate: Type.Optional(Type.String({ examples: [20190130] })),
            InclVAT: Type.Optional(Type.Number({ examples: [1200] })),
            InvoiceDate: Type.Optional(Type.String({ examples: ['20200202'] })),
            Number: Type.Optional(Type.String({ examples: ['036459879874'] })),
            PaymentDate: Type.Optional(Type.String({ examples: [20190131] })),
            Type: Type.Optional(
              Type.Union(
                [
                  Type.Literal('commercial-invoice'),
                  Type.Literal('credit-note'),
                  Type.Literal('amending-invoice'),
                  Type.Literal('self-billing'),
                  Type.Literal('credit-self-billing'),
                  Type.Literal('down-payment-invoice'),
                  Type.Literal('informations-invoice'),
                ],
                { examples: ['commercial-invoice'] },
              ),
            ),
            VAT: Type.Optional(Type.Number({ examples: [19.5] })),
          }),
        ),
      ),
    },
  },
  description: 'A invoice to modify',
}
export const ModifyLegalRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(LegalSchema)) } },
  description: 'Legal information to modify',
  required: true,
}
export const ModifyLoanRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            About: Type.Optional(Type.String({ examples: ['<b> Mon premier dossier </b>'] })),
            Amount: Type.Optional(Type.Number({ examples: [1000] })),
            Category: Type.Optional(
              Type.Union(
                [
                  Type.Literal('debt spreading'),
                  Type.Literal('bank loan'),
                  Type.Literal('current account'),
                  Type.Literal('overdraft agreement'),
                  Type.Literal('leasing'),
                  Type.Literal('obligation'),
                ],
                { examples: ['debt spreading'] },
              ),
            ),
            Comment: Type.Optional(Type.String({ examples: ['pieces company'] })),
            Designation: Type.Optional(Type.String({ examples: ['emprunt entreprise'] })),
            DueAmount: Type.Optional(Type.Number({ examples: [1000.6] })),
            End: Type.Optional(Type.String({ examples: ['20190101'] })),
            Home: Type.Optional(Type.Boolean({ examples: ['yes'] })),
            Keywords: Type.Optional(
              Type.Array(Type.String(), { examples: [['paris', 'comptabilité']] }),
            ),
            Level: Type.Optional(
              Type.Union(
                [Type.Literal('confidential'), Type.Literal('regular'), Type.Literal('public')],
                { examples: ['confidential'] },
              ),
            ),
            MonthsNumber: Type.Optional(Type.Number({ examples: [12] })),
            Rate: Type.Optional(Type.Number({ examples: [2.5] })),
            Start: Type.Optional(Type.String({ examples: ['20180630'] })),
            TotalCost: Type.Optional(Type.Number({ examples: [10200] })),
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
        toStandardSchemaV1(
          Type.Object({
            Level: Type.Optional(
              Type.Union([Type.Literal('confidential'), Type.Literal('regular')], {
                examples: ['confidential'],
              }),
            ),
            MessageDate: Type.Optional(Type.String({ examples: ['20160203'] })),
            Notify: Type.Optional(
              Type.Object({
                How: Type.Optional(
                  Type.Union([Type.Literal('std'), Type.Literal('mail'), Type.Literal('sms')], {
                    examples: ['sms'],
                  }),
                ),
                MemberIds: Type.Optional(
                  Type.Array(Type.String({ examples: [['PJOFJAFJAOJ', 'PJFJAPJF']] })),
                ),
              }),
            ),
            Text: Type.Optional(Type.String({ examples: ['<p> hello world </p>'] })),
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
        toStandardSchemaV1(
          Type.Union([
            Type.Object({ Mobile: Type.Optional(Type.String({ examples: [33606060606] })) }),
            Type.Object({
              Mobile: Type.Optional(Type.String({ examples: [33606060606] })),
              Password: Type.Optional(Type.String({ examples: ['azerty'] })),
              SMSCode: Type.Optional(Type.String({ examples: ['FAHF'] })),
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
        toStandardSchemaV1(
          Type.Object({
            Amount: Type.Optional(Type.Number({ examples: [132.63] })),
            DeclarationDate: Type.Optional(Type.String({ examples: ['20160801'] })),
            Reference: Type.Optional(Type.String({ examples: ['décla CFE'] })),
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
        toStandardSchemaV1(
          Type.Object({
            Comment: Type.Optional(Type.String({ examples: ['mon compte google'] })),
            Designation: Type.Optional(Type.String({ examples: ['compte google'] })),
            Ident: Type.Optional(Type.String({ examples: ['test'] })),
            Link: Type.Optional(Type.String({ examples: ['www.google.fr'] })),
            Password: Type.Optional(Type.String({ examples: ['azerty'] })),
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
        toStandardSchemaV1(
          Type.Object({
            Begin: Type.Optional(Type.String({ examples: ['20160801'] })),
            EmployeeContributions: Type.Optional(Type.Number({ examples: [1352.63] })),
            EmployerContributions: Type.Optional(Type.Number({ examples: [132.63] })),
            End: Type.Optional(Type.String({ examples: ['20160831'] })),
            NetAmount: Type.Optional(Type.Number({ examples: [1005.63] })),
            TotalGrossAmount: Type.Optional(Type.Number({ examples: [1548.63] })),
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
        toStandardSchemaV1(
          Type.Object({
            Begin: Type.Optional(Type.String({ examples: ['20160801'] })),
            EmployeeContributions: Type.Optional(Type.Number({ examples: [2000.5] })),
            EmployerContributions: Type.Optional(Type.Number({ examples: [400.5] })),
            End: Type.Optional(Type.String({ examples: ['20160831'] })),
            FixedGrossAmount: Type.Optional(Type.Number({ examples: [1352.63] })),
            NetAmount: Type.Optional(Type.Number({ examples: [1005.63] })),
            TotalGrossAmount: Type.Optional(Type.Number({ examples: [1548.63] })),
            Vacation: Type.Optional(Type.Number({ examples: [20.5] })),
            VariableGrossAmount: Type.Optional(Type.Number({ examples: [132.63] })),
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
        toStandardSchemaV1(
          Type.Object({
            Address: Type.Optional(
              Type.Object({
                City: Type.Optional(Type.String({ examples: ['Paris'] })),
                Complement: Type.Optional(Type.String({ examples: ['batiment A'] })),
                Country: Type.Optional(Type.String({ examples: ['France'] })),
                Street: Type.Optional(Type.String({ examples: ['2, rue du chateau'] })),
                ZipCode: Type.Optional(Type.String({ examples: ['75001'] })),
              }),
            ),
            ArchivalDate: Type.Optional(Type.String({ examples: ['20160203'] })),
            Birth: Type.Optional(
              Type.Object({
                Date: Type.Optional(Type.Integer({ examples: [19671231] })),
                Place: Type.Optional(Type.String({ examples: ['Lille'] })),
              }),
            ),
            Comment: Type.Optional(Type.String({ examples: ['my brother'] })),
            Email: Type.Optional(Type.String({ examples: ['bertrand@monmail.com'] })),
            FirstName: Type.Optional(Type.String({ examples: ['Bertrand'] })),
            Mobile: Type.Optional(Type.String({ examples: ['+33606060606'] })),
            Name: Type.Optional(Type.String({ examples: ['Dupond'] })),
            Sex: Type.Optional(
              Type.Union([Type.Literal('male'), Type.Literal('female')], { examples: ['male'] }),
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
        toStandardSchemaV1(
          Type.Object({
            ClientManagement: Type.Optional(
              Type.Union([Type.Literal('no'), Type.Literal('manager'), Type.Literal('adn')]),
            ),
            IsAdmin: Type.Optional(Type.Boolean({ examples: [true] })),
            Player: Type.Union(
              [
                Type.Literal('guest'),
                Type.Literal('owner'),
                Type.Literal('manager'),
                Type.Literal('assistant'),
                Type.Literal('collaborator'),
              ],
              { examples: ['guest'] },
            ),
            PlayerEnd: Type.Optional(Type.String({ examples: ['20210203'] })),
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
        toStandardSchemaV1(
          Type.Object({
            Apply: Type.Optional(Type.Boolean({ examples: [true] })),
            Groups: Type.Optional(
              Type.Union(
                [
                  Type.Literal('tax'),
                  Type.Literal('wealth management'),
                  Type.Literal('social'),
                  Type.Literal('social manager'),
                  Type.Literal('purchases'),
                  Type.Literal('sales'),
                  Type.Literal('legal'),
                  Type.Literal('accounting'),
                ],
                { examples: [['social', 'legal']] },
              ),
            ),
            IsAdmin: Type.Optional(Type.Boolean({ examples: [false] })),
            Role: Type.Optional(
              Type.Union(
                [Type.Literal('collaborator'), Type.Literal('assistant'), Type.Literal('empty')],
                { examples: ['collaborator'] },
              ),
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
        toStandardSchemaV1(
          Type.Object({
            About: Type.Optional(Type.String({ examples: ['<b> Mon premier dossier </b>'] })),
            Brand: Type.Optional(Type.String({ examples: ['Renault'] })),
            Comment: Type.Optional(Type.String({ examples: ['Peugeot Lyon'] })),
            CompanyTax: Type.Optional(Type.Boolean({ examples: [true] })),
            DateIn: Type.Optional(Type.String({ examples: ['20201802'] })),
            DateOut: Type.Optional(Type.String({ examples: ['20201802'] })),
            Designation: Type.Optional(Type.String({ examples: ['peugeot siège'] })),
            Home: Type.Optional(Type.Boolean({ examples: ['yes'] })),
            Keywords: Type.Optional(Type.Array(Type.String(), { examples: [['paris', 'clio']] })),
            Level: Type.Optional(
              Type.Union(
                [Type.Literal('confidential'), Type.Literal('regular'), Type.Literal('public')],
                { examples: ['confidential'] },
              ),
            ),
            Model: Type.Optional(Type.String({ examples: ['Clio'] })),
            RegistrationDate: Type.Optional(Type.String({ examples: ['20181231'] })),
            RegistrationNumber: Type.Optional(Type.String({ examples: ['AA001AA'] })),
            Type: Type.Optional(Type.String({ examples: ['car'] })),
            Value: Type.Optional(Type.Number({ examples: [1500.23] })),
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
        toStandardSchemaV1(
          Type.Object({
            Birth: Type.Optional(
              Type.Object({
                City: Type.Optional(Type.String({ examples: ['Créteil'] })),
                Country: Type.Optional(Type.String({ examples: ['FR'] })),
                Date: Type.Optional(Type.String({ examples: ['19800101'] })),
                ZipCode: Type.Optional(Type.String({ examples: ['94000'] })),
              }),
            ),
            BirthName: Type.Optional(Type.String({ examples: ['Dupond'] })),
            Email: Type.Optional(Type.String({ examples: ['paule@durand.fr'] })),
            FirstName: Type.Optional(Type.String({ examples: ['Paule'] })),
            IDFile: Type.Optional(
              Type.Object({
                Content64Encoded: Type.Optional(Type.String({ examples: ['PIHFPAH20FBIA='] })),
                Name: Type.Optional(Type.String({ examples: ['id.png'] })),
              }),
            ),
            Name: Type.Optional(Type.String({ examples: ['Durand'] })),
            Sex: Type.Optional(Type.Union([Type.Literal('male'), Type.Literal('female')])),
          }),
        ),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            Birth: Type.Optional(
              Type.Object({
                City: Type.Optional(Type.String({ examples: ['Créteil'] })),
                Country: Type.Optional(Type.String({ examples: ['France'] })),
                Date: Type.Optional(Type.String({ examples: ['19800101'] })),
                ZipCode: Type.Optional(Type.String({ examples: ['94000'] })),
              }),
            ),
            BirthName: Type.Optional(Type.String({ examples: ['Dupond'] })),
            Email: Type.Optional(Type.String({ examples: ['paule@durand.fr'] })),
            FirstName: Type.Optional(Type.String({ examples: ['Paule'] })),
            IDFile: Type.Optional(Type.String()),
            Name: Type.Optional(Type.String({ examples: ['Durand'] })),
            Sex: Type.Optional(Type.Union([Type.Literal('male'), Type.Literal('female')])),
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
        toStandardSchemaV1(
          Type.Object({
            About: Type.Optional(Type.String({ examples: ['<b> Mon premier dossier </b>'] })),
            Comment: Type.Optional(Type.String({ examples: ['pieces company'] })),
            Designation: Type.Optional(Type.String({ examples: ['client pièces détachées'] })),
            End: Type.Optional(Type.String({ examples: ['20190101'] })),
            Home: Type.Optional(Type.Boolean({ examples: ['yes'] })),
            Keywords: Type.Optional(
              Type.Array(Type.String(), { examples: [['paris', 'comptabilité']] }),
            ),
            Level: Type.Optional(
              Type.Union(
                [Type.Literal('confidential'), Type.Literal('regular'), Type.Literal('public')],
                { examples: ['confidential'] },
              ),
            ),
            ProviderNumber: Type.Optional(Type.String({ examples: ['13587449420F'] })),
            Start: Type.Optional(Type.String({ examples: ['20180630'] })),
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
        toStandardSchemaV1(
          Type.Object({
            Status: Type.Optional(
              Type.Union(
                [Type.Literal('waiting'), Type.Literal('ended'), Type.Literal('validated')],
                { examples: ['waiting'] },
              ),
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
        toStandardSchemaV1(
          Type.Object({
            ContractDate: Type.Optional(Type.String({ examples: ['20190202'] })),
            ContractDuration: Type.Optional(Type.String({ examples: ['6 mois'] })),
            ContractualChange: Type.Optional(Type.String({ examples: ['augmentation'] })),
            Position: Type.Optional(Type.String({ examples: ['cadre'] })),
            WageDevelopments: Type.Optional(Type.Number({ examples: [1548.63] })),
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
        toStandardSchemaV1(
          Type.Object({
            Amount: Type.Optional(Type.Number({ examples: [132.63] })),
            DeclarationDate: Type.Optional(Type.String({ examples: ['20160801'] })),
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
        toStandardSchemaV1(
          Type.Object({
            About: Type.Optional(Type.String({ examples: ['<b> Mon premier dossier </b>'] })),
            Comment: Type.Optional(Type.String({ examples: ['pieces company'] })),
            Designation: Type.Optional(Type.String({ examples: ['client pièces détachées'] })),
            End: Type.Optional(Type.String({ examples: ['20190101'] })),
            Home: Type.Optional(Type.Boolean({ examples: ['yes'] })),
            Keywords: Type.Optional(
              Type.Array(Type.String(), { examples: [['paris', 'comptabilité']] }),
            ),
            Level: Type.Optional(
              Type.Union(
                [Type.Literal('confidential'), Type.Literal('regular'), Type.Literal('public')],
                { examples: ['confidential'] },
              ),
            ),
            Periodicity: Type.Optional(
              Type.Union(
                [
                  Type.Literal('monthly'),
                  Type.Literal('quarterly'),
                  Type.Literal('half-yearly'),
                  Type.Literal('annual'),
                  Type.Literal('null'),
                ],
                { examples: ['monthly'] },
              ),
            ),
            Start: Type.Optional(Type.String({ examples: ['20180630'] })),
            Type: Type.Optional(
              Type.Union(
                [Type.Literal('mandatory'), Type.Literal('optional'), Type.Literal('null')],
                { examples: ['mandatory'] },
              ),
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
        toStandardSchemaV1(
          Type.Object({
            Logo: Type.Optional(
              Type.Object({
                Content64Encoded: Type.Optional(Type.String({ examples: ['NIFHAZFA07GA='] })),
                Name: Type.Optional(Type.String({ examples: ['toto.png'] })),
              }),
            ),
            Name: Type.Optional(Type.String({ examples: ['Mon Entreprise'] })),
            TemplateSpaceId: Type.Optional(Type.String({ examples: ['PHAOH8486'] })),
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
        toStandardSchemaV1(
          Type.Object({
            About: Type.Optional(Type.String({ examples: ['<b> Mon premier dossier </b>'] })),
            ArchivalDate: Type.Optional(Type.String({ examples: ['20160203'] })),
            Comment: Type.Optional(Type.String({ examples: ['pieces company'] })),
            Designation: Type.Optional(Type.String({ examples: ['taxes foncières'] })),
            End: Type.Optional(Type.String({ examples: ['20190101'] })),
            Home: Type.Optional(Type.Boolean({ examples: ['yes'] })),
            Keywords: Type.Optional(
              Type.Array(Type.String(), { examples: [['paris', 'comptabilité']] }),
            ),
            Level: Type.Optional(
              Type.Union(
                [Type.Literal('confidential'), Type.Literal('regular'), Type.Literal('public')],
                { examples: ['confidential'] },
              ),
            ),
            Start: Type.Optional(Type.String({ examples: ['20180630'] })),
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
        toStandardSchemaV1(
          Type.Object({
            Begin: Type.Optional(Type.String({ examples: ['20160801'] })),
            CollectedVAT: Type.Optional(Type.Number({ examples: [1548.63] })),
            CreditVAT: Type.Optional(Type.Number({ examples: [400.5] })),
            DeductibleVAT: Type.Optional(Type.Number({ examples: [20.5] })),
            End: Type.Optional(Type.String({ examples: ['20160831'] })),
            ExemptTurnover: Type.Optional(Type.Number({ examples: [132.63] })),
            Number: Type.Optional(Type.String({ examples: ['153126'] })),
            PayableVAT: Type.Optional(Type.Number({ examples: [2000.5] })),
            TaxableTurnover: Type.Optional(Type.Number({ examples: [1352.63] })),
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
        toStandardSchemaV1(
          Type.Union([
            Type.Object({
              Amount: Type.Optional(Type.Number({ examples: [132.63] })),
              DeclarationDate: Type.Optional(Type.String({ examples: ['20160801'] })),
              DocumentId: Type.Optional(Type.String({ examples: ['PBUFBAUBF1531'] })),
              Reference: Type.Optional(Type.String({ examples: ['décla CFE'] })),
            }),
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
              Amount: Type.Optional(Type.Number({ examples: [132.63] })),
              Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
              Code: Type.Optional(Type.String({ examples: ['COD'] })),
              Comment: Type.Optional(Type.String({ examples: ['my document'] })),
              Date: Type.Optional(Type.String({ examples: ['20161203'] })),
              DeclarationDate: Type.Optional(Type.String({ examples: ['20160801'] })),
              File: Type.Optional(
                Type.Object({
                  Content64Encoded: Type.Optional(
                    Type.String({ examples: ['gjgjJ9FJA829H9HA18B'] }),
                  ),
                  Name: Type.Optional(Type.String({ examples: ['MonDocument.pdf'] })),
                }),
              ),
              Reference: Type.Optional(Type.String({ examples: ['décla CFE'] })),
              Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
            }),
          ]),
        ),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        toStandardSchemaV1(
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
            Amount: Type.Optional(Type.Number({ examples: [132.63] })),
            Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
            Code: Type.Optional(Type.String({ examples: ['COD'] })),
            Comment: Type.Optional(Type.String({ examples: ['my document'] })),
            Date: Type.Optional(Type.String({ examples: ['20161203'] })),
            DeclarationDate: Type.Optional(Type.String({ examples: ['20160801'] })),
            File: Type.Optional(Type.String()),
            Reference: Type.Optional(Type.String({ examples: ['décla CFE'] })),
            Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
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
        toStandardSchemaV1(
          Type.Object({
            Groups: Type.Optional(
              Type.Union(
                [Type.Literal('tax'), Type.Literal('wealth management'), Type.Literal('legal')],
                { examples: [['tax', 'legal']] },
              ),
            ),
            Role: Type.Optional(
              Type.Union([Type.Literal('collaborator'), Type.Literal('manager')], {
                examples: ['collaborator'],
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
        toStandardSchemaV1(
          Type.Object({
            Comment: Type.Optional(Type.String({ examples: ['mon compte google'] })),
            Designation: Type.Optional(Type.String({ examples: ['compte google'] })),
            Ident: Type.Optional(Type.String({ examples: ['test'] })),
            Link: Type.Optional(Type.String({ examples: ['www.google.fr'] })),
            Password: Type.Optional(Type.String({ examples: ['azerty'] })),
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
        toStandardSchemaV1(
          Type.Union([
            Type.Object({
              Begin: Type.Optional(Type.String({ examples: ['20160801'] })),
              DocumentId: Type.Optional(Type.String({ examples: ['PBUFBAUBF1531'] })),
              EmployeeContributions: Type.Optional(Type.Number({ examples: [2000.5] })),
              EmployerContributions: Type.Optional(Type.Number({ examples: [400.5] })),
              End: Type.Optional(Type.String({ examples: ['20160831'] })),
              FixedGrossAmount: Type.Optional(Type.Number({ examples: [1352.63] })),
              NetAmount: Type.Optional(Type.Number({ examples: [1005.63] })),
              TotalGrossAmount: Type.Optional(Type.Number({ examples: [1548.63] })),
              Vacation: Type.Optional(Type.Number({ examples: [20.5] })),
              VariableGrossAmount: Type.Optional(Type.Number({ examples: [132.63] })),
            }),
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
              Begin: Type.Optional(Type.String({ examples: ['20160801'] })),
              Code: Type.Optional(Type.String({ examples: ['COD'] })),
              Comment: Type.Optional(Type.String({ examples: ['my document'] })),
              Date: Type.Optional(Type.String({ examples: ['20161203'] })),
              EmployeeContributions: Type.Optional(Type.Number({ examples: [2000.5] })),
              EmployerContributions: Type.Optional(Type.Number({ examples: [400.5] })),
              End: Type.Optional(Type.String({ examples: ['20160831'] })),
              File: Type.Optional(
                Type.Object({
                  Content64Encoded: Type.Optional(
                    Type.String({ examples: ['gjgjJ9FJA829H9HA18B'] }),
                  ),
                  Name: Type.Optional(Type.String({ examples: ['MonDocument.pdf'] })),
                }),
              ),
              FixedGrossAmount: Type.Optional(Type.Number({ examples: [1352.63] })),
              NetAmount: Type.Optional(Type.Number({ examples: [1005.63] })),
              Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
              TotalGrossAmount: Type.Optional(Type.Number({ examples: [1548.63] })),
              Vacation: Type.Optional(Type.Number({ examples: [20.5] })),
              VariableGrossAmount: Type.Optional(Type.Number({ examples: [132.63] })),
            }),
          ]),
        ),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        toStandardSchemaV1(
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
            Begin: Type.Optional(Type.String({ examples: ['20160801'] })),
            Code: Type.Optional(Type.String({ examples: ['COD'] })),
            Comment: Type.Optional(Type.String({ examples: ['my document'] })),
            Date: Type.Optional(Type.String({ examples: ['20161203'] })),
            EmployeeContributions: Type.Optional(Type.Number({ examples: [2000.5] })),
            EmployerContributions: Type.Optional(Type.Number({ examples: [400.5] })),
            End: Type.Optional(Type.String({ examples: ['20160831'] })),
            File: Type.Optional(Type.String()),
            FixedGrossAmount: Type.Optional(Type.Number({ examples: [1352.63] })),
            NetAmount: Type.Optional(Type.Number({ examples: [1005.63] })),
            Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
            TotalGrossAmount: Type.Optional(Type.Number({ examples: [1548.63] })),
            Vacation: Type.Optional(Type.Number({ examples: [20.5] })),
            VariableGrossAmount: Type.Optional(Type.Number({ examples: [132.63] })),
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
        toStandardSchemaV1(
          Type.Array(
            Type.Intersect([
              PaySlipSchema,
              Type.Object({
                File: Type.Optional(
                  Type.Object({
                    Content64Encoded: Type.Optional(
                      Type.String({ examples: ['gjgjJ9FJA829H9HA18B'] }),
                    ),
                    Name: Type.Optional(Type.String({ examples: ['Ma fiche de salaire'] })),
                  }),
                ),
              }),
            ]),
          ),
        ),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Array(
            Type.Intersect([PaySlipSchema, Type.Object({ File: Type.Optional(Type.String()) })]),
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
        toStandardSchemaV1(
          Type.Union([
            Type.Object({
              Begin: Type.Optional(Type.String({ examples: ['20160801'] })),
              DocumentId: Type.Optional(Type.String({ examples: ['PBUFBAUBF1531'] })),
              EmployeeContributions: Type.Optional(Type.Number({ examples: [1352.63] })),
              EmployerContributions: Type.Optional(Type.Number({ examples: [132.63] })),
              End: Type.Optional(Type.String({ examples: ['20160831'] })),
              NetAmount: Type.Optional(Type.Number({ examples: [1005.63] })),
              TotalGrossAmount: Type.Optional(Type.Number({ examples: [1548.63] })),
            }),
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
              Begin: Type.Optional(Type.String({ examples: ['20160801'] })),
              Code: Type.Optional(Type.String({ examples: ['COD'] })),
              Comment: Type.Optional(Type.String({ examples: ['my document'] })),
              Date: Type.Optional(Type.String({ examples: ['20161203'] })),
              EmployeeContributions: Type.Optional(Type.Number({ examples: [1352.63] })),
              EmployerContributions: Type.Optional(Type.Number({ examples: [132.63] })),
              End: Type.Optional(Type.String({ examples: ['20160831'] })),
              File: Type.Optional(
                Type.Object({
                  Content64Encoded: Type.Optional(
                    Type.String({ examples: ['gjgjJ9FJA829H9HA18B'] }),
                  ),
                  Name: Type.Optional(Type.String({ examples: ['MonDocument.pdf'] })),
                }),
              ),
              NetAmount: Type.Optional(Type.Number({ examples: [1005.63] })),
              Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
              TotalGrossAmount: Type.Optional(Type.Number({ examples: [1548.63] })),
            }),
          ]),
        ),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        toStandardSchemaV1(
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
            Begin: Type.Optional(Type.String({ examples: ['20160801'] })),
            Code: Type.Optional(Type.String({ examples: ['COD'] })),
            Comment: Type.Optional(Type.String({ examples: ['my document'] })),
            Date: Type.Optional(Type.String({ examples: ['20161203'] })),
            EmployeeContributions: Type.Optional(Type.Number({ examples: [1352.63] })),
            EmployerContributions: Type.Optional(Type.Number({ examples: [132.63] })),
            End: Type.Optional(Type.String({ examples: ['20160831'] })),
            File: Type.Optional(Type.String()),
            NetAmount: Type.Optional(Type.Number({ examples: [1005.63] })),
            Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
            TotalGrossAmount: Type.Optional(Type.Number({ examples: [1548.63] })),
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
        toStandardSchemaV1(
          Type.Object({
            Address: Type.Optional(
              Type.Object({
                City: Type.Optional(Type.String({ examples: ['Paris'] })),
                Complement: Type.Optional(Type.String({ examples: ['batiment A'] })),
                Country: Type.Optional(Type.String({ examples: ['France'] })),
                Street: Type.Optional(Type.String({ examples: ['2, rue du chateau'] })),
                ZipCode: Type.Optional(Type.String({ examples: ['75001'] })),
              }),
            ),
            ArchivalDate: Type.Optional(Type.String({ examples: ['20160203'] })),
            Birth: Type.Optional(
              Type.Object({
                Date: Type.Optional(Type.Integer({ examples: [19671231] })),
                Place: Type.Optional(Type.String({ examples: ['Lille'] })),
              }),
            ),
            Comment: Type.Optional(Type.String({ examples: ['my brother'] })),
            Email: Type.Optional(Type.String({ examples: ['bertrand@monmail.com'] })),
            FirstName: Type.Optional(Type.String({ examples: ['Bertrand'] })),
            Mobile: Type.Optional(Type.String({ examples: ['+33606060606'] })),
            Name: Type.Optional(Type.String({ examples: ['Dupond'] })),
            Sex: Type.Optional(
              Type.Union([Type.Literal('male'), Type.Literal('female')], { examples: ['male'] }),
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
        toStandardSchemaV1(
          Type.Object({
            About: Type.Optional(Type.String({ examples: ['<b> Mon premier dossier </b>'] })),
            ArchivalDate: Type.Optional(Type.String({ examples: ['20160203'] })),
            Designation: Type.Optional(Type.String({ examples: ['My Portfolio'] })),
            Home: Type.Optional(Type.Boolean({ examples: ['yes'] })),
            Keywords: Type.Optional(
              Type.Array(Type.String(), { examples: [['paris', 'comptabilité']] }),
            ),
            Level: Type.Optional(
              Type.Union(
                [Type.Literal('confidential'), Type.Literal('regular'), Type.Literal('public')],
                { examples: ['confidential'] },
              ),
            ),
            Name: Type.Optional(Type.String({ examples: ['Dupond'] })),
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
        toStandardSchemaV1(
          Type.Object({
            About: Type.Optional(Type.String({ examples: ['<b> Mon premier dossier </b>'] })),
            Brand: Type.Optional(Type.String({ examples: ['Renault'] })),
            Comment: Type.Optional(Type.String({ examples: ['Peugeot Lyon'] })),
            CompanyTax: Type.Optional(Type.Boolean({ examples: [true] })),
            DateIn: Type.Optional(Type.String({ examples: ['20201802'] })),
            DateOut: Type.Optional(Type.String({ examples: ['20201802'] })),
            Designation: Type.Optional(Type.String({ examples: ['peugeot siège'] })),
            Home: Type.Optional(Type.Boolean({ examples: ['yes'] })),
            Keywords: Type.Optional(Type.Array(Type.String(), { examples: [['paris', 'clio']] })),
            Level: Type.Optional(
              Type.Union(
                [Type.Literal('confidential'), Type.Literal('regular'), Type.Literal('public')],
                { examples: ['confidential'] },
              ),
            ),
            Model: Type.Optional(Type.String({ examples: ['Clio'] })),
            RegistrationDate: Type.Optional(Type.String({ examples: ['20181231'] })),
            RegistrationNumber: Type.Optional(Type.String({ examples: ['AA001AA'] })),
            Type: Type.Optional(Type.String({ examples: ['car'] })),
            Value: Type.Optional(Type.Number({ examples: [1500.23] })),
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
        toStandardSchemaV1(
          Type.Object({
            Birth: Type.Optional(
              Type.Object({
                City: Type.Optional(Type.String({ examples: ['Créteil'] })),
                Country: Type.Optional(Type.String({ examples: ['FR'] })),
                Date: Type.Optional(Type.String({ examples: ['19800101'] })),
                ZipCode: Type.Optional(Type.String({ examples: ['94000'] })),
              }),
            ),
            BirthName: Type.Optional(Type.String({ examples: ['Dupond'] })),
            Email: Type.Optional(Type.String({ examples: ['paule@durand.fr'] })),
            FirstName: Type.Optional(Type.String({ examples: ['Paule'] })),
            IDFile: Type.Optional(
              Type.Object({
                Content64Encoded: Type.Optional(Type.String({ examples: ['PIHFPAH20FBIA='] })),
                Name: Type.Optional(Type.String({ examples: ['id.png'] })),
              }),
            ),
            Name: Type.Optional(Type.String({ examples: ['Durand'] })),
            Sex: Type.Optional(Type.Union([Type.Literal('male'), Type.Literal('female')])),
          }),
        ),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            Birth: Type.Optional(
              Type.Object({
                City: Type.Optional(Type.String({ examples: ['Créteil'] })),
                Country: Type.Optional(Type.String({ examples: ['France'] })),
                Date: Type.Optional(Type.String({ examples: ['19800101'] })),
                ZipCode: Type.Optional(Type.String({ examples: ['94000'] })),
              }),
            ),
            BirthName: Type.Optional(Type.String({ examples: ['Dupond'] })),
            Email: Type.Optional(Type.String({ examples: ['paule@durand.fr'] })),
            FirstName: Type.Optional(Type.String({ examples: ['Paule'] })),
            IDFile: Type.Optional(Type.String()),
            Name: Type.Optional(Type.String({ examples: ['Durand'] })),
            Sex: Type.Optional(Type.Union([Type.Literal('male'), Type.Literal('female')])),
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
        toStandardSchemaV1(
          Type.Object({
            About: Type.Optional(Type.String({ examples: ['<b> Mon premier dossier </b>'] })),
            Comment: Type.Optional(Type.String({ examples: ['pieces company'] })),
            Designation: Type.Optional(Type.String({ examples: ['client pièces détachées'] })),
            End: Type.Optional(Type.String({ examples: ['20190101'] })),
            Home: Type.Optional(Type.Boolean({ examples: ['yes'] })),
            Keywords: Type.Optional(
              Type.Array(Type.String(), { examples: [['paris', 'comptabilité']] }),
            ),
            Level: Type.Optional(
              Type.Union(
                [Type.Literal('confidential'), Type.Literal('regular'), Type.Literal('public')],
                { examples: ['confidential'] },
              ),
            ),
            ProviderNumber: Type.Optional(Type.String({ examples: ['13587449420F'] })),
            Start: Type.Optional(Type.String({ examples: ['20180630'] })),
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
        toStandardSchemaV1(
          Type.Object({
            Code: Type.Optional(Type.String({ examples: ['OJFOA'] })),
            Secret: Type.Optional(Type.String({ examples: [123456] })),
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
        toStandardSchemaV1(
          Type.Object({
            File: Type.Optional(
              Type.Object({
                Content64Encoded: Type.Optional(Type.String({ examples: ['gjgjJ9FJA829H9HA18B'] })),
                Name: Type.Optional(Type.String({ examples: ['MonDocument.pdf'] })),
              }),
            ),
          }),
        ),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            File: Type.Optional(Type.String()),
            Name: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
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
        toStandardSchemaV1(
          Type.Object({
            Contact: Type.Optional(Type.String({ examples: ['Dupond'] })),
            Message: Type.Optional(
              Type.String({
                examples: ["<p> Bienvenue dans l'espace de l'envtreprise SOCIETE </p>"],
              }),
            ),
            Signature: Type.Optional(Type.String({ examples: ['cordialement'] })),
            Subject: Type.Optional(Type.String({ examples: ['invitation sur le coffre'] })),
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
        toStandardSchemaV1(
          Type.Union([
            Type.Object({
              ContractDate: Type.Optional(Type.String({ examples: ['20190202'] })),
              ContractDuration: Type.Optional(Type.String({ examples: ['6 mois'] })),
              ContractualChange: Type.Optional(Type.String({ examples: ['augmentation'] })),
              DocumentId: Type.Optional(Type.String({ examples: ['PBUFBAUBF1531'] })),
              Position: Type.Optional(Type.String({ examples: ['cadre'] })),
              WageDevelopments: Type.Optional(Type.Number({ examples: [1548.63] })),
            }),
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
              ContractDate: Type.Optional(Type.String({ examples: ['20190202'] })),
              ContractDuration: Type.Optional(Type.String({ examples: ['6 mois'] })),
              ContractualChange: Type.Optional(Type.String({ examples: ['augmentation'] })),
              Date: Type.Optional(Type.String({ examples: ['20161203'] })),
              File: Type.Optional(
                Type.Object({
                  Content64Encoded: Type.Optional(
                    Type.String({ examples: ['gjgjJ9FJA829H9HA18B'] }),
                  ),
                  Name: Type.Optional(Type.String({ examples: ['MonDocument.pdf'] })),
                }),
              ),
              Position: Type.Optional(Type.String({ examples: ['cadre'] })),
              Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
              WageDevelopments: Type.Optional(Type.Number({ examples: [1548.63] })),
            }),
          ]),
        ),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        toStandardSchemaV1(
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
            ContractDate: Type.Optional(Type.String({ examples: ['20190202'] })),
            ContractDuration: Type.Optional(Type.String({ examples: ['6 mois'] })),
            ContractualChange: Type.Optional(Type.String({ examples: ['augmentation'] })),
            Date: Type.Optional(Type.String({ examples: ['20161203'] })),
            File: Type.Optional(Type.String()),
            Position: Type.Optional(Type.String({ examples: ['cadre'] })),
            Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
            WageDevelopments: Type.Optional(Type.Number({ examples: [1548.63] })),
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
        toStandardSchemaV1(
          Type.Union([
            Type.Object({
              Amount: Type.Optional(Type.Number({ examples: [132.63] })),
              DeclarationDate: Type.Optional(Type.String({ examples: ['20160801'] })),
              DocumentId: Type.Optional(Type.String({ examples: ['PBUFBAUBF1531'] })),
            }),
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
              Amount: Type.Optional(Type.Number({ examples: [132.63] })),
              Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
              Code: Type.Optional(Type.String({ examples: ['COD'] })),
              Comment: Type.Optional(Type.String({ examples: ['my document'] })),
              Date: Type.Optional(Type.String({ examples: ['20161203'] })),
              DeclarationDate: Type.Optional(Type.String({ examples: ['20160801'] })),
              File: Type.Optional(
                Type.Object({
                  Content64Encoded: Type.Optional(
                    Type.String({ examples: ['gjgjJ9FJA829H9HA18B'] }),
                  ),
                  Name: Type.Optional(Type.String({ examples: ['MonDocument.pdf'] })),
                }),
              ),
              Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
            }),
          ]),
        ),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        toStandardSchemaV1(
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
            Amount: Type.Optional(Type.Number({ examples: [132.63] })),
            Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
            Code: Type.Optional(Type.String({ examples: ['COD'] })),
            Comment: Type.Optional(Type.String({ examples: ['my document'] })),
            Date: Type.Optional(Type.String({ examples: ['20161203'] })),
            DeclarationDate: Type.Optional(Type.String({ examples: ['20160801'] })),
            File: Type.Optional(Type.String()),
            Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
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
        toStandardSchemaV1(
          Type.Object({
            About: Type.Optional(Type.String({ examples: ['<b> Mon premier dossier </b>'] })),
            Comment: Type.Optional(Type.String({ examples: ['pieces company'] })),
            Designation: Type.Optional(Type.String({ examples: ['client pièces détachées'] })),
            End: Type.Optional(Type.String({ examples: ['20190101'] })),
            Home: Type.Optional(Type.Boolean({ examples: ['yes'] })),
            Keywords: Type.Optional(
              Type.Array(Type.String(), { examples: [['paris', 'comptabilité']] }),
            ),
            Level: Type.Optional(
              Type.Union(
                [Type.Literal('confidential'), Type.Literal('regular'), Type.Literal('public')],
                { examples: ['confidential'] },
              ),
            ),
            Periodicity: Type.Optional(
              Type.Union(
                [
                  Type.Literal('monthly'),
                  Type.Literal('quarterly'),
                  Type.Literal('half-yearly'),
                  Type.Literal('annual'),
                  Type.Literal('null'),
                ],
                { examples: ['monthly'] },
              ),
            ),
            Start: Type.Optional(Type.String({ examples: ['20180630'] })),
            Type: Type.Optional(
              Type.Union(
                [Type.Literal('mandatory'), Type.Literal('optional'), Type.Literal('null')],
                { examples: ['mandatory'] },
              ),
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
        toStandardSchemaV1(
          Type.Object({
            LegalStatut: Type.Optional(Type.String({ examples: ['SA'] })),
            Logo: Type.Optional(
              Type.Object({
                Content64Encoded: Type.Optional(Type.String({ examples: ['NIFHAZFA07GA='] })),
                Name: Type.Optional(Type.String({ examples: ['toto.png'] })),
              }),
            ),
            Name: Type.Optional(Type.String({ examples: ['Mon Entreprise'] })),
            RegistrationNumber: Type.Optional(Type.String({ examples: [5146486846] })),
            TemplateSpaceId: Type.Optional(Type.String({ examples: ['PKOJOFOFKAOKF'] })),
            Type: Type.Optional(
              Type.Union(
                [Type.Literal('enterprise'), Type.Literal('company'), Type.Literal('association')],
                { examples: ['company'] },
              ),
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
        toStandardSchemaV1(
          Type.Object({
            Code: Type.Optional(Type.String({ examples: ['COD'] })),
            Comment: Type.Optional(Type.String({ examples: ['my first code'] })),
            Label: Type.Optional(Type.String({ examples: ['code 1'] })),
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
        toStandardSchemaV1(
          Type.Object({
            About: Type.Optional(Type.String({ examples: ['<b> Mon premier dossier </b>'] })),
            Comment: Type.Optional(Type.String({ examples: ['ogm of the company'] })),
            Designation: Type.Optional(Type.String({ examples: ['année 2019'] })),
            End: Type.Optional(Type.String({ examples: ['20181231'] })),
            Home: Type.Optional(Type.Boolean({ examples: ['yes'] })),
            Keywords: Type.Optional(
              Type.Array(Type.String(), { examples: [['paris', 'comptabilité']] }),
            ),
            Level: Type.Optional(
              Type.Union(
                [Type.Literal('confidential'), Type.Literal('regular'), Type.Literal('public')],
                { examples: ['confidential'] },
              ),
            ),
            Start: Type.Optional(Type.String({ examples: ['20180101'] })),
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
        toStandardSchemaV1(
          Type.Union([
            Type.Object({
              Begin: Type.Optional(Type.String({ examples: ['20160801'] })),
              CollectedVAT: Type.Optional(Type.Number({ examples: [1548.63] })),
              CreditVAT: Type.Optional(Type.Number({ examples: [400.5] })),
              DeductibleVAT: Type.Optional(Type.Number({ examples: [20.5] })),
              DocumentId: Type.Optional(Type.String({ examples: ['PBUFBAUBF1531'] })),
              End: Type.Optional(Type.String({ examples: ['20160831'] })),
              ExemptTurnover: Type.Optional(Type.Number({ examples: [132.63] })),
              Number: Type.Optional(Type.String({ examples: ['153126'] })),
              PayableVAT: Type.Optional(Type.Number({ examples: [2000.5] })),
              TaxableTurnover: Type.Optional(Type.Number({ examples: [1352.63] })),
            }),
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
              Begin: Type.Optional(Type.String({ examples: ['20160801'] })),
              Code: Type.Optional(Type.String({ examples: ['COD'] })),
              CollectedVAT: Type.Optional(Type.Number({ examples: [1548.63] })),
              Comment: Type.Optional(Type.String({ examples: ['my document'] })),
              CreditVAT: Type.Optional(Type.Number({ examples: [400.5] })),
              Date: Type.Optional(Type.String({ examples: ['20161203'] })),
              DeductibleVAT: Type.Optional(Type.Number({ examples: [20.5] })),
              End: Type.Optional(Type.String({ examples: ['20160831'] })),
              ExemptTurnover: Type.Optional(Type.Number({ examples: [132.63] })),
              File: Type.Optional(
                Type.Object({
                  Content64Encoded: Type.Optional(
                    Type.String({ examples: ['gjgjJ9FJA829H9HA18B'] }),
                  ),
                  Name: Type.Optional(Type.String({ examples: ['MonDocument.pdf'] })),
                }),
              ),
              Number: Type.Optional(Type.String({ examples: ['153126'] })),
              PayableVAT: Type.Optional(Type.Number({ examples: [2000.5] })),
              TaxableTurnover: Type.Optional(Type.Number({ examples: [1352.63] })),
              Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
            }),
          ]),
        ),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        toStandardSchemaV1(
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
            Begin: Type.Optional(Type.String({ examples: ['20160801'] })),
            Code: Type.Optional(Type.String({ examples: ['COD'] })),
            CollectedVAT: Type.Optional(Type.Number({ examples: [1548.63] })),
            Comment: Type.Optional(Type.String({ examples: ['my document'] })),
            CreditVAT: Type.Optional(Type.Number({ examples: [400.5] })),
            Date: Type.Optional(Type.String({ examples: ['20161203'] })),
            DeductibleVAT: Type.Optional(Type.Number({ examples: [20.5] })),
            End: Type.Optional(Type.String({ examples: ['20160831'] })),
            ExemptTurnover: Type.Optional(Type.Number({ examples: [132.63] })),
            File: Type.Optional(Type.String()),
            Number: Type.Optional(Type.String({ examples: ['153126'] })),
            PayableVAT: Type.Optional(Type.Number({ examples: [2000.5] })),
            TaxableTurnover: Type.Optional(Type.Number({ examples: [1352.63] })),
            Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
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
        toStandardSchemaV1(
          Type.Object({
            Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
            Code: Type.Optional(Type.String({ examples: ['COD'] })),
            Comment: Type.Optional(Type.String({ examples: ['my document'] })),
            Date: Type.Optional(Type.String({ examples: ['20161203'] })),
            File: Type.Optional(
              Type.Object({
                Content64Encoded: Type.Optional(Type.String({ examples: ['gjgjJ9FJA829H9HA18B'] })),
                Name: Type.Optional(Type.String({ examples: ['MonDocument.pdf'] })),
              }),
            ),
            Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
          }),
        ),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
            Code: Type.Optional(Type.String({ examples: ['COD'] })),
            Comment: Type.Optional(Type.String({ examples: ['my document'] })),
            Date: Type.Optional(Type.String({ examples: ['20161203'] })),
            File: Type.Optional(Type.String()),
            Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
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
        toStandardSchemaV1(
          Type.Object({
            DocumentId: Type.Optional(Type.Array(Type.String({ examples: ['POFA872498'] }))),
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
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(AccountingSchema))) },
  },
  description: 'A list of accountings document of the folder',
}
export const AccountingYearResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Array(
            Type.Intersect([
              AccountingYearSchema,
              Type.Object({ Id: Type.Optional(Type.String({ examples: ['P45IHFA'] })) }),
            ]),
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
        toStandardSchemaV1(
          Type.Array(
            Type.Object({
              AccountingDate: Type.Optional(Type.String({ examples: ['20181123'] })),
              AccountingDocumentId: Type.Optional(Type.String({ examples: ['P0I4UIBH91'] })),
              Class: Type.Optional(Type.String({ examples: ['invoice'] })),
              Code: Type.Optional(Type.String({ examples: ['delivered'] })),
              DeliveryDate: Type.Optional(Type.String({ examples: ['20181123082356'] })),
              Id: Type.Optional(Type.String({ examples: ['PJDAKAZ9299'] })),
              Number: Type.Optional(Type.Integer({ examples: [12] })),
              TargetFolder: Type.Optional(
                Type.Object({
                  Id: Type.Optional(Type.String({ examples: ['P90742HB'] })),
                  Name: Type.Optional(Type.String({ examples: ['Exercice clos le'] })),
                }),
              ),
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
              YearMonth: Type.Optional(Type.String({ examples: ['201811'] })),
            }),
          ),
        ),
      ),
    },
  },
  description: 'A list of accountings document (journal)',
}
export const BankResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(BankSchema))) } },
  description: 'A list of bank folders',
}
export const BankStatementResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(BankStatementSchema))) },
  },
  description: 'A list of bank statements of the folder bank',
}
export const BusinessGroupResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(BusinessGroupSchema))) },
  },
  description: 'A list of groups',
}
export const CollectiveDecisionResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Array(
            Type.Intersect([
              CollectiveDecisionSchema,
              Type.Object({ Id: Type.Optional(Type.String({ examples: ['P45IHFA'] })) }),
            ]),
          ),
        ),
      ),
    },
  },
  description: 'A list of collective decisions',
}
export const CompanyEntityResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(CompanyEntitySchema))) },
  },
  description: 'A list of company entities',
}
export const ContractResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(ContractSchema))) },
  },
  description: 'A list of contracts folders',
}
export const ContractingCustomerResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Array(
            Type.Intersect([
              CustomerSchema,
              Type.Object({
                Contracting: Type.Optional(
                  Type.Object({
                    Id: Type.Optional(Type.String({ examples: ['P12345'] })),
                    Type: Type.Optional(Type.String({ examples: ['Person'] })),
                  }),
                ),
              }),
            ]),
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
        toStandardSchemaV1(
          Type.Array(
            Type.Object({
              Class: Type.Optional(
                Type.Union([Type.Literal('CompanyEntity'), Type.Literal('Person')], {
                  examples: ['Person'],
                }),
              ),
              Id: Type.Optional(Type.String({ examples: ['P12345'] })),
              Role: Type.Optional(Type.String({ examples: ['employee'] })),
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
        toStandardSchemaV1(
          Type.Object({ SpaceId: Type.Optional(Type.String({ examples: ['P12345'] })) }),
        ),
      ),
    },
  },
  description: 'Id of contracting space',
}
export const ContractualRelationshipResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Array(ContractualRelationshipSchema))),
    },
  },
  description: 'A list of other contract folders',
}
export const ContractualDocumentResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Array(ContractualDocumentSchema))),
    },
  },
  description: 'A list of documents of the folder',
}
export const CorporateTaxDeclarationResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Array(CorporateTaxDeclarationSchema))),
    },
  },
  description: 'A list of Corporate Tax declarations',
}
export const CurrentDocumentResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
            Class: Type.Optional(Type.Array(Type.String({ examples: [['Contract', 'Invoice']] }))),
            Code: Type.Optional(Type.String({ examples: ['COD'] })),
            Comment: Type.Optional(Type.String({ examples: ['my document'] })),
            Date: Type.Optional(Type.String({ examples: ['20161203'] })),
            Extension: Type.Optional(Type.String({ examples: ['png'] })),
            Id: Type.Optional(Type.String({ examples: ['P45IHFA'] })),
            Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
          }),
        ),
      ),
    },
  },
  description: 'current version of the document',
}
export const CustomerResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(CustomerSchema))) },
  },
  description: 'A list of customer folders',
}
export const DeliveriesJournalResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Array(
            Type.Object({
              Author: Type.Optional(Type.String({ examples: ['Dupond'] })),
              Class: Type.Optional(Type.String({ examples: ['invoice'] })),
              DeleteDate: Type.Optional(Type.String({ examples: ['20220223'] })),
              DeliveryDate: Type.Optional(Type.String({ examples: ['20181123082356'] })),
              Id: Type.Optional(Type.String({ examples: ['PJDAKAZ9299'] })),
              Number: Type.Optional(Type.Integer({ examples: [12] })),
              TargetFolder: Type.Optional(
                Type.Object({
                  Id: Type.Optional(Type.String({ examples: ['P90742HB'] })),
                  Name: Type.Optional(Type.String({ examples: ['Exercice clos le'] })),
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
        toStandardSchemaV1(
          Type.Array(
            Type.Object({
              Address: Type.Optional(
                Type.Object({
                  City: Type.Optional(Type.String({ examples: ['Paris'] })),
                  Complement: Type.Optional(Type.String({ examples: ['batiment A'] })),
                  Country: Type.Optional(Type.String({ examples: ['France'] })),
                  Street: Type.Optional(Type.String({ examples: ['2, rue du chateau'] })),
                  ZipCode: Type.Optional(Type.String({ examples: ['75001'] })),
                }),
              ),
              Designation: Type.Optional(Type.String({ examples: ['Office'] })),
              Email: Type.Optional(
                Type.Array(Type.String({ examples: [['bertrand@monmail.com']] })),
              ),
              Phone: Type.Optional(Type.Array(Type.String({ examples: [['+33606060606']] }))),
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
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(DocumentSchema))) },
  },
  description: 'A list of documents of the folder',
}
export const DocumentDataResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Array(
            Type.Intersect([
              DocumentSchema,
              Type.Object({ Extend: Type.Optional(Type.Object({})) }),
            ]),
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
        toStandardSchemaV1(
          Type.Array(
            Type.Object({
              Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
              Code: Type.Optional(Type.String({ examples: ['COD'] })),
              Comment: Type.Optional(Type.String({ examples: ['my document'] })),
              Date: Type.Optional(Type.String({ examples: ['20161203'] })),
              Extension: Type.Optional(Type.String({ examples: ['pdf'] })),
              Folders: Type.Optional(
                Type.Array(
                  Type.Object({
                    Id: Type.Optional(Type.String({ examples: ['PHFIHA393'] })),
                    Name: Type.Optional(Type.String({ examples: ['My Folder'] })),
                  }),
                ),
              ),
              Id: Type.Optional(Type.String({ examples: ['P45IHFA'] })),
              Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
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
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(EmployeeSchema))) },
  },
  description: 'A list of employees folders',
}
export const EmployerResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(EmployerSchema))) },
  },
  description: 'A list of employers folders',
}
export const ExpenseProofResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(ExpenseProofSchema))) },
  },
  description:
    'A list of expense proof of the folder (if the folder is social the PersonId is also returned)',
}
export const ExpenseReportResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(ExpenseReportSchema))) },
  },
  description:
    'A list of expense reports of the folder (if the folder is social the PersonId is also returned)',
}
export const FolderResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(FolderSchema))) },
  },
  description: 'A list of folders',
}
export const FollowUpResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(FollowUpSchema)) } },
  description: 'the folder of a person',
}
export const GroupResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(GroupSchema))) },
  },
  description: 'A list of groups',
}
export const InsuranceResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(InsuranceSchema))) },
  },
  description: 'A list of insurance folders',
}
export const InvoiceResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(InvoiceSchema))) },
  },
  description:
    'A list of invoices of the folder  (if the folder is the root folder (Customers of Providers) the FolderId, the Designation and the Contracting  of the contract are also returned)',
}
export const LegalEntityFollowResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            Class: Type.Optional(
              Type.Union([Type.Literal('CompanyEntity'), Type.Literal('Person')], {
                examples: ['Person'],
              }),
            ),
            Id: Type.Optional(Type.String({ examples: ['P12345'] })),
          }),
        ),
      ),
    },
  },
  description: 'legal entity of the folder',
}
export const LoanResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(LoanSchema))) } },
  description: 'A list of loan folders',
}
export const LogsResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({ Enabled: Type.Optional(Type.Boolean({ examples: [true] })) }),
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
        toStandardSchemaV1(
          Type.Object({
            PageNb: Type.Optional(Type.Number({ examples: [2] })),
            Price: Type.Optional(Type.String({ examples: ['1.37'] })),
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
        toStandardSchemaV1(
          Type.Object({
            Folders: Type.Optional(
              Type.Array(
                Type.Object({
                  Id: Type.Optional(Type.String({ examples: ['PIHDOIAH81'] })),
                  Name: Type.Optional(Type.String({ examples: ['My Folder'] })),
                }),
              ),
            ),
            Workbooks: Type.Optional(Type.Array(Type.String({ examples: ['customer'] }))),
          }),
        ),
      ),
    },
  },
  description: 'menus of the hub',
}
export const MessageResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(MessageSchema))) },
  },
  description: 'A list of messages',
}
export const NSDResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Array(
            Type.Intersect([
              PayrollSchema,
              Type.Object({ PayrollId: Type.Optional(Type.String({ examples: ['PJOFAP2089'] })) }),
            ]),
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
      schema: resolver(toStandardSchemaV1(Type.Intersect([AccessSchema, FolderSchema]))),
    },
  },
  description: 'An access to a folder',
}
export const OneAccessDocumentResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            Access: Type.Optional(
              Type.Array(
                Type.Object({
                  DownloadedOn: Type.Optional(Type.String({ examples: ['20210205'] })),
                  FirstName: Type.Optional(Type.String({ examples: ['Martin'] })),
                  Name: Type.Optional(Type.String({ examples: ['Dupond'] })),
                  SeenOn: Type.Optional(Type.String({ examples: ['20180201'] })),
                }),
              ),
            ),
            Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
            Class: Type.Optional(Type.Array(Type.String({ examples: [['Contract', 'Invoice']] }))),
            Code: Type.Optional(Type.String({ examples: ['COD'] })),
            Comment: Type.Optional(Type.String({ examples: ['my document'] })),
            Date: Type.Optional(Type.String({ examples: ['20161203'] })),
            Extension: Type.Optional(Type.String({ examples: ['png'] })),
            Id: Type.Optional(Type.String({ examples: ['P45IHFA'] })),
            Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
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
        toStandardSchemaV1(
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
                YearMonth: Type.Optional(Type.String({ examples: [201802] })),
              }),
            ),
            Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
            Class: Type.Optional(Type.Array(Type.String({ examples: [['Contract', 'Invoice']] }))),
            Code: Type.Optional(Type.String({ examples: ['COD'] })),
            Comment: Type.Optional(Type.String({ examples: ['my document'] })),
            Date: Type.Optional(Type.String({ examples: ['20161203'] })),
            Extension: Type.Optional(Type.String({ examples: ['png'] })),
            Id: Type.Optional(Type.String({ examples: ['P45IHFA'] })),
            Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
          }),
        ),
      ),
    },
  },
  description: 'document with accounting property',
}
export const OneBankResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(BankSchema)) } },
  description: 'A bank folder',
}
export const OneBusinessGroupResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Intersect([
            BusinessGroupSchema,
            Type.Object({ Id: Type.Optional(Type.String({ examples: ['P45IHFA'] })) }),
            Type.Object({
              ModificationDate: Type.Optional(Type.String({ examples: ['20190325125042'] })),
            }),
          ]),
        ),
      ),
    },
  },
  description: 'A group',
}
export const OneCompanyEntityResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(CompanyEntitySchema)) } },
  description: 'A company entity',
}
export const OneContractualRelationshipResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ContractualRelationshipSchema)) },
  },
  description: 'A contractual relationship folder',
}
export const OneCustomerResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Intersect([
            CustomerSchema,
            Type.Object({
              Actors: Type.Optional(
                Type.Array(
                  Type.Object({
                    Active: Type.Optional(Type.String({ examples: ['no'] })),
                    IsAdmin: Type.Optional(Type.String({ examples: ['yes'] })),
                    MemberId: Type.Optional(Type.String({ examples: ['P12345'] })),
                    Name: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
                    Role: Type.Optional(Type.String({ examples: ['collaborator'] })),
                  }),
                ),
              ),
              ClientSpaceId: Type.Optional(Type.String({ examples: ['PDHIADHIA'] })),
              PortfolioId: Type.Optional(Type.String({ examples: ['PJFAIOJFR'] })),
              SecondaryPortfolioIds: Type.Optional(
                Type.Array(Type.String({ examples: ['PJFAIOJFR'] })),
              ),
            }),
          ]),
        ),
      ),
    },
  },
  description: 'A customer folder',
}
export const OneDocumentResponse = {
  content: {
    '*/*': {
      schema: resolver(toStandardSchemaV1(Type.Object({ File: Type.Optional(Type.String()) }))),
    },
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
            Class: Type.Optional(
              Type.Array(Type.String(), { examples: [['Contract', 'Invoice']] }),
            ),
            Code: Type.Optional(Type.String({ examples: ['COD'] })),
            Comment: Type.Optional(Type.String({ examples: ['my document'] })),
            Date: Type.Optional(Type.String({ examples: ['20161203'] })),
            Extension: Type.Optional(Type.String({ examples: ['png'] })),
            File: Type.Optional(
              Type.Object({
                Content64Encoded: Type.Optional(Type.String({ examples: ['JFOJAOJF='] })),
              }),
            ),
            Id: Type.Optional(Type.String({ examples: ['P45IHFA'] })),
            Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
          }),
        ),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            DTO: Type.Optional(
              Type.Object({
                Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
                Class: Type.Optional(
                  Type.Array(Type.String({ examples: [['Contract', 'Invoice']] })),
                ),
                Code: Type.Optional(Type.String({ examples: ['COD'] })),
                Comment: Type.Optional(Type.String({ examples: ['my document'] })),
                Date: Type.Optional(Type.String({ examples: ['20161203'] })),
                Extension: Type.Optional(Type.String({ examples: ['png'] })),
                Id: Type.Optional(Type.String({ examples: ['P45IHFA'] })),
                Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
              }),
            ),
            File: Type.Optional(Type.String()),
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
        toStandardSchemaV1(
          Type.Object({
            Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
            Class: Type.Optional(Type.Array(Type.String({ examples: [['Contract', 'Invoice']] }))),
            Code: Type.Optional(Type.String({ examples: ['COD'] })),
            Comment: Type.Optional(Type.String({ examples: ['my document'] })),
            Date: Type.Optional(Type.String({ examples: ['20161203'] })),
            Extension: Type.Optional(Type.String({ examples: ['png'] })),
            FolderDate: Type.Optional(Type.String({ examples: ['20161203'] })),
            Folders: Type.Optional(
              Type.Array(
                Type.Object({
                  Id: Type.Optional(Type.String({ examples: ['PHFIHA393'] })),
                  Name: Type.Optional(Type.String({ examples: ['My Folder'] })),
                }),
              ),
            ),
            Id: Type.Optional(Type.String({ examples: ['P45IHFA'] })),
            Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
          }),
        ),
      ),
    },
  },
  description: 'document with folders',
}
export const OneEmployeeResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(EmployeeSchema)) } },
  description: 'An employee folder',
}
export const OneFolderResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Intersect([
            FolderSchema,
            Type.Object({ Id: Type.Optional(Type.String({ examples: ['T45IHFA'] })) }),
            Type.Object({
              ModificationDate: Type.Optional(Type.String({ examples: ['20190325125042'] })),
            }),
          ]),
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
        toStandardSchemaV1(
          Type.Intersect([
            GroupSchema,
            Type.Object({
              Accesses: Type.Optional(
                Type.Object({
                  Id: Type.Optional(Type.String({ examples: ['PAHIA1564165'] })),
                  Name: Type.Optional(Type.String({ examples: ['Social'] })),
                  Right: Type.Optional(
                    Type.Union([Type.Literal('read'), Type.Literal('write')], {
                      examples: ['read'],
                    }),
                  ),
                }),
              ),
              Persons: Type.Optional(
                Type.Object({
                  MemberId: Type.Optional(Type.String({ examples: ['PAHIA1564165'] })),
                }),
              ),
            }),
          ]),
        ),
      ),
    },
  },
  description: 'A company entity',
}
export const OneInsuranceResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(InsuranceSchema)) } },
  description: 'An insurance folder',
}
export const OneLegalResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(LegalSchema)) } },
  description: 'Legal informations of a space',
}
export const OneLoanResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(LoanSchema)) } },
  description: 'A loan folder',
}
export const OneMessageResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Intersect([
            MessageSchema,
            Type.Object({ Id: Type.Optional(Type.String({ examples: ['T45IHFA'] })) }),
            Type.Object({
              ModificationDate: Type.Optional(Type.String({ examples: ['20190325125042'] })),
            }),
          ]),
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
        toStandardSchemaV1(
          Type.Intersect([
            PayrollSchema,
            Type.Object({ PayrollId: Type.Optional(Type.String({ examples: ['PJOFAP2089'] })) }),
          ]),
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
        toStandardSchemaV1(
          Type.Intersect([
            PasswordSchema,
            Type.Object({ Id: Type.Optional(Type.String({ examples: ['T45IHFA'] })) }),
          ]),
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
        toStandardSchemaV1(
          Type.Intersect([
            PersonSchema,
            Type.Object({ Id: Type.Optional(Type.String({ examples: ['T45IHFA'] })) }),
            Type.Object({
              ModificationDate: Type.Optional(Type.String({ examples: ['20190325125042'] })),
            }),
            Type.Object({ MemberId: Type.Optional(Type.String({ examples: ['P1A6FD090A'] })) }),
          ]),
        ),
      ),
    },
  },
  description: 'A person',
}
export const OneProviderResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ProviderSchema)) } },
  description: 'A provider folder',
}
export const OneSocialRegimeResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(SocialRegimeSchema)) } },
  description: 'A social regime folder',
}
export const OneSpaceResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            Id: Type.Optional(Type.String({ examples: ['P12345'] })),
            ModificationDate: Type.Optional(Type.String({ examples: ['20190325125042'] })),
            Name: Type.Optional(Type.String({ examples: ['Mon Entreprise'] })),
            Type: Type.Optional(
              Type.Union(
                [
                  Type.Literal('private'),
                  Type.Literal('enterprise'),
                  Type.Literal('company'),
                  Type.Literal('association'),
                ],
                { examples: ['company'] },
              ),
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
        toStandardSchemaV1(
          Type.Object({
            Extend: Type.Optional(Type.Object({}, { examples: [{ test: 'test' }] })),
            Id: Type.Optional(Type.String({ examples: ['P12345'] })),
            ModificationDate: Type.Optional(Type.String({ examples: ['20190325125042'] })),
            Name: Type.Optional(Type.String({ examples: ['Mon Entreprise'] })),
            Type: Type.Optional(
              Type.Union(
                [
                  Type.Literal('private'),
                  Type.Literal('enterprise'),
                  Type.Literal('company'),
                  Type.Literal('association'),
                ],
                { examples: ['company'] },
              ),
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
    'application/json': { schema: resolver(toStandardSchemaV1(SpaceSchema)) },
    'multipart/form-data': { schema: resolver(toStandardSchemaV1(SpaceSchema)) },
  },
  description: 'A space',
}
export const OtherTaxResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(OtherTaxSchema))) },
  },
  description: 'A list of other taxes declarations',
}
export const PartialProfileResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            Birth: Type.Optional(
              Type.Object({
                City: Type.Optional(Type.String({ examples: ['Créteil'] })),
                Country: Type.Optional(Type.String({ examples: ['FR'] })),
                Date: Type.Optional(Type.String({ examples: ['19800101'] })),
                ZipCode: Type.Optional(Type.String({ examples: ['94000'] })),
              }),
            ),
            BirthName: Type.Optional(Type.String({ examples: ['Dupond'] })),
            FirstName: Type.Optional(Type.String({ examples: ['Paule'] })),
            Name: Type.Optional(Type.String({ examples: ['Durand'] })),
            PrivateSpaceId: Type.Optional(Type.String({ examples: ['PFJAOJHFA'] })),
            Sex: Type.Optional(Type.Union([Type.Literal('male'), Type.Literal('female')])),
            Status: Type.Optional(
              Type.Union([Type.Literal('validated'), Type.Literal('not validated')], {
                examples: ['Person'],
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
        toStandardSchemaV1(
          Type.Array(
            Type.Intersect([
              PasswordSchema,
              Type.Object({ Id: Type.Optional(Type.String({ examples: ['TJVPJAJJAFA'] })) }),
            ]),
          ),
        ),
      ),
    },
  },
  description: 'A list of passwords',
}
export const PaySlipResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(PaySlipSchema))) },
  },
  description: 'A list of payslips of the folder employee',
}
export const PayrollResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(PayrollSchema))) },
  },
  description: 'A list of payrolls of the folder social',
}
export const PersonResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(PersonSchema))) },
  },
  description: 'A list of persons',
}
export const PersonAccessResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Array(
            Type.Object({
              Active: Type.Optional(Type.String({ examples: ['no'] })),
              IsAdmin: Type.Optional(Type.String({ examples: ['yes'] })),
              MemberId: Type.Optional(Type.String({ examples: ['P12345'] })),
              Name: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
              Role: Type.Optional(Type.String({ examples: ['collaborator'] })),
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
        toStandardSchemaV1(
          Type.Array(
            Type.Intersect([
              PortfolioSchema,
              Type.Object({ Id: Type.Optional(Type.String({ examples: ['P45IHFA'] })) }),
            ]),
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
        toStandardSchemaV1(
          Type.Array(
            Type.Intersect([
              ProfessionalVehicleSchema,
              Type.Object({ Id: Type.Optional(Type.String({ examples: ['P45IHFA'] })) }),
            ]),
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
        toStandardSchemaV1(
          Type.Object({
            Birth: Type.Optional(
              Type.Object({
                City: Type.Optional(Type.String({ examples: ['Créteil'] })),
                Country: Type.Optional(Type.String({ examples: ['FR'] })),
                Date: Type.Optional(Type.String({ examples: ['19800101'] })),
                ZipCode: Type.Optional(Type.String({ examples: ['94000'] })),
              }),
            ),
            BirthName: Type.Optional(Type.String({ examples: ['Dupond'] })),
            FirstName: Type.Optional(Type.String({ examples: ['Paule'] })),
            IDFile: Type.Optional(
              Type.Object({
                Content64Encoded: Type.Optional(Type.String({ examples: ['PKDJFAJAFA'] })),
              }),
            ),
            Name: Type.Optional(Type.String({ examples: ['Durand'] })),
            PrivateSpaceId: Type.Optional(Type.String({ examples: ['PFJAOJHFA'] })),
            Sex: Type.Optional(Type.Union([Type.Literal('male'), Type.Literal('female')])),
            Status: Type.Optional(
              Type.Union([Type.Literal('validated'), Type.Literal('not validated')], {
                examples: ['Person'],
              }),
            ),
          }),
        ),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            Birth: Type.Optional(
              Type.Object({
                City: Type.Optional(Type.String({ examples: ['Créteil'] })),
                Country: Type.Optional(Type.String({ examples: ['France'] })),
                Date: Type.Optional(Type.String({ examples: ['19800101'] })),
                ZipCode: Type.Optional(Type.String({ examples: ['94000'] })),
              }),
            ),
            BirthName: Type.Optional(Type.String({ examples: ['Dupond'] })),
            FirstName: Type.Optional(Type.String({ examples: ['Paule'] })),
            IDFile: Type.Optional(Type.String()),
            Name: Type.Optional(Type.String({ examples: ['Durand'] })),
            PrivateSpaceId: Type.Optional(Type.String({ examples: ['PFJAOJHFA'] })),
            Sex: Type.Optional(Type.Union([Type.Literal('male'), Type.Literal('female')])),
            Status: Type.Optional(
              Type.Union([Type.Literal('validated'), Type.Literal('not validated')], {
                examples: ['Person'],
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
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(ProviderSchema))) },
  },
  description: 'A list of provider folders',
}
export const RegistrationResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Union([
            Type.Object({
              Message: Type.Optional(Type.String({ examples: ['Contacter Antoine Dupond'] })),
            }),
            Type.Object({
              url: Type.Optional(Type.String({ examples: ['https://www.google.com'] })),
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
        toStandardSchemaV1(
          Type.Array(
            Type.Object({
              Comment: Type.Optional(Type.String({ examples: ['recto verso'] })),
              Date: Type.Optional(Type.String({ examples: ['20161203'] })),
              DocIds: Type.Optional(
                Type.Array(Type.String({ examples: [['PIHFAHAF', 'PPJFAJHFHR94982']] })),
              ),
              Id: Type.Optional(Type.String({ examples: ['TPKAZ9299'] })),
              Name: Type.Optional(Type.String({ examples: ['passeport'] })),
              Status: Type.Optional(
                Type.Union([
                  Type.Literal('waiting'),
                  Type.Literal('validated'),
                  Type.Literal('ended'),
                ]),
              ),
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
        toStandardSchemaV1(
          Type.Object({
            Count: Type.Optional(
              Type.Array(
                Type.Object({
                  Class: Type.Optional(
                    Type.Union(
                      [Type.Literal('Document'), Type.Literal('Message'), Type.Literal('Folder')],
                      { examples: ['Folder'] },
                    ),
                  ),
                  Count: Type.Optional(Type.Integer({ examples: [3] })),
                }),
              ),
            ),
            Results: Type.Optional(
              Type.Array(
                Type.Object({
                  Class: Type.Optional(
                    Type.Union(
                      [Type.Literal('Document'), Type.Literal('Message'), Type.Literal('Folder')],
                      { examples: ['Folder'] },
                    ),
                  ),
                  Extract: Type.Optional(
                    Type.Object({
                      Text: Type.Optional(Type.String({ examples: ['le dossier social'] })),
                      Where: Type.Optional(Type.String({ examples: ['Content'] })),
                    }),
                  ),
                  Id: Type.Optional(Type.String({ examples: ['P94901'] })),
                  Label: Type.Optional(Type.String({ examples: ['Document 1'] })),
                  Location: Type.Optional(Type.Array(Type.String({ examples: ['Document 1'] }))),
                  Score: Type.Optional(Type.Number({ examples: [15.5656] })),
                  Specific: Type.Optional(
                    Type.Object({ Extension: Type.Optional(Type.String({ examples: ['pdf'] })) }),
                  ),
                }),
              ),
            ),
            TotalCount: Type.Optional(Type.Integer({ examples: [3] })),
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
        toStandardSchemaV1(
          Type.Array(
            Type.Intersect([
              SectionSchema,
              Type.Object({ Type: Type.Optional(Type.String({ examples: ['About'] })) }),
            ]),
          ),
        ),
      ),
    },
  },
  description: 'A list of sections of the folder',
}
export const SessionResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(SessionSchema)) } },
  description: 'A session',
}
export const SocialContractResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(SocialContractSchema))) },
  },
  description: 'A list of social contracts of the folder employee',
}
export const SocialDeclarationResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Array(SocialDeclarationSchema))),
    },
  },
  description: 'A list of social declarations',
}
export const SocialRegimeResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(SocialRegimeSchema))) },
  },
  description: 'A list of social regime folders',
}
export const SpaceResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Array(
            Type.Object({
              Id: Type.Optional(Type.String({ examples: ['P12345'] })),
              ModificationDate: Type.Optional(Type.String({ examples: ['20190325125042'] })),
              Name: Type.Optional(Type.String({ examples: ['Mon Entreprise'] })),
              RegistrationNumber: Type.Optional(Type.String({ examples: ['123456'] })),
              Type: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('private'),
                    Type.Literal('enterprise'),
                    Type.Literal('company'),
                    Type.Literal('association'),
                  ],
                  { examples: ['company'] },
                ),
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
        toStandardSchemaV1(
          Type.Object({
            Menus: Type.Optional(
              Type.Array(
                Type.Object({
                  Class: Type.Optional(Type.String({ examples: ['Customer'] })),
                  Id: Type.Optional(Type.String({ examples: ['/F/Piozhgzihgiahgoi'] })),
                  Name: Type.Optional(Type.String({ examples: ['My Folder'] })),
                }),
              ),
            ),
            SpaceId: Type.Optional(Type.String({ examples: ['PFHIAH4684'] })),
            SpaceName: Type.Optional(Type.String({ examples: ['Mon entreprise'] })),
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
        toStandardSchemaV1(
          Type.Object({
            BusinessGroup: Type.Optional(
              Type.Object({
                Id: Type.Optional(Type.String({ examples: ['Piozhgzihgiahgoi'] })),
                Name: Type.Optional(Type.String({ examples: ['My BusinessGroup'] })),
              }),
            ),
            Menus: Type.Optional(
              Type.Array(
                Type.Object({
                  Class: Type.Optional(Type.String({ examples: ['Customer'] })),
                  Id: Type.Optional(Type.String({ examples: ['/F/Piozhgzihgiahgoi'] })),
                  Name: Type.Optional(Type.String({ examples: ['My Folder'] })),
                }),
              ),
            ),
            SpaceId: Type.Optional(Type.String({ examples: ['PFHIAH4684'] })),
            SpaceName: Type.Optional(Type.String({ examples: ['Mon entreprise'] })),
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
        toStandardSchemaV1(
          Type.Object({
            Label: Type.Optional(Type.String({ examples: ['Dossier banque'] })),
            MenuId: Type.Optional(Type.String({ examples: ['PFHIAH4684'] })),
            Pictogram: Type.Optional(Type.String({ examples: ['KPFJAPFJKA'] })),
            SubMenus: Type.Optional(
              Type.Array(
                Type.Object({
                  Label: Type.Optional(Type.String({ examples: ['Dossier banque'] })),
                  MenuId: Type.Optional(Type.String({ examples: ['/F/Piozhgzihgiahgoi'] })),
                  Pictogram: Type.Optional(Type.String({ examples: ['KPFJAPFJKA'] })),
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
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(SpacesInvoicingSchema))) },
  },
  description: 'A list of csv invoicings',
}
export const StatusResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Array(
            Type.Object({
              Code: Type.Optional(Type.String({ examples: ['COD'] })),
              Comment: Type.Optional(Type.String({ examples: ['my first code'] })),
              Label: Type.Optional(Type.String({ examples: ['code 1'] })),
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
        toStandardSchemaV1(
          Type.Object({
            BeforeVAT: Type.Optional(Type.Number({ examples: [1229.5] })),
            InclVAT: Type.Optional(Type.Number({ examples: [1329.5] })),
            VAT: Type.Optional(Type.Number({ examples: [29.5] })),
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
        toStandardSchemaV1(
          Type.Array(
            Type.Intersect([
              TaxContractSchema,
              Type.Object({ Id: Type.Optional(Type.String({ examples: ['P45IHFA'] })) }),
            ]),
          ),
        ),
      ),
    },
  },
  description: 'A list of tax contracts',
}
export const TriggersResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(TriggerSchema))) },
  },
  description: 'A list of triggers',
}
export const VATDeclarationResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(VATDeclarationSchema))) },
  },
  description: 'A list of VAT declarations',
}
