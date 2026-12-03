import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AccessSchema = v.partial(
  v.object({
    Id: v.pipe(v.string(), v.metadata({ examples: ['T45IHFA'] })),
    Right: v.pipe(v.picklist(['write', 'read', 'none']), v.metadata({ examples: ['write'] })),
  }),
)

export type Access = v.InferOutput<typeof AccessSchema>

export const DocumentSchema = v.partial(
  v.object({
    Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
    Class: v.array(v.pipe(v.string(), v.metadata({ examples: [['Contract', 'Invoice']] }))),
    Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
    Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
    Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
    Extension: v.pipe(v.string(), v.metadata({ examples: ['pdf'] })),
    FolderDate: v.pipe(v.string(), v.metadata({ examples: ['20161203020506'] })),
    Id: v.pipe(v.string(), v.metadata({ examples: ['P45IHFA'] })),
    Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
  }),
)

export type Document = v.InferOutput<typeof DocumentSchema>

export const AccountingSchema = v.intersect([
  DocumentSchema,
  v.partial(
    v.object({
      Accounting: v.partial(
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
          YearMonth: v.pipe(v.string(), v.metadata({ examples: [201802] })),
        }),
      ),
    }),
  ),
])

export type Accounting = v.InferOutput<typeof AccountingSchema>

export const FolderSchema = v.partial(
  v.object({
    About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
    ArchivalDate: v.pipe(v.string(), v.metadata({ examples: ['20160203'] })),
    Class: v.pipe(v.string(), v.metadata({ examples: ['social'] })),
    Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
    Id: v.pipe(v.string(), v.metadata({ examples: ['T45IHFA'] })),
    Keywords: v.pipe(v.array(v.string()), v.metadata({ examples: [['paris', 'comptabilité']] })),
    Level: v.pipe(
      v.picklist(['confidential', 'regular', 'public']),
      v.metadata({ examples: ['confidential'] }),
    ),
    ModificationDate: v.pipe(v.string(), v.metadata({ examples: ['20190325125042'] })),
    Name: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
    Parent: v.pipe(v.string(), v.metadata({ examples: ['TIOPHNA'] })),
  }),
)

export type Folder = v.InferOutput<typeof FolderSchema>

export const AccountingYearSchema = v.intersect([
  FolderSchema,
  v.partial(
    v.object({
      Comment: v.pipe(v.string(), v.metadata({ examples: ['ogm of the company'] })),
      End: v.pipe(v.string(), v.metadata({ examples: ['20181231'] })),
      NetIncome: v.pipe(v.number(), v.metadata({ examples: [52634.36] })),
      NetPosition: v.pipe(v.number(), v.metadata({ examples: [14580.36] })),
      Start: v.pipe(v.string(), v.metadata({ examples: ['20171231'] })),
      Tax: v.pipe(v.number(), v.metadata({ examples: [45698.36] })),
      TaxableIncome: v.pipe(v.number(), v.metadata({ examples: [869523.36] })),
      Turnover: v.pipe(v.number(), v.metadata({ examples: [1025.36] })),
    }),
  ),
])

export type AccountingYear = v.InferOutput<typeof AccountingYearSchema>

export const ContractSchema = v.intersect([
  FolderSchema,
  v.partial(
    v.object({
      Comment: v.pipe(v.string(), v.metadata({ examples: ['pieces company'] })),
      End: v.pipe(v.string(), v.metadata({ examples: ['20190101'] })),
      Start: v.pipe(v.string(), v.metadata({ examples: ['20180630'] })),
    }),
  ),
])

export type Contract = v.InferOutput<typeof ContractSchema>

export const BankSchema = v.intersect([
  ContractSchema,
  v.partial(
    v.object({
      ContractReference: v.pipe(v.string(), v.metadata({ examples: ['13587449420F'] })),
      Designation: v.pipe(v.string(), v.metadata({ examples: ['banque prêt entreprise'] })),
    }),
  ),
])

export type Bank = v.InferOutput<typeof BankSchema>

export const BankStatementSchema = v.intersect([
  DocumentSchema,
  v.partial(
    v.object({
      AccountedOn: v.pipe(v.string(), v.metadata({ examples: [20201231] })),
      Balance: v.pipe(v.number(), v.metadata({ examples: [1352.63] })),
      Number: v.pipe(v.number(), v.metadata({ examples: ['10015848'] })),
      StatementDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
    }),
  ),
])

export type BankStatement = v.InferOutput<typeof BankStatementSchema>

export const BusinessGroupSchema = v.partial(
  v.object({
    Id: v.pipe(v.string(), v.metadata({ examples: ['P45IHFA'] })),
    ModificationDate: v.pipe(v.string(), v.metadata({ examples: ['20190325125042'] })),
    Name: v.pipe(v.string(), v.metadata({ examples: ['Client Durand'] })),
  }),
)

export type BusinessGroup = v.InferOutput<typeof BusinessGroupSchema>

export const CallForDocumentSchema = v.partial(
  v.object({
    Categories: v.pipe(v.array(v.string()), v.metadata({ examples: [['ID', 'Invoices']] })),
    ClientManagement: v.picklist(['no', 'manager', 'adn']),
    Comment: v.pipe(v.string(), v.metadata({ examples: ['first invitation'] })),
    Contact: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
    IsAdmin: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    Message: v.pipe(
      v.string(),
      v.metadata({ examples: ["<p> Bienvenue dans l'espace de l'entreprise SOCIETE </p>"] }),
    ),
    Player: v.pipe(
      v.picklist(['guest', 'owner', 'manager', 'assistant', 'collaborator']),
      v.metadata({ examples: ['guest'] }),
    ),
    PlayerEnd: v.pipe(v.string(), v.metadata({ examples: ['20190601'] })),
    Signature: v.pipe(v.string(), v.metadata({ examples: ['cordialement'] })),
    Subject: v.pipe(v.string(), v.metadata({ examples: ['invitation sur le coffre'] })),
  }),
)

export type CallForDocument = v.InferOutput<typeof CallForDocumentSchema>

export const CollectiveDecisionSchema = v.intersect([
  FolderSchema,
  v.partial(
    v.object({
      Comment: v.pipe(v.string(), v.metadata({ examples: ['ogm of the company'] })),
      Date: v.pipe(v.string(), v.metadata({ examples: ['20180202'] })),
      DividendDistributions: v.pipe(v.number(), v.metadata({ examples: [1025.36] })),
      DividendDistributionsDate: v.pipe(v.string(), v.metadata({ examples: ['20180203'] })),
      Event: v.pipe(
        v.picklist([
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
        ]),
        v.metadata({ examples: ['EGM'] }),
      ),
    }),
  ),
])

export type CollectiveDecision = v.InferOutput<typeof CollectiveDecisionSchema>

export const LegalEntitySchema = v.partial(
  v.object({
    ArchivalDate: v.pipe(v.string(), v.metadata({ examples: ['20160203'] })),
    Comment: v.pipe(v.string(), v.metadata({ examples: ['my brother'] })),
    Id: v.pipe(v.string(), v.metadata({ examples: ['T45IHFA'] })),
    ModificationDate: v.pipe(v.string(), v.metadata({ examples: ['20190325125042'] })),
    Name: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
  }),
)

export type LegalEntity = v.InferOutput<typeof LegalEntitySchema>

export const CompanyEntitySchema = v.intersect([
  LegalEntitySchema,
  v.partial(
    v.object({
      ApeCode: v.pipe(v.string(), v.metadata({ examples: ['420F'] })),
      LegalName: v.pipe(v.string(), v.metadata({ examples: ['Mon entreprise Dupond'] })),
      LegalStatut: v.pipe(v.string(), v.metadata({ examples: ['SAS'] })),
      RegistrationNumber: v.pipe(v.string(), v.metadata({ examples: ['236542158'] })),
      Type: v.pipe(v.string(), v.metadata({ examples: ['EPT'] })),
      VatNumber: v.pipe(v.string(), v.metadata({ examples: ['46546847864'] })),
    }),
  ),
])

export type CompanyEntity = v.InferOutput<typeof CompanyEntitySchema>

export const ContractualRelationshipSchema = v.intersect([
  ContractSchema,
  v.partial(
    v.object({
      ContractReference: v.pipe(v.string(), v.metadata({ examples: ['13587449420F'] })),
      Designation: v.pipe(v.string(), v.metadata({ examples: ['autre contrat'] })),
    }),
  ),
])

export type ContractualRelationship = v.InferOutput<typeof ContractualRelationshipSchema>

export const ContractualDocumentSchema = v.intersect([
  DocumentSchema,
  v.partial(
    v.object({
      Amount: v.pipe(v.string(), v.metadata({ examples: ['1001.36'] })),
      Designation: v.pipe(v.string(), v.metadata({ examples: ['contrat client'] })),
      Reference: v.pipe(v.string(), v.metadata({ examples: ['151465AFHIA'] })),
      StartDate: v.pipe(v.string(), v.metadata({ examples: ['20181128'] })),
      Type: v.pipe(
        v.picklist([
          'contract',
          'engagement-letter',
          'amendment',
          'purchase-order',
          'delivery-order',
          'quotation',
          'other',
        ]),
        v.metadata({ examples: ['quotation'] }),
      ),
    }),
  ),
])

export type ContractualDocument = v.InferOutput<typeof ContractualDocumentSchema>

export const CorporateTaxDeclarationSchema = v.intersect([
  DocumentSchema,
  v.partial(
    v.object({
      Amount: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [132.63] }),
      ),
      DeclarationDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
      Order: v.pipe(
        v.picklist(['1st advance', '2nd advance', '3rd advance', '4th advance', 'regularization']),
        v.metadata({ examples: ['1st advance'] }),
      ),
      Rate: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [10.63] }),
      ),
      TaxBase: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [123.36] }),
      ),
    }),
  ),
])

export type CorporateTaxDeclaration = v.InferOutput<typeof CorporateTaxDeclarationSchema>

export const CustomerSchema = v.intersect([
  ContractSchema,
  v.partial(
    v.object({
      CustomerNumber: v.pipe(v.string(), v.metadata({ examples: ['13587449420F'] })),
      Designation: v.pipe(v.string(), v.metadata({ examples: ['client pièces détachées'] })),
    }),
  ),
])

export type Customer = v.InferOutput<typeof CustomerSchema>

export const EmployeeSchema = v.intersect([
  ContractSchema,
  v.partial(
    v.object({
      ContractType: v.pipe(v.string(), v.metadata({ examples: ['01'] })),
      EmployeeNumber: v.pipe(v.string(), v.metadata({ examples: ['13587FAZCD420F'] })),
      Function: v.pipe(v.string(), v.metadata({ examples: ['commercial'] })),
      PostalMail: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      SSNumber: v.pipe(v.string(), v.metadata({ examples: ['1542012365985215'] })),
    }),
  ),
])

export type Employee = v.InferOutput<typeof EmployeeSchema>

export const EmployerSchema = v.intersect([
  ContractSchema,
  v.partial(
    v.object({
      EmployeeNumber: v.pipe(v.string(), v.metadata({ examples: ['13587FAZCD420F'] })),
      Function: v.pipe(v.string(), v.metadata({ examples: ['commercial'] })),
      SSNumber: v.pipe(v.string(), v.metadata({ examples: ['1542012365985215'] })),
    }),
  ),
])

export type Employer = v.InferOutput<typeof EmployerSchema>

export const ExchangeSchema = FolderSchema

export type Exchange = v.InferOutput<typeof ExchangeSchema>

export const ExpenseProofSchema = v.intersect([
  DocumentSchema,
  v.partial(
    v.object({
      Account: v.pipe(
        v.picklist(['CAB', 'IKM', 'PRK', 'TXI', 'VOY', 'PTT', 'FHR', 'DIV', 'RES']),
        v.metadata({ examples: ['CAB'] }),
      ),
      ArchivalDate: v.pipe(v.string(), v.metadata({ examples: [20211231] })),
      ExpenseDate: v.pipe(v.string(), v.metadata({ examples: ['20200202'] })),
      InclVAT: v.pipe(v.number(), v.metadata({ examples: [1000] })),
      Provider: v.pipe(v.string(), v.metadata({ examples: ['G7'] })),
      Reason: v.pipe(v.string(), v.metadata({ examples: ['taxi'] })),
      Status: v.pipe(v.picklist(['R', 'V', 'W']), v.metadata({ examples: ['R'] })),
      VAT: v.pipe(v.number(), v.metadata({ examples: [19.5] })),
    }),
  ),
])

export type ExpenseProof = v.InferOutput<typeof ExpenseProofSchema>

export const ExpenseReportSchema = v.intersect([
  DocumentSchema,
  v.partial(
    v.object({
      BeforeVAT: v.pipe(v.number(), v.metadata({ examples: [1000] })),
      ExpenseDate: v.pipe(v.string(), v.metadata({ examples: ['20200202'] })),
      InclVAT: v.pipe(v.number(), v.metadata({ examples: [1200] })),
      ProcessingDate: v.pipe(v.string(), v.metadata({ examples: ['20200203'] })),
      VAT: v.pipe(v.number(), v.metadata({ examples: [19.5] })),
    }),
  ),
])

export type ExpenseReport = v.InferOutput<typeof ExpenseReportSchema>

export const FollowUpSchema = v.intersect([
  FolderSchema,
  v.partial(
    v.object({
      ClientManagement: v.picklist(['manager', 'adn', 'null']),
      Invitation: v.partial(
        v.object({
          Comment: v.pipe(v.string(), v.metadata({ examples: ['salarié invité'] })),
          PlayerEnd: v.pipe(v.string(), v.metadata({ examples: ['20190203'] })),
          Status: v.pipe(
            v.union([
              v.null(),
              v.literal('on'),
              v.literal('refused'),
              v.literal('accepted'),
              v.literal('finished'),
              v.literal('expired'),
              v.literal('waiting for validation'),
            ]),
            v.metadata({ examples: ['accepted'] }),
          ),
        }),
      ),
      Player: v.pipe(
        v.picklist(['guest', 'manager', 'collaborator', 'owner', 'assistant']),
        v.metadata({ examples: ['manager'] }),
      ),
    }),
  ),
])

export type FollowUp = v.InferOutput<typeof FollowUpSchema>

export const GroupSchema = v.partial(
  v.object({
    EndDate: v.pipe(v.string(), v.metadata({ examples: ['20160203'] })),
    Id: v.pipe(v.string(), v.metadata({ examples: ['T45IHFA'] })),
    Name: v.pipe(v.string(), v.metadata({ examples: ['RH'] })),
  }),
)

export type Group = v.InferOutput<typeof GroupSchema>

export const GuestInSpaceSchema = v.partial(
  v.object({
    ClientManagement: v.picklist(['no', 'manager', 'adn']),
    Comment: v.pipe(v.string(), v.metadata({ examples: ['first invitation'] })),
    Contact: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
    Folders: v.array(
      v.partial(
        v.object({
          Id: v.pipe(v.string(), v.metadata({ examples: ['PK8481482'] })),
          Right: v.pipe(v.picklist(['read', 'write']), v.metadata({ examples: ['read'] })),
        }),
      ),
    ),
    GroupIds: v.array(v.pipe(v.string(), v.metadata({ examples: [['PJFIA84', 'PHAJHFJHA']] }))),
    IsAdmin: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    MemberId: v.pipe(v.string(), v.metadata({ examples: ['PAIHIHFA79TFA'] })),
    Message: v.pipe(
      v.string(),
      v.metadata({ examples: ["<p> Bienvenue dans l'espace de l'entreprise SOCIETE </p>"] }),
    ),
    Player: v.pipe(
      v.picklist(['guest', 'owner', 'manager', 'assistant', 'collaborator']),
      v.metadata({ examples: ['guest'] }),
    ),
    PlayerEnd: v.pipe(v.string(), v.metadata({ examples: ['20190601'] })),
    Signature: v.pipe(v.string(), v.metadata({ examples: ['cordialement'] })),
    Subject: v.pipe(v.string(), v.metadata({ examples: ['invitation sur le coffre'] })),
  }),
)

export type GuestInSpace = v.InferOutput<typeof GuestInSpaceSchema>

export const InsuranceSchema = v.intersect([
  ContractSchema,
  v.partial(
    v.object({
      CustomerNumber: v.pipe(v.string(), v.metadata({ examples: ['13587449420F'] })),
      Designation: v.pipe(v.string(), v.metadata({ examples: ['assurance civile'] })),
      PolicyNumber: v.pipe(v.string(), v.metadata({ examples: ['13587449420F'] })),
    }),
  ),
])

export type Insurance = v.InferOutput<typeof InsuranceSchema>

export const InvitationSchema = v.partial(
  v.object({
    ClientManagement: v.picklist(['no', 'manager', 'adn']),
    CodeMethod: v.union([
      v.partial(
        v.object({
          Code: v.pipe(v.string(), v.metadata({ examples: ['1234'] })),
          Type: v.literal('manual'),
        }),
      ),
      v.partial(v.object({ Month: v.string(), Type: v.literal('payslip') })),
      v.partial(v.object({ Type: v.literal('SMS') })),
    ]),
    EmployeeAccess: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    Folders: v.array(
      v.partial(
        v.object({
          Id: v.pipe(v.string(), v.metadata({ examples: ['PK8481482'] })),
          Name: v.pipe(v.string(), v.metadata({ examples: ['Social'] })),
          Right: v.pipe(v.picklist(['read', 'write']), v.metadata({ examples: ['read'] })),
        }),
      ),
    ),
    GroupIds: v.array(v.pipe(v.string(), v.metadata({ examples: [['PJFIA84', 'PHAJHFJHA']] }))),
    Groups: v.array(
      v.partial(
        v.object({
          EndDate: v.pipe(v.string(), v.metadata({ examples: ['20230202'] })),
          Id: v.pipe(v.string(), v.metadata({ examples: ['PK8481482'] })),
          Name: v.pipe(v.string(), v.metadata({ examples: ['Mon Groupe'] })),
        }),
      ),
    ),
    IsAdmin: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    LinkMethod: v.partial(
      v.object({
        Type: v.pipe(v.picklist(['Postal', 'Email']), v.metadata({ examples: ['Postal'] })),
      }),
    ),
    Player: v.pipe(
      v.picklist(['guest', 'owner', 'manager', 'assistant', 'collaborator']),
      v.metadata({ examples: ['guest'] }),
    ),
    PlayerEnd: v.pipe(v.string(), v.metadata({ examples: ['20190601'] })),
    Status: v.pipe(
      v.picklist([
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
      ]),
      v.metadata({ examples: ['accepted'] }),
    ),
  }),
)

export type Invitation = v.InferOutput<typeof InvitationSchema>

export const InvitationPersonSchema = v.partial(
  v.object({ PersonId: v.pipe(v.string(), v.metadata({ examples: ['PAIHIHFA79TFA'] })) }),
)

export type InvitationPerson = v.InferOutput<typeof InvitationPersonSchema>

export const InvoiceSchema = v.intersect([
  DocumentSchema,
  v.partial(
    v.object({
      AccountedOn: v.pipe(v.string(), v.metadata({ examples: [20201231] })),
      BeforeVAT: v.pipe(v.number(), v.metadata({ examples: [1000] })),
      DueDate: v.pipe(v.string(), v.metadata({ examples: [20190130] })),
      InclVAT: v.pipe(v.number(), v.metadata({ examples: [1200] })),
      InvoiceDate: v.pipe(v.string(), v.metadata({ examples: ['20200202'] })),
      Number: v.pipe(v.string(), v.metadata({ examples: ['036459879874'] })),
      PaymentDate: v.pipe(v.string(), v.metadata({ examples: [20190131] })),
      Type: v.pipe(
        v.picklist([
          'commercial-invoice',
          'credit-note',
          'amending-invoice',
          'self-billing',
          'credit-self-billing',
          'down-payment-invoice',
          'informations-invoice',
        ]),
        v.metadata({ examples: ['commercial-invoice'] }),
      ),
      VAT: v.pipe(v.number(), v.metadata({ examples: [19.5] })),
    }),
  ),
])

export type Invoice = v.InferOutput<typeof InvoiceSchema>

export const LegalSchema = v.partial(
  v.object({
    IdentificationNumber: v.pipe(v.string(), v.metadata({ examples: ['548'] })),
    RegistrationDate: v.pipe(v.string(), v.metadata({ examples: ['20190325'] })),
    RegistrationNumber: v.pipe(v.string(), v.metadata({ examples: ['123456'] })),
    VATNumber: v.pipe(v.string(), v.metadata({ examples: ['123'] })),
  }),
)

export type Legal = v.InferOutput<typeof LegalSchema>

export const LoanSchema = v.intersect([
  ContractSchema,
  v.partial(
    v.object({
      Amount: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [1000] }),
      ),
      Category: v.pipe(
        v.picklist([
          'debt spreading',
          'bank loan',
          'current account',
          'overdraft agreement',
          'leasing',
          'obligation',
        ]),
        v.metadata({ examples: ['debt spreading'] }),
      ),
      Designation: v.pipe(v.string(), v.metadata({ examples: ['emprunt entreprise'] })),
      DueAmount: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [1000.6] }),
      ),
      MonthsNumber: v.pipe(v.number(), v.metadata({ examples: [12] })),
      Rate: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [2.5] }),
      ),
      TotalCost: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [10200] }),
      ),
    }),
  ),
])

export type Loan = v.InferOutput<typeof LoanSchema>

export const MessageSchema = v.partial(
  v.object({
    Author: v.pipe(v.string(), v.metadata({ examples: ['PKPOFJA7655TFA'] })),
    Id: v.pipe(v.string(), v.metadata({ examples: ['T45IHFA'] })),
    Level: v.pipe(
      v.picklist(['confidential', 'regular']),
      v.metadata({ examples: ['confidential'] }),
    ),
    MessageDate: v.pipe(v.string(), v.metadata({ examples: ['20160203'] })),
    ModificationAuthor: v.pipe(v.string(), v.metadata({ examples: ['P8Y80FAVUV24'] })),
    ModificationDate: v.pipe(v.string(), v.metadata({ examples: ['20190325125042'] })),
    Text: v.pipe(v.string(), v.metadata({ examples: ['<p> hello world </p>'] })),
  }),
)

export type Message = v.InferOutput<typeof MessageSchema>

export const ModifyCollectSchema = v.partial(
  v.object({
    Categories: v.array(v.pipe(v.string(), v.metadata({ examples: [['ID', 'Invoices']] }))),
    ClientManagement: v.picklist(['no', 'manager', 'adn']),
    IsAdmin: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    Player: v.pipe(
      v.picklist(['guest', 'owner', 'manager', 'assistant', 'collaborator']),
      v.metadata({ examples: ['guest'] }),
    ),
    PlayerEnd: v.pipe(v.string(), v.metadata({ examples: ['20190601'] })),
  }),
)

export type ModifyCollect = v.InferOutput<typeof ModifyCollectSchema>

export const ModifyInvitationSchema = v.partial(
  v.object({
    ClientManagement: v.picklist(['no', 'manager', 'adn']),
    Folders: v.array(
      v.partial(
        v.object({
          Id: v.pipe(v.string(), v.metadata({ examples: ['PK8481482'] })),
          Right: v.pipe(v.picklist(['read', 'write']), v.metadata({ examples: ['read'] })),
        }),
      ),
    ),
    GroupIds: v.array(v.pipe(v.string(), v.metadata({ examples: [['PJFIA84', 'PHAJHFJHA']] }))),
    IsAdmin: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    Player: v.pipe(
      v.picklist(['guest', 'owner', 'manager', 'assistant', 'collaborator']),
      v.metadata({ examples: ['guest'] }),
    ),
    PlayerEnd: v.pipe(v.string(), v.metadata({ examples: ['20190601'] })),
  }),
)

export type ModifyInvitation = v.InferOutput<typeof ModifyInvitationSchema>

export const OtherTaxSchema = v.intersect([
  DocumentSchema,
  v.partial(
    v.object({
      Amount: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [132.63] }),
      ),
      DeclarationDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
      Reference: v.pipe(v.string(), v.metadata({ examples: ['décla CFE'] })),
    }),
  ),
])

export type OtherTax = v.InferOutput<typeof OtherTaxSchema>

export const PasswordSchema = v.partial(
  v.object({
    Comment: v.pipe(v.string(), v.metadata({ examples: ['mon compte google'] })),
    Designation: v.pipe(v.string(), v.metadata({ examples: ['compte google'] })),
    Ident: v.pipe(v.string(), v.metadata({ examples: ['test'] })),
    Link: v.pipe(v.string(), v.metadata({ examples: ['https://www.google.fr'] })),
    Password: v.pipe(v.string(), v.metadata({ examples: ['azerty'] })),
  }),
)

export type Password = v.InferOutput<typeof PasswordSchema>

export const PaySlipSchema = v.intersect([
  DocumentSchema,
  v.partial(
    v.object({
      Begin: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
      EmployeeContributions: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [2000.5] }),
      ),
      EmployerContributions: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [400.5] }),
      ),
      End: v.pipe(v.string(), v.metadata({ examples: ['20160831'] })),
      FixedGrossAmount: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [1352.63] }),
      ),
      NetAmount: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [1005.63] }),
      ),
      TotalGrossAmount: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [1548.63] }),
      ),
      Vacation: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [20.5] }),
      ),
      VariableGrossAmount: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [132.63] }),
      ),
    }),
  ),
])

export type PaySlip = v.InferOutput<typeof PaySlipSchema>

export const PayrollSchema = v.intersect([
  DocumentSchema,
  v.partial(
    v.object({
      Begin: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
      EmployeeContributions: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [1352.63] }),
      ),
      EmployerContributions: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [132.63] }),
      ),
      End: v.pipe(v.string(), v.metadata({ examples: ['20160831'] })),
      NetAmount: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [1005.63] }),
      ),
      TotalGrossAmount: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [1548.63] }),
      ),
    }),
  ),
])

export type Payroll = v.InferOutput<typeof PayrollSchema>

export const PersonSchema = v.intersect([
  LegalEntitySchema,
  v.partial(
    v.object({
      Address: v.partial(
        v.object({
          City: v.pipe(v.string(), v.metadata({ examples: ['Paris'] })),
          Complement: v.pipe(v.string(), v.metadata({ examples: ['batiment A'] })),
          Country: v.pipe(v.string(), v.metadata({ examples: ['France'] })),
          Street: v.pipe(v.string(), v.metadata({ examples: ['2, rue du chateau'] })),
          ZipCode: v.pipe(v.string(), v.metadata({ examples: ['75001'] })),
        }),
      ),
      Birth: v.partial(
        v.object({
          Date: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [19671231] })),
          Place: v.pipe(v.string(), v.metadata({ examples: ['Lille'] })),
        }),
      ),
      Email: v.pipe(v.string(), v.metadata({ examples: ['bertrand@monmail.com'] })),
      FirstName: v.pipe(v.string(), v.metadata({ examples: ['Bertrand'] })),
      Function: v.pipe(v.array(v.string()), v.metadata({ examples: [['employee', 'provider']] })),
      MemberId: v.pipe(v.string(), v.metadata({ examples: ['P1A6FD090A'] })),
      Mobile: v.pipe(v.string(), v.metadata({ examples: ['+33606060606'] })),
      Sex: v.pipe(v.picklist(['male', 'female']), v.metadata({ examples: ['male'] })),
      Validated: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: ['true'] })),
    }),
  ),
])

export type Person = v.InferOutput<typeof PersonSchema>

export const PortfolioSchema = v.intersect([
  FolderSchema,
  v.partial(
    v.object({ Designation: v.pipe(v.string(), v.metadata({ examples: ['My Portfolio'] })) }),
  ),
])

export type Portfolio = v.InferOutput<typeof PortfolioSchema>

export const ProfessionalPropertiesSchema = v.intersect([
  FolderSchema,
  v.partial(
    v.object({
      Comment: v.pipe(v.string(), v.metadata({ examples: ['Peugeot Lyon'] })),
      DateIn: v.pipe(v.string(), v.metadata({ examples: ['20201802'] })),
      DateOut: v.pipe(v.string(), v.metadata({ examples: ['20201802'] })),
      Designation: v.pipe(v.string(), v.metadata({ examples: ['peugeot siège'] })),
      Value: v.pipe(v.number(), v.metadata({ examples: [1500.23] })),
    }),
  ),
])

export type ProfessionalProperties = v.InferOutput<typeof ProfessionalPropertiesSchema>

export const ProfessionalVehicleSchema = v.intersect([
  ProfessionalPropertiesSchema,
  v.partial(
    v.object({
      Brand: v.pipe(v.string(), v.metadata({ examples: ['Renault'] })),
      CompanyTax: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      Model: v.pipe(v.string(), v.metadata({ examples: ['Clio'] })),
      RegistrationDate: v.pipe(v.string(), v.metadata({ examples: ['20181231'] })),
      RegistrationNumber: v.pipe(v.string(), v.metadata({ examples: ['AA001AA'] })),
      Type: v.pipe(v.string(), v.metadata({ examples: ['car'] })),
    }),
  ),
])

export type ProfessionalVehicle = v.InferOutput<typeof ProfessionalVehicleSchema>

export const ProviderSchema = v.intersect([
  ContractSchema,
  v.partial(
    v.object({
      About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier fournisseur </b>'] })),
      Designation: v.pipe(v.string(), v.metadata({ examples: ['fournisseur pièces détachées'] })),
      ProviderNumber: v.pipe(v.string(), v.metadata({ examples: ['13587449420F'] })),
    }),
  ),
])

export type Provider = v.InferOutput<typeof ProviderSchema>

export const SectionSchema = v.partial(
  v.object({
    Keywords: v.array(v.pipe(v.string(), v.metadata({ examples: [['paris', 'comptabilité']] }))),
    Name: v.pipe(v.string(), v.metadata({ examples: ['Journal'] })),
    State: v.pipe(
      v.picklist(['folded', 'unfolded', 'hidden']),
      v.metadata({ examples: ['folded'] }),
    ),
    Type: v.pipe(
      v.picklist([
        'about',
        'notes',
        'documents',
        'tasks',
        'codes',
        'subfolders',
        'contacts',
        'any other specific type',
      ]),
      v.metadata({ examples: ['notes'] }),
    ),
  }),
)

export type Section = v.InferOutput<typeof SectionSchema>

export const SessionSchema = v.partial(
  v.object({
    MemberId: v.pipe(v.string(), v.metadata({ examples: ['PIFIAJHNFA972BUBF'] })),
    Scope: v.pipe(v.string(), v.metadata({ examples: ['collaborator'] })),
  }),
)

export type Session = v.InferOutput<typeof SessionSchema>

export const SocialContractSchema = v.intersect([
  DocumentSchema,
  v.partial(
    v.object({
      ContractDate: v.pipe(v.string(), v.metadata({ examples: ['20190202'] })),
      ContractDuration: v.pipe(v.string(), v.metadata({ examples: ['6 mois'] })),
      ContractualChange: v.pipe(v.string(), v.metadata({ examples: ['augmentation'] })),
      Position: v.pipe(v.string(), v.metadata({ examples: ['cadre'] })),
      WageDevelopments: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [1548.63] }),
      ),
    }),
  ),
])

export type SocialContract = v.InferOutput<typeof SocialContractSchema>

export const SocialDeclarationSchema = v.intersect([
  DocumentSchema,
  v.partial(
    v.object({
      Amount: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [132.63] }),
      ),
      DeclarationDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
    }),
  ),
])

export type SocialDeclaration = v.InferOutput<typeof SocialDeclarationSchema>

export const SocialRegimeSchema = v.intersect([
  ContractSchema,
  v.partial(
    v.object({
      About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier fournisseur </b>'] })),
      Designation: v.pipe(v.string(), v.metadata({ examples: ['fournisseur pièces détachées'] })),
      Periodicity: v.pipe(
        v.picklist(['monthly', 'quarterly', 'half-yearly', 'annual', 'null']),
        v.metadata({ examples: ['monthly'] }),
      ),
      Type: v.pipe(
        v.picklist(['mandatory', 'optional', 'null']),
        v.metadata({ examples: ['mandatory'] }),
      ),
    }),
  ),
])

export type SocialRegime = v.InferOutput<typeof SocialRegimeSchema>

export const SpaceSchema = v.partial(
  v.object({
    Id: v.pipe(v.string(), v.metadata({ examples: ['P12345'] })),
    Logo: v.partial(
      v.object({
        Content64Encoded: v.pipe(v.string(), v.metadata({ examples: ['PHNUOAFAFOPFAF'] })),
        Extension: v.pipe(v.string(), v.metadata({ examples: ['png'] })),
      }),
    ),
    ModificationDate: v.pipe(v.string(), v.metadata({ examples: ['20190325125042'] })),
    Name: v.pipe(v.string(), v.metadata({ examples: ['Mon Entreprise'] })),
    Type: v.pipe(
      v.picklist(['private', 'enterprise', 'company', 'association']),
      v.metadata({ examples: ['company'] }),
    ),
  }),
)

export type Space = v.InferOutput<typeof SpaceSchema>

export const SpacesInvoicingSchema = v.intersect([
  DocumentSchema,
  v.partial(v.object({ InvoiceNumber: v.pipe(v.string(), v.metadata({ examples: ['A123'] })) })),
])

export type SpacesInvoicing = v.InferOutput<typeof SpacesInvoicingSchema>

export const TaxContractSchema = v.intersect([
  FolderSchema,
  v.partial(
    v.object({
      Comment: v.pipe(v.string(), v.metadata({ examples: ['ogm of the company'] })),
      Designation: v.pipe(v.string(), v.metadata({ examples: ['année 2019'] })),
      End: v.pipe(v.string(), v.metadata({ examples: ['20181231'] })),
      Start: v.pipe(v.string(), v.metadata({ examples: ['20171231'] })),
    }),
  ),
])

export type TaxContract = v.InferOutput<typeof TaxContractSchema>

export const TriggerSchema = v.partial(
  v.object({ Date: v.string(), Event: v.picklist(['person', 'collect', 'document']) }),
)

export type Trigger = v.InferOutput<typeof TriggerSchema>

export const VATDeclarationSchema = v.intersect([
  DocumentSchema,
  v.partial(
    v.object({
      Begin: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
      CollectedVAT: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [1548.63] }),
      ),
      CreditVAT: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [400.5] }),
      ),
      DeductibleVAT: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [20.5] }),
      ),
      End: v.pipe(v.string(), v.metadata({ examples: ['20160831'] })),
      ExemptTurnover: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [132.63] }),
      ),
      Number: v.pipe(v.string(), v.metadata({ examples: ['153126'] })),
      PayableVAT: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [2000.5] }),
      ),
      TaxableTurnover: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [1352.63] }),
      ),
    }),
  ),
])

export type VATDeclaration = v.InferOutput<typeof VATDeclarationSchema>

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
      schema: v.partial(
        v.object({
          About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['ogm of the company'] })),
          End: v.pipe(v.string(), v.metadata({ examples: ['20181231'] })),
          Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
          Keywords: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['paris', 'comptabilité']] }),
          ),
          Level: v.pipe(
            v.picklist(['confidential', 'regular', 'public']),
            v.metadata({ examples: ['confidential'] }),
          ),
          NetIncome: v.pipe(v.number(), v.metadata({ examples: [52634.36] })),
          NetPosition: v.pipe(v.number(), v.metadata({ examples: [14580.36] })),
          Start: v.pipe(v.string(), v.metadata({ examples: ['20180101'] })),
          Tax: v.pipe(v.number(), v.metadata({ examples: [45698.36] })),
          TaxableIncome: v.pipe(v.number(), v.metadata({ examples: [869523.36] })),
          Turnover: v.pipe(v.number(), v.metadata({ examples: [1025.36] })),
        }),
      ),
    },
  },
  description: 'AccountingYear to add',
  required: true,
}
export const BSpaceRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          Logo: v.partial(
            v.object({
              Content64Encoded: v.pipe(v.string(), v.metadata({ examples: ['NIFHAZFA07GA='] })),
              Name: v.pipe(v.string(), v.metadata({ examples: ['toto.png'] })),
            }),
          ),
          Name: v.pipe(v.string(), v.metadata({ examples: ['Mon Entreprise'] })),
          TemplateSpaceId: v.pipe(v.string(), v.metadata({ examples: ['PKOJOFOFKAOKF'] })),
          Type: v.pipe(
            v.picklist(['enterprise', 'company', 'association']),
            v.metadata({ examples: ['company'] }),
          ),
        }),
      ),
    },
  },
  description: 'Space to add (except private)',
  required: true,
}
export const BankRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['pieces company'] })),
          ContractReference: v.pipe(v.string(), v.metadata({ examples: ['13587449420F'] })),
          Designation: v.pipe(v.string(), v.metadata({ examples: ['client pièces détachées'] })),
          End: v.pipe(v.string(), v.metadata({ examples: ['20190101'] })),
          Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
          Keywords: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['paris', 'comptabilité']] }),
          ),
          Level: v.pipe(
            v.picklist(['confidential', 'regular', 'public']),
            v.metadata({ examples: ['confidential'] }),
          ),
          Start: v.pipe(v.string(), v.metadata({ examples: ['20180630'] })),
        }),
      ),
    },
  },
  description: 'Bank to add (except name, class and archivaldate)',
  required: true,
}
export const BankStatementRequestBody = {
  content: {
    'application/json': {
      schema: v.union([
        v.partial(
          v.object({
            Balance: v.pipe(v.number(), v.metadata({ examples: [1352.63] })),
            DocumentId: v.pipe(v.string(), v.metadata({ examples: ['PBUFBAUBF1531'] })),
            Number: v.pipe(v.number(), v.metadata({ examples: ['10015848'] })),
            StatementDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
          }),
        ),
        v.partial(
          v.object({
            Accounting: v.partial(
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
            Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
            Balance: v.pipe(v.number(), v.metadata({ examples: [1352.63] })),
            Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
            Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
            Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
            File: v.partial(
              v.object({
                Content64Encoded: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] }),
                ),
                Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
              }),
            ),
            Number: v.pipe(v.number(), v.metadata({ examples: ['10015848'] })),
            StatementDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
            Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
          }),
        ),
      ]),
    },
    'multipart/form-data': {
      schema: v.partial(
        v.object({
          Accounting: v.partial(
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
          Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
          Balance: v.pipe(v.number(), v.metadata({ examples: [1352.63] })),
          Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
          Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
          File: v.file(),
          Number: v.pipe(v.number(), v.metadata({ examples: ['10015848'] })),
          StatementDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
          Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
        }),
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
      schema: v.partial(
        v.object({ Name: v.pipe(v.string(), v.metadata({ examples: ['Client Durand'] })) }),
      ),
    },
  },
  description: 'BusinessGroup to add',
  required: true,
}
export const CollectiveDecisionRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['ogm of the company'] })),
          Date: v.pipe(v.string(), v.metadata({ examples: ['20180202'] })),
          DividendDistributions: v.pipe(v.number(), v.metadata({ examples: [1025.36] })),
          DividendDistributionsDate: v.pipe(v.string(), v.metadata({ examples: ['20180203'] })),
          Event: v.pipe(
            v.picklist([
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
            ]),
            v.description(
              "for space type 'company' enums allowed are  'EGM','CGM','OGM','ConstituentAssembly','SolePartner','OtherEvent','Office','ExecutiveCommittee','Consulting','Board','PartnersMeeting' and for space type 'association' enums allowed are 'EGM','CGM','OGM','Other','Office','ExecutiveCommittee'",
            ),
            v.metadata({ examples: ['EGM'] }),
          ),
          Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
          Keywords: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['paris', 'comptabilité']] }),
          ),
          Level: v.pipe(
            v.picklist(['confidential', 'regular', 'public']),
            v.metadata({ examples: ['confidential'] }),
          ),
        }),
      ),
    },
  },
  description: 'CollectiveDecision to add',
  required: true,
}
export const CommonFolderRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
          ArchivalDate: v.pipe(v.string(), v.metadata({ examples: ['20160203'] })),
          Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
          Keywords: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['paris', 'comptabilité']] }),
          ),
          Level: v.pipe(
            v.picklist(['confidential', 'regular', 'public']),
            v.metadata({ examples: ['confidential'] }),
          ),
          Name: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
          Rights: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        }),
      ),
    },
  },
  description: 'Common Folder to add',
  required: true,
}
export const CompanyEntityRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          ApeCode: v.pipe(v.string(), v.metadata({ examples: ['420F'] })),
          ArchivalDate: v.pipe(v.string(), v.metadata({ examples: ['20160203'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['my brother'] })),
          LegalName: v.pipe(v.string(), v.metadata({ examples: ['Mon entreprise Dupond'] })),
          LegalStatut: v.pipe(v.string(), v.metadata({ examples: ['SAS'] })),
          Name: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
          RegistrationNumber: v.pipe(v.string(), v.metadata({ examples: ['236542158'] })),
          Type: v.pipe(v.string(), v.metadata({ examples: ['EPT'] })),
          VatNumber: v.pipe(v.string(), v.metadata({ examples: ['46546847864'] })),
        }),
      ),
    },
  },
  description: 'Company to add Name or LegalName are mandatory',
  required: true,
}
export const ContractualDocumentRequestBody = {
  content: {
    'application/json': {
      schema: v.union([
        v.partial(
          v.object({
            Amount: v.pipe(v.string(), v.metadata({ examples: ['1001.36'] })),
            Designation: v.pipe(v.string(), v.metadata({ examples: ['contrat client'] })),
            DocumentId: v.pipe(v.string(), v.metadata({ examples: ['PBUFBAUBF1531'] })),
            Reference: v.pipe(v.string(), v.metadata({ examples: ['151465AFHIA'] })),
            StartDate: v.pipe(v.string(), v.metadata({ examples: ['20181128'] })),
            Type: v.pipe(
              v.picklist([
                'contract',
                'engagement-letter',
                'amendment',
                'purchase-order',
                'delivery-order',
                'quotation',
                'other',
              ]),
              v.metadata({ examples: ['quotation'] }),
            ),
          }),
        ),
        v.partial(
          v.object({
            Accounting: v.partial(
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
            Amount: v.pipe(v.string(), v.metadata({ examples: ['1001.36'] })),
            Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
            Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
            Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
            Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
            Designation: v.pipe(v.string(), v.metadata({ examples: ['contrat client'] })),
            File: v.partial(
              v.object({
                Content64Encoded: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] }),
                ),
                Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
              }),
            ),
            Reference: v.pipe(v.string(), v.metadata({ examples: ['151465AFHIA'] })),
            StartDate: v.pipe(v.string(), v.metadata({ examples: ['20181128'] })),
            Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
            Type: v.pipe(
              v.picklist([
                'contract',
                'engagement-letter',
                'amendment',
                'purchase-order',
                'delivery-order',
                'quotation',
                'other',
              ]),
              v.metadata({ examples: ['quotation'] }),
            ),
          }),
        ),
      ]),
    },
    'multipart/form-data': {
      schema: v.partial(
        v.object({
          Accounting: v.partial(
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
          Amount: v.pipe(v.string(), v.metadata({ examples: ['1001.36'] })),
          Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
          Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
          Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
          Designation: v.pipe(v.string(), v.metadata({ examples: ['contrat client'] })),
          File: v.file(),
          Reference: v.pipe(v.string(), v.metadata({ examples: ['151465AFHIA'] })),
          StartDate: v.pipe(v.string(), v.metadata({ examples: ['20181128'] })),
          Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
          Type: v.pipe(
            v.picklist([
              'contract',
              'engagement-letter',
              'amendment',
              'purchase-order',
              'delivery-order',
              'quotation',
              'other',
            ]),
            v.metadata({ examples: ['quotation'] }),
          ),
        }),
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
      schema: v.union([
        v.partial(
          v.object({
            Amount: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [132.63] }),
            ),
            DeclarationDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
            DocumentId: v.pipe(v.string(), v.metadata({ examples: ['PBUFBAUBF1531'] })),
            Order: v.pipe(
              v.picklist([
                '1st advance',
                '2nd advance',
                '3rd advance',
                '4th advance',
                'regularization',
              ]),
              v.metadata({ examples: ['1st advance'] }),
            ),
            Rate: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [10.63] }),
            ),
            TaxBase: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [123.36] }),
            ),
          }),
        ),
        v.partial(
          v.object({
            Accounting: v.partial(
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
            Amount: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [132.63] }),
            ),
            Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
            Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
            Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
            Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
            DeclarationDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
            File: v.partial(
              v.object({
                Content64Encoded: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] }),
                ),
                Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
              }),
            ),
            Order: v.pipe(
              v.picklist([
                '1st advance',
                '2nd advance',
                '3rd advance',
                '4th advance',
                'regularization',
              ]),
              v.metadata({ examples: ['1st advance'] }),
            ),
            Rate: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [10.63] }),
            ),
            TaxBase: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [123.36] }),
            ),
            Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
          }),
        ),
      ]),
    },
    'multipart/form-data': {
      schema: v.partial(
        v.object({
          Accounting: v.partial(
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
          Amount: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [132.63] }),
          ),
          Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
          Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
          Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
          DeclarationDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
          File: v.file(),
          Order: v.pipe(
            v.picklist([
              '1st advance',
              '2nd advance',
              '3rd advance',
              '4th advance',
              'regularization',
            ]),
            v.metadata({ examples: ['1st advance'] }),
          ),
          Rate: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [10.63] }),
          ),
          TaxBase: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [123.36] }),
          ),
          Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
        }),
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
      schema: v.partial(
        v.object({
          ClientManagement: v.picklist(['no', 'manager', 'adn']),
          EmployeeAccess: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          Folders: v.array(
            v.partial(
              v.object({
                Id: v.pipe(v.string(), v.metadata({ examples: ['PK8481482'] })),
                Right: v.pipe(v.picklist(['read', 'write']), v.metadata({ examples: ['read'] })),
              }),
            ),
          ),
          GroupIds: v.array(
            v.pipe(v.string(), v.metadata({ examples: [['PJFIA84', 'PHAJHFJHA']] })),
          ),
          IsAdmin: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          Player: v.pipe(
            v.picklist(['guest', 'owner', 'manager', 'assistant', 'collaborator']),
            v.metadata({ examples: ['guest'] }),
          ),
          PlayerEnd: v.pipe(v.string(), v.metadata({ examples: ['20190601'] })),
        }),
      ),
    },
  },
  description: 'Invitation to create',
  required: true,
}
export const CustomerRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['pieces company'] })),
          CustomerNumber: v.pipe(v.string(), v.metadata({ examples: ['13587449420F'] })),
          Designation: v.pipe(v.string(), v.metadata({ examples: ['client pièces détachées'] })),
          End: v.pipe(v.string(), v.metadata({ examples: ['20190101'] })),
          Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
          Keywords: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['paris', 'comptabilité']] }),
          ),
          Level: v.pipe(
            v.picklist(['confidential', 'regular', 'public']),
            v.metadata({ examples: ['confidential'] }),
          ),
          PortfolioId: v.pipe(v.string(), v.metadata({ examples: ['T1OJFOAZ7449420F'] })),
          Start: v.pipe(v.string(), v.metadata({ examples: ['20180630'] })),
        }),
      ),
    },
  },
  description: 'Customer to add (except name, class and archivaldate)',
  required: true,
}
export const DetailsRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          Address: v.partial(
            v.object({
              City: v.pipe(v.string(), v.metadata({ examples: ['Paris'] })),
              Complement: v.pipe(v.string(), v.metadata({ examples: ['batiment A'] })),
              Country: v.pipe(v.string(), v.metadata({ examples: ['France'] })),
              Street: v.pipe(v.string(), v.metadata({ examples: ['2, rue du chateau'] })),
              ZipCode: v.pipe(v.string(), v.metadata({ examples: ['75001'] })),
            }),
          ),
          Designation: v.pipe(v.string(), v.metadata({ examples: ['Office'] })),
          Email: v.array(v.pipe(v.string(), v.metadata({ examples: [['bertrand@monmail.com']] }))),
          Phone: v.array(v.pipe(v.string(), v.metadata({ examples: [['+33606060606']] }))),
        }),
      ),
    },
  },
  description: 'Contact details to add or replace (Designation and Phone or Mail are mandatory)',
  required: true,
}
export const DocumentRequestBody = {
  content: {
    'application/json': {
      schema: v.union([
        v.partial(
          v.object({ DocumentId: v.pipe(v.string(), v.metadata({ examples: ['PBUFBAUBF1531'] })) }),
        ),
        v.partial(
          v.object({
            Accounting: v.partial(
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
            Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
            Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
            Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
            Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
            File: v.partial(
              v.object({
                Content64Encoded: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] }),
                ),
                Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
              }),
            ),
            Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
          }),
        ),
      ]),
    },
    'multipart/form-data': {
      schema: v.partial(
        v.object({
          Accounting: v.partial(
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
          Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
          Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
          Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
          File: v.file(),
          Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
        }),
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
      schema: v.object({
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
    },
    'multipart/form-data': {
      schema: v.object({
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
    },
  },
  description: 'Document to add',
  required: true,
}
export const EmployeeRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['pieces company'] })),
          ContractType: v.pipe(v.string(), v.metadata({ examples: ['01'] })),
          EmployeeNumber: v.pipe(v.string(), v.metadata({ examples: ['13587FAZCD420F'] })),
          End: v.pipe(v.string(), v.metadata({ examples: ['20190101'] })),
          Function: v.pipe(v.string(), v.metadata({ examples: ['commercial'] })),
          Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
          Keywords: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['paris', 'comptabilité']] }),
          ),
          Level: v.pipe(
            v.picklist(['confidential', 'regular', 'public']),
            v.metadata({ examples: ['confidential'] }),
          ),
          PostalMail: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          SSNumber: v.pipe(v.string(), v.metadata({ examples: ['1542012365985215'] })),
          Start: v.pipe(v.string(), v.metadata({ examples: ['20180630'] })),
        }),
      ),
    },
  },
  description: 'Employee to add (except name, class and archivaldate)',
  required: true,
}
export const ExpenseProofRequestBody = {
  content: {
    'application/json': {
      schema: v.union([
        v.partial(
          v.object({
            Account: v.pipe(
              v.picklist(['CAB', 'IKM', 'PRK', 'TXI', 'VOY', 'PTT', 'FHR', 'DIV', 'RES']),
              v.metadata({ examples: ['CAB'] }),
            ),
            ArchivalDate: v.pipe(v.string(), v.metadata({ examples: [20211231] })),
            BeforeVAT: v.pipe(v.number(), v.metadata({ examples: [1000] })),
            DocumentId: v.pipe(v.string(), v.metadata({ examples: ['PBUFBAUBF1531'] })),
            ExpenseDate: v.pipe(v.string(), v.metadata({ examples: ['20200202'] })),
            ExpenseReportId: v.pipe(v.string(), v.metadata({ examples: ['PFOIAHF874984'] })),
            Provider: v.pipe(v.string(), v.metadata({ examples: ['G7'] })),
            Reason: v.pipe(v.string(), v.metadata({ examples: ['taxi'] })),
            Status: v.pipe(v.picklist(['R', 'V', 'W']), v.metadata({ examples: ['R'] })),
            VAT: v.pipe(v.number(), v.metadata({ examples: [19.5] })),
          }),
        ),
        v.partial(
          v.object({
            Account: v.pipe(
              v.picklist(['CAB', 'IKM', 'PRK', 'TXI', 'VOY', 'PTT', 'FHR', 'DIV', 'RES']),
              v.metadata({ examples: ['CAB'] }),
            ),
            Accounting: v.partial(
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
            ArchivalDate: v.pipe(v.string(), v.metadata({ examples: [20211231] })),
            Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
            BeforeVAT: v.pipe(v.number(), v.metadata({ examples: [1000] })),
            Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
            Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
            Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
            ExpenseDate: v.pipe(v.string(), v.metadata({ examples: ['20200202'] })),
            ExpenseReportId: v.pipe(v.string(), v.metadata({ examples: ['PFOIAHF874984'] })),
            File: v.partial(
              v.object({
                Content64Encoded: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] }),
                ),
                Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
              }),
            ),
            Provider: v.pipe(v.string(), v.metadata({ examples: ['G7'] })),
            Reason: v.pipe(v.string(), v.metadata({ examples: ['taxi'] })),
            Status: v.pipe(v.picklist(['R', 'V', 'W']), v.metadata({ examples: ['R'] })),
            Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
            VAT: v.pipe(v.number(), v.metadata({ examples: [19.5] })),
          }),
        ),
      ]),
    },
    'multipart/form-data': {
      schema: v.partial(
        v.object({
          Account: v.pipe(
            v.picklist(['CAB', 'IKM', 'PRK', 'TXI', 'VOY', 'PTT', 'FHR', 'DIV', 'RES']),
            v.metadata({ examples: ['CAB'] }),
          ),
          Accounting: v.partial(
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
          ArchivalDate: v.pipe(v.string(), v.metadata({ examples: [20211231] })),
          Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
          BeforeVAT: v.pipe(v.number(), v.metadata({ examples: [1000] })),
          Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
          Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
          ExpenseDate: v.pipe(v.string(), v.metadata({ examples: ['20200202'] })),
          ExpenseReportId: v.pipe(v.string(), v.metadata({ examples: ['PFOIAHF874984'] })),
          File: v.file(),
          Provider: v.pipe(v.string(), v.metadata({ examples: ['G7'] })),
          Reason: v.pipe(v.string(), v.metadata({ examples: ['taxi'] })),
          Status: v.pipe(v.picklist(['R', 'V', 'W']), v.metadata({ examples: ['R'] })),
          Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
          VAT: v.pipe(v.number(), v.metadata({ examples: [19.5] })),
        }),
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
      schema: v.union([
        v.partial(
          v.object({
            BeforeVAT: v.pipe(v.number(), v.metadata({ examples: [1000] })),
            Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
            DocumentId: v.pipe(v.string(), v.metadata({ examples: ['PBUFBAUBF1531'] })),
            ExpenseDate: v.pipe(v.string(), v.metadata({ examples: ['20200202'] })),
            InclVAT: v.pipe(v.number(), v.metadata({ examples: [1200] })),
            ProcessingDate: v.pipe(v.string(), v.metadata({ examples: ['20200203'] })),
            VAT: v.pipe(v.number(), v.metadata({ examples: [19.5] })),
          }),
        ),
        v.partial(
          v.object({
            Accounting: v.partial(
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
            Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
            BeforeVAT: v.pipe(v.number(), v.metadata({ examples: [1000] })),
            Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
            Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
            Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
            ExpenseDate: v.pipe(v.string(), v.metadata({ examples: ['20200202'] })),
            File: v.partial(
              v.object({
                Content64Encoded: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] }),
                ),
                Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
              }),
            ),
            InclVAT: v.pipe(v.number(), v.metadata({ examples: [1200] })),
            ProcessingDate: v.pipe(v.string(), v.metadata({ examples: ['20200203'] })),
            Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
            VAT: v.pipe(v.number(), v.metadata({ examples: [19.5] })),
          }),
        ),
      ]),
    },
    'multipart/form-data': {
      schema: v.partial(
        v.object({
          Accounting: v.partial(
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
          Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
          BeforeVAT: v.pipe(v.number(), v.metadata({ examples: [1000] })),
          Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
          Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
          ExpenseDate: v.pipe(v.string(), v.metadata({ examples: ['20200202'] })),
          File: v.file(),
          InclVAT: v.pipe(v.number(), v.metadata({ examples: [1200] })),
          ProcessingDate: v.pipe(v.string(), v.metadata({ examples: ['20200203'] })),
          Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
          VAT: v.pipe(v.number(), v.metadata({ examples: [19.5] })),
        }),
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
      schema: v.partial(
        v.object({
          About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
          ArchivalDate: v.pipe(v.string(), v.metadata({ examples: ['20160203'] })),
          Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
          Keywords: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['paris', 'comptabilité']] }),
          ),
          Level: v.pipe(
            v.picklist(['confidential', 'regular', 'public']),
            v.metadata({ examples: ['confidential'] }),
          ),
          Name: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
        }),
      ),
    },
  },
  description: 'Folder to add',
  required: true,
}
export const GroupRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          EndDate: v.pipe(v.string(), v.metadata({ examples: ['20160203'] })),
          Name: v.pipe(v.string(), v.metadata({ examples: ['RH'] })),
        }),
      ),
    },
  },
  description: 'Group',
  required: true,
}
export const HubDocumentsRequestBody = {
  content: {
    'application/json': {
      schema: v.object({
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
    },
    'multipart/form-data': {
      schema: v.object({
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
    },
  },
  description: 'Document to add',
  required: true,
}
export const InsuranceRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['pieces company'] })),
          CustomerNumber: v.pipe(v.string(), v.metadata({ examples: ['13587449420F'] })),
          Designation: v.pipe(v.string(), v.metadata({ examples: ['client pièces détachées'] })),
          End: v.pipe(v.string(), v.metadata({ examples: ['20190101'] })),
          Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
          Keywords: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['paris', 'comptabilité']] }),
          ),
          Level: v.pipe(
            v.picklist(['confidential', 'regular', 'public']),
            v.metadata({ examples: ['confidential'] }),
          ),
          PolicyNumber: v.pipe(v.string(), v.metadata({ examples: ['1358'] })),
          Start: v.pipe(v.string(), v.metadata({ examples: ['20180630'] })),
        }),
      ),
    },
  },
  description: 'Insurance to add (except name, class and archivaldate)',
  required: true,
}
export const InvoiceRequestBody = {
  content: {
    'application/json': {
      schema: v.union([
        v.partial(
          v.object({
            BeforeVAT: v.pipe(v.number(), v.metadata({ examples: [1000] })),
            Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
            DocumentId: v.pipe(v.string(), v.metadata({ examples: ['PBUFBAUBF1531'] })),
            DueDate: v.pipe(v.string(), v.metadata({ examples: [20190130] })),
            InclVAT: v.pipe(v.number(), v.metadata({ examples: [1200] })),
            InvoiceDate: v.pipe(v.string(), v.metadata({ examples: ['20200202'] })),
            Number: v.pipe(v.string(), v.metadata({ examples: ['036459879874'] })),
            PaymentDate: v.pipe(v.string(), v.metadata({ examples: [20190131] })),
            Type: v.pipe(
              v.picklist([
                'commercial-invoice',
                'credit-note',
                'amending-invoice',
                'self-billing',
                'credit-self-billing',
                'down-payment-invoice',
                'informations-invoice',
              ]),
              v.metadata({ examples: ['commercial-invoice'] }),
            ),
            VAT: v.pipe(v.number(), v.metadata({ examples: [19.5] })),
          }),
        ),
        v.partial(
          v.object({
            Accounting: v.partial(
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
            Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
            BeforeVAT: v.pipe(v.number(), v.metadata({ examples: [1000] })),
            Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
            Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
            Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
            DueDate: v.pipe(v.string(), v.metadata({ examples: [20190130] })),
            File: v.partial(
              v.object({
                Content64Encoded: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] }),
                ),
                Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
              }),
            ),
            InclVAT: v.pipe(v.number(), v.metadata({ examples: [1200] })),
            InvoiceDate: v.pipe(v.string(), v.metadata({ examples: ['20200202'] })),
            Number: v.pipe(v.string(), v.metadata({ examples: ['036459879874'] })),
            PaymentDate: v.pipe(v.string(), v.metadata({ examples: [20190131] })),
            Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
            Type: v.pipe(
              v.picklist([
                'commercial-invoice',
                'credit-note',
                'amending-invoice',
                'self-billing',
                'credit-self-billing',
                'down-payment-invoice',
                'informations-invoice',
              ]),
              v.metadata({ examples: ['commercial-invoice'] }),
            ),
            VAT: v.pipe(v.number(), v.metadata({ examples: [19.5] })),
          }),
        ),
      ]),
    },
    'multipart/form-data': {
      schema: v.partial(
        v.object({
          Accounting: v.partial(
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
          Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
          BeforeVAT: v.pipe(v.number(), v.metadata({ examples: [1000] })),
          Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
          Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
          DueDate: v.pipe(v.string(), v.metadata({ examples: [20190130] })),
          File: v.file(),
          InclVAT: v.pipe(v.number(), v.metadata({ examples: [1200] })),
          InvoiceDate: v.pipe(v.string(), v.metadata({ examples: ['20200202'] })),
          Number: v.pipe(v.string(), v.metadata({ examples: ['036459879874'] })),
          PaymentDate: v.pipe(v.string(), v.metadata({ examples: [20190131] })),
          Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
          Type: v.pipe(
            v.picklist([
              'commercial-invoice',
              'credit-note',
              'amending-invoice',
              'self-billing',
              'credit-self-billing',
              'down-payment-invoice',
              'informations-invoice',
            ]),
            v.metadata({ examples: ['commercial-invoice'] }),
          ),
          VAT: v.pipe(v.number(), v.metadata({ examples: [19.5] })),
        }),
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
      schema: v.partial(
        v.object({
          About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
          Amount: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1000] }),
          ),
          Category: v.pipe(
            v.picklist([
              'debt spreading',
              'bank loan',
              'current account',
              'overdraft agreement',
              'leasing',
              'obligation',
            ]),
            v.metadata({ examples: ['debt spreading'] }),
          ),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['pieces company'] })),
          Designation: v.pipe(v.string(), v.metadata({ examples: ['emprunt entreprise'] })),
          DueAmount: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1000.6] }),
          ),
          End: v.pipe(v.string(), v.metadata({ examples: ['20190101'] })),
          Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
          Keywords: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['paris', 'comptabilité']] }),
          ),
          Level: v.pipe(
            v.picklist(['confidential', 'regular', 'public']),
            v.metadata({ examples: ['confidential'] }),
          ),
          MonthsNumber: v.pipe(v.number(), v.metadata({ examples: [12] })),
          Rate: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [2.5] }),
          ),
          Start: v.pipe(v.string(), v.metadata({ examples: ['20180630'] })),
          TotalCost: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [10200] }),
          ),
        }),
      ),
    },
  },
  description: 'Loan to add (except name, class and archivaldate)',
  required: true,
}
export const LogsRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({ Enabled: v.pipe(v.boolean(), v.metadata({ examples: [true] })) }),
      ),
    },
  },
  description: 'State of activation of the logs',
}
export const MailingDocumentRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          Address: v.partial(
            v.object({
              City: v.pipe(v.string(), v.metadata({ examples: ['Paris'] })),
              Complement: v.pipe(v.string(), v.metadata({ examples: ['batiment A'] })),
              Country: v.pipe(v.string(), v.metadata({ examples: ['France'] })),
              Street: v.pipe(v.string(), v.metadata({ examples: ['2, rue du chateau'] })),
              ZipCode: v.pipe(v.string(), v.metadata({ examples: ['75001'] })),
            }),
          ),
          Name: v.pipe(v.string(), v.metadata({ examples: ['Société Dupond'] })),
        }),
      ),
    },
  },
  description: 'document to send by mail',
  required: true,
}
export const MenuDocumentsRequestBody = {
  content: {
    'application/json': {
      schema: v.object({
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
    },
    'multipart/form-data': {
      schema: v.object({
        Author: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] }))),
        Comment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['my document'] }))),
        Date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20161203'] }))),
        File: v.file(),
        Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
      }),
    },
  },
  description: 'Document to add',
  required: true,
}
export const MessageRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          Level: v.pipe(
            v.picklist(['confidential', 'regular']),
            v.metadata({ examples: ['confidential'] }),
          ),
          MessageDate: v.pipe(v.string(), v.metadata({ examples: ['20160203'] })),
          Notify: v.partial(
            v.object({
              How: v.pipe(v.picklist(['std', 'mail', 'sms']), v.metadata({ examples: ['sms'] })),
              MemberIds: v.array(
                v.pipe(v.string(), v.metadata({ examples: [['PJOFJAFJAOJ', 'PJFJAPJF']] })),
              ),
            }),
          ),
          Text: v.pipe(v.string(), v.metadata({ examples: ['<p> hello world </p>'] })),
        }),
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
      schema: v.intersect([
        v.partial(
          v.object({
            Right: v.pipe(
              v.picklist(['write', 'read', 'none']),
              v.metadata({ examples: ['write'] }),
            ),
          }),
        ),
        v.partial(
          v.object({
            About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
            Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
            Keywords: v.pipe(
              v.array(v.string()),
              v.metadata({ examples: [['paris', 'comptabilité']] }),
            ),
            Level: v.pipe(
              v.picklist(['confidential', 'regular', 'public']),
              v.metadata({ examples: ['confidential'] }),
            ),
          }),
        ),
      ]),
    },
  },
  description: 'Access to modify',
  required: true,
}
export const ModifyAccountingYearRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['ogm of the company'] })),
          End: v.pipe(v.string(), v.metadata({ examples: ['20181231'] })),
          Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
          Keywords: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['paris', 'comptabilité']] }),
          ),
          Level: v.pipe(
            v.picklist(['confidential', 'regular', 'public']),
            v.metadata({ examples: ['confidential'] }),
          ),
          NetIncome: v.pipe(v.number(), v.metadata({ examples: [52634.36] })),
          NetPosition: v.pipe(v.number(), v.metadata({ examples: [14580.36] })),
          Start: v.pipe(v.string(), v.metadata({ examples: ['20180101'] })),
          Tax: v.pipe(v.number(), v.metadata({ examples: [45698.36] })),
          TaxableIncome: v.pipe(v.number(), v.metadata({ examples: [869523.36] })),
          Turnover: v.pipe(v.number(), v.metadata({ examples: [1025.36] })),
        }),
      ),
    },
  },
  description: 'Accounting year to modify (except name, class and archivaldate)',
  required: true,
}
export const ModifyBankRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['pieces company'] })),
          ContractReference: v.pipe(v.string(), v.metadata({ examples: ['13587449420F'] })),
          Designation: v.pipe(v.string(), v.metadata({ examples: ['client pièces détachées'] })),
          End: v.pipe(v.string(), v.metadata({ examples: ['20190101'] })),
          Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
          Keywords: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['paris', 'comptabilité']] }),
          ),
          Level: v.pipe(
            v.picklist(['confidential', 'regular', 'public']),
            v.metadata({ examples: ['confidential'] }),
          ),
          Start: v.pipe(v.string(), v.metadata({ examples: ['20180630'] })),
        }),
      ),
    },
  },
  description: 'Bank to modify (except name, class and archivaldate)',
  required: true,
}
export const ModifyBankStatementRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          Balance: v.pipe(v.number(), v.metadata({ examples: [1352.63] })),
          Number: v.pipe(v.number(), v.metadata({ examples: ['10015848'] })),
          StatementDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
        }),
      ),
    },
  },
  description: 'A bank statement to modify',
}
export const ModifyBusinessGroupRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({ Name: v.pipe(v.string(), v.metadata({ examples: ['Client Durand'] })) }),
      ),
    },
  },
  description: 'BusinessGroup to modify',
  required: true,
}
export const ModifyCFolderRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
          ArchivalDate: v.pipe(v.string(), v.metadata({ examples: ['20160203'] })),
          Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
          Keywords: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['paris', 'comptabilité']] }),
          ),
          Level: v.pipe(
            v.picklist(['confidential', 'regular', 'public']),
            v.metadata({ examples: ['confidential'] }),
          ),
          Name: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
        }),
      ),
    },
  },
  description: 'Folder to modify',
  required: true,
}
export const ModifyCollectiveDecisionRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['ogm of the company'] })),
          Date: v.pipe(v.string(), v.metadata({ examples: ['20180202'] })),
          DividendDistributions: v.pipe(v.number(), v.metadata({ examples: [1025.36] })),
          DividendDistributionsDate: v.pipe(v.string(), v.metadata({ examples: ['20180203'] })),
          Event: v.pipe(
            v.picklist([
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
            ]),
            v.description(
              "for space type 'company' enums allowed are  'EGM','CGM','OGM','ConstituentAssembly','SolePartner','OtherEvent','Office','ExecutiveCommittee','Consulting','Board','PartnersMeeting' and for space type 'association' enums allowed are 'EGM','CGM','OGM','Other','Office','ExecutiveCommittee'",
            ),
            v.metadata({ examples: ['EGM'] }),
          ),
          Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
          Keywords: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['paris', 'comptabilité']] }),
          ),
          Level: v.pipe(
            v.picklist(['confidential', 'regular', 'public']),
            v.metadata({ examples: ['confidential'] }),
          ),
        }),
      ),
    },
  },
  description: 'Collective decision to modify (except name, class and archivaldate)',
  required: true,
}
export const ModifyCompanyEntityRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          ApeCode: v.pipe(v.string(), v.metadata({ examples: ['420F'] })),
          ArchivalDate: v.pipe(v.string(), v.metadata({ examples: ['20160203'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['my brother'] })),
          LegalName: v.pipe(v.string(), v.metadata({ examples: ['Mon entreprise Dupond'] })),
          LegalStatut: v.pipe(v.string(), v.metadata({ examples: ['SAS'] })),
          Name: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
          RegistrationNumber: v.pipe(v.string(), v.metadata({ examples: ['236542158'] })),
          Type: v.pipe(v.string(), v.metadata({ examples: ['EPT'] })),
          VatNumber: v.pipe(v.string(), v.metadata({ examples: ['46546847864'] })),
        }),
      ),
    },
  },
  description: 'Company entity to modify',
  required: true,
}
export const ModifyContractualDocumentRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          Amount: v.pipe(v.string(), v.metadata({ examples: ['1001.36'] })),
          Designation: v.pipe(v.string(), v.metadata({ examples: ['contrat client'] })),
          Reference: v.pipe(v.string(), v.metadata({ examples: ['151465AFHIA'] })),
          StartDate: v.pipe(v.string(), v.metadata({ examples: ['20181128'] })),
          Type: v.pipe(
            v.picklist([
              'contract',
              'engagement-letter',
              'amendment',
              'purchase-order',
              'delivery-order',
              'quotation',
              'other',
            ]),
            v.metadata({ examples: ['quotation'] }),
          ),
        }),
      ),
    },
  },
  description: 'A contractual document to modify',
}
export const ModifyCorporateTaxDeclarationRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          Amount: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [132.63] }),
          ),
          DeclarationDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
          Order: v.pipe(
            v.picklist([
              '1st advance',
              '2nd advance',
              '3rd advance',
              '4th advance',
              'regularization',
            ]),
            v.metadata({ examples: ['1st advance'] }),
          ),
          Rate: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [10.63] }),
          ),
          TaxBase: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [123.36] }),
          ),
        }),
      ),
    },
  },
  description: 'A Corporate Tax Declaration to modify',
}
export const ModifyCustomerRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['pieces company'] })),
          CustomerNumber: v.pipe(v.string(), v.metadata({ examples: ['13587449420F'] })),
          Designation: v.pipe(v.string(), v.metadata({ examples: ['client pièces détachées'] })),
          End: v.pipe(v.string(), v.metadata({ examples: ['20190101'] })),
          Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
          KeepOld: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          Keywords: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['paris', 'comptabilité']] }),
          ),
          Level: v.pipe(
            v.picklist(['confidential', 'regular', 'public']),
            v.metadata({ examples: ['confidential'] }),
          ),
          PortfolioId: v.pipe(v.string(), v.metadata({ examples: ['T1OJFOAZ7449420F'] })),
          SecondaryPortfolioId: v.pipe(v.string(), v.metadata({ examples: ['T1OJFOAZ7449420F'] })),
          Start: v.pipe(v.string(), v.metadata({ examples: ['20180630'] })),
        }),
      ),
    },
  },
  description: 'Customer to modify (except name, class and archivaldate)',
  required: true,
}
export const ModifyCustomerContRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          Groups: v.pipe(
            v.union([
              v.literal('tax'),
              v.literal('wealth management'),
              v.literal('social'),
              v.literal('social manager'),
              v.literal('purchases'),
              v.literal('sales'),
              v.literal('legal'),
              v.literal('accounting'),
            ]),
            v.metadata({ examples: [['social', 'legal']] }),
          ),
          IsAdmin: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          Role: v.pipe(
            v.picklist(['collaborator', 'assistant', 'empty']),
            v.metadata({ examples: ['collaborator'] }),
          ),
        }),
      ),
    },
  },
  description: 'Customer contract to modify',
  required: true,
}
export const ModifyDocumentRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          Accounting: v.partial(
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
              YearMonth: v.pipe(v.string(), v.metadata({ examples: [201802] })),
            }),
          ),
          Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
          Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
          Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
          Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
        }),
      ),
    },
  },
  description: 'document to modify (except name, class and archivaldate)',
  required: true,
}
export const ModifyEmailProfileRequestBody = {
  content: {
    'application/json': {
      schema: v.union([
        v.partial(
          v.object({ Email: v.pipe(v.string(), v.metadata({ examples: ['paule@durand.fr'] })) }),
        ),
        v.partial(
          v.object({
            Email: v.pipe(v.string(), v.metadata({ examples: ['paule@durand.fr'] })),
            EmailCode: v.pipe(v.string(), v.metadata({ examples: ['1256'] })),
            SMSCode: v.pipe(v.string(), v.metadata({ examples: ['FAHF'] })),
          }),
        ),
      ]),
    },
  },
  description: 'Email to modify',
  required: true,
}
export const ModifyEmployeeRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['pieces company'] })),
          ContractType: v.pipe(v.string(), v.metadata({ examples: ['01'] })),
          EmployeeNumber: v.pipe(v.string(), v.metadata({ examples: ['13587FAZCD420F'] })),
          End: v.pipe(v.string(), v.metadata({ examples: ['20190101'] })),
          Function: v.pipe(v.string(), v.metadata({ examples: ['commercial'] })),
          Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
          Keywords: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['paris', 'comptabilité']] }),
          ),
          Level: v.pipe(
            v.picklist(['confidential', 'regular', 'public']),
            v.metadata({ examples: ['confidential'] }),
          ),
          PostalMail: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          SSNumber: v.pipe(v.string(), v.metadata({ examples: ['1542012365985215'] })),
          Start: v.pipe(v.string(), v.metadata({ examples: ['20180630'] })),
        }),
      ),
    },
  },
  description: 'Employee to modify (except name, class and archivaldate)',
  required: true,
}
export const ModifyExpenseProofRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          Account: v.pipe(
            v.picklist(['CAB', 'IKM', 'PRK', 'TXI', 'VOY', 'PTT', 'FHR', 'DIV', 'RES']),
            v.metadata({ examples: ['CAB'] }),
          ),
          ArchivalDate: v.pipe(v.string(), v.metadata({ examples: [20211231] })),
          BeforeVAT: v.pipe(v.number(), v.metadata({ examples: [1000] })),
          ExpenseDate: v.pipe(v.string(), v.metadata({ examples: ['20200202'] })),
          ExpenseReportId: v.pipe(v.string(), v.metadata({ examples: ['PFOIAHF874984'] })),
          Provider: v.pipe(v.string(), v.metadata({ examples: ['G7'] })),
          Reason: v.pipe(v.string(), v.metadata({ examples: ['taxi'] })),
          Status: v.pipe(v.picklist(['R', 'V', 'W']), v.metadata({ examples: ['R'] })),
          VAT: v.pipe(v.number(), v.metadata({ examples: [19.5] })),
        }),
      ),
    },
  },
  description: 'An expense proof to modify',
}
export const ModifyExpenseReportRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          BeforeVAT: v.pipe(v.number(), v.metadata({ examples: [1000] })),
          ExpenseDate: v.pipe(v.string(), v.metadata({ examples: ['20200202'] })),
          InclVAT: v.pipe(v.number(), v.metadata({ examples: [1200] })),
          ProcessingDate: v.pipe(v.string(), v.metadata({ examples: ['20200203'] })),
          VAT: v.pipe(v.number(), v.metadata({ examples: [19.5] })),
        }),
      ),
    },
  },
  description: 'An expense report to modify',
}
export const ModifyFolderRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
          Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
          Keywords: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['paris', 'comptabilité']] }),
          ),
          Level: v.pipe(
            v.picklist(['confidential', 'regular', 'public']),
            v.metadata({ examples: ['confidential'] }),
          ),
        }),
      ),
    },
  },
  description: 'Folder to modify (except Name, Class,ModificationDate and ArchivalDate)',
  required: true,
}
export const ModifyFolderGroupRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          Right: v.pipe(v.picklist(['read', 'write']), v.metadata({ examples: ['read'] })),
        }),
      ),
    },
  },
  description: 'Group to modify to add folder access',
  required: true,
}
export const ModifyGroupRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          EndDate: v.pipe(v.string(), v.metadata({ examples: ['20160203'] })),
          Name: v.pipe(v.string(), v.metadata({ examples: ['RH'] })),
        }),
      ),
    },
  },
  description: 'Group to modify',
  required: true,
}
export const ModifyInsuranceRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['pieces company'] })),
          CustomerNumber: v.pipe(v.string(), v.metadata({ examples: ['13587449420F'] })),
          Designation: v.pipe(v.string(), v.metadata({ examples: ['client pièces détachées'] })),
          End: v.pipe(v.string(), v.metadata({ examples: ['20190101'] })),
          Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
          Keywords: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['paris', 'comptabilité']] }),
          ),
          Level: v.pipe(
            v.picklist(['confidential', 'regular', 'public']),
            v.metadata({ examples: ['confidential'] }),
          ),
          PolicyNumber: v.pipe(v.string(), v.metadata({ examples: ['1358'] })),
          Start: v.pipe(v.string(), v.metadata({ examples: ['20180630'] })),
        }),
      ),
    },
  },
  description: 'Insurance to modify (except name, class and archivaldate)',
  required: true,
}
export const ModifyInvoiceRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          BeforeVAT: v.pipe(v.number(), v.metadata({ examples: [1000] })),
          DueDate: v.pipe(v.string(), v.metadata({ examples: [20190130] })),
          InclVAT: v.pipe(v.number(), v.metadata({ examples: [1200] })),
          InvoiceDate: v.pipe(v.string(), v.metadata({ examples: ['20200202'] })),
          Number: v.pipe(v.string(), v.metadata({ examples: ['036459879874'] })),
          PaymentDate: v.pipe(v.string(), v.metadata({ examples: [20190131] })),
          Type: v.pipe(
            v.picklist([
              'commercial-invoice',
              'credit-note',
              'amending-invoice',
              'self-billing',
              'credit-self-billing',
              'down-payment-invoice',
              'informations-invoice',
            ]),
            v.metadata({ examples: ['commercial-invoice'] }),
          ),
          VAT: v.pipe(v.number(), v.metadata({ examples: [19.5] })),
        }),
      ),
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
      schema: v.partial(
        v.object({
          About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
          Amount: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1000] }),
          ),
          Category: v.pipe(
            v.picklist([
              'debt spreading',
              'bank loan',
              'current account',
              'overdraft agreement',
              'leasing',
              'obligation',
            ]),
            v.metadata({ examples: ['debt spreading'] }),
          ),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['pieces company'] })),
          Designation: v.pipe(v.string(), v.metadata({ examples: ['emprunt entreprise'] })),
          DueAmount: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1000.6] }),
          ),
          End: v.pipe(v.string(), v.metadata({ examples: ['20190101'] })),
          Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
          Keywords: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['paris', 'comptabilité']] }),
          ),
          Level: v.pipe(
            v.picklist(['confidential', 'regular', 'public']),
            v.metadata({ examples: ['confidential'] }),
          ),
          MonthsNumber: v.pipe(v.number(), v.metadata({ examples: [12] })),
          Rate: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [2.5] }),
          ),
          Start: v.pipe(v.string(), v.metadata({ examples: ['20180630'] })),
          TotalCost: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [10200] }),
          ),
        }),
      ),
    },
  },
  description: 'Loan to modify (except name, class and archivaldate)',
  required: true,
}
export const ModifyMessageRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          Level: v.pipe(
            v.picklist(['confidential', 'regular']),
            v.metadata({ examples: ['confidential'] }),
          ),
          MessageDate: v.pipe(v.string(), v.metadata({ examples: ['20160203'] })),
          Notify: v.partial(
            v.object({
              How: v.pipe(v.picklist(['std', 'mail', 'sms']), v.metadata({ examples: ['sms'] })),
              MemberIds: v.array(
                v.pipe(v.string(), v.metadata({ examples: [['PJOFJAFJAOJ', 'PJFJAPJF']] })),
              ),
            }),
          ),
          Text: v.pipe(v.string(), v.metadata({ examples: ['<p> hello world </p>'] })),
        }),
      ),
    },
  },
  description: 'Message to modify (except Author and ModificationAuthor)',
  required: true,
}
export const ModifyMobileProfileRequestBody = {
  content: {
    'application/json': {
      schema: v.union([
        v.partial(
          v.object({ Mobile: v.pipe(v.string(), v.metadata({ examples: [33606060606] })) }),
        ),
        v.partial(
          v.object({
            Mobile: v.pipe(v.string(), v.metadata({ examples: [33606060606] })),
            Password: v.pipe(v.string(), v.metadata({ examples: ['azerty'] })),
            SMSCode: v.pipe(v.string(), v.metadata({ examples: ['FAHF'] })),
          }),
        ),
      ]),
    },
  },
  description: 'Mobile to modify',
  required: true,
}
export const ModifyOtherTaxRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          Amount: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [132.63] }),
          ),
          DeclarationDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
          Reference: v.pipe(v.string(), v.metadata({ examples: ['décla CFE'] })),
        }),
      ),
    },
  },
  description: 'A  Tax Declaration to modify',
}
export const ModifyPasswordRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          Comment: v.pipe(v.string(), v.metadata({ examples: ['mon compte google'] })),
          Designation: v.pipe(v.string(), v.metadata({ examples: ['compte google'] })),
          Ident: v.pipe(v.string(), v.metadata({ examples: ['test'] })),
          Link: v.pipe(v.string(), v.metadata({ examples: ['www.google.fr'] })),
          Password: v.pipe(v.string(), v.metadata({ examples: ['azerty'] })),
        }),
      ),
    },
  },
  description: 'Password to modify',
  required: true,
}
export const ModifyPayrollRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          Begin: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
          EmployeeContributions: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1352.63] }),
          ),
          EmployerContributions: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [132.63] }),
          ),
          End: v.pipe(v.string(), v.metadata({ examples: ['20160831'] })),
          NetAmount: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1005.63] }),
          ),
          TotalGrossAmount: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1548.63] }),
          ),
        }),
      ),
    },
  },
  description: 'A payroll to modify',
}
export const ModifyPayslipRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          Begin: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
          EmployeeContributions: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [2000.5] }),
          ),
          EmployerContributions: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [400.5] }),
          ),
          End: v.pipe(v.string(), v.metadata({ examples: ['20160831'] })),
          FixedGrossAmount: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1352.63] }),
          ),
          NetAmount: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1005.63] }),
          ),
          TotalGrossAmount: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1548.63] }),
          ),
          Vacation: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [20.5] }),
          ),
          VariableGrossAmount: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [132.63] }),
          ),
        }),
      ),
    },
  },
  description: 'A payslip to modify',
}
export const ModifyPersonRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          Address: v.partial(
            v.object({
              City: v.pipe(v.string(), v.metadata({ examples: ['Paris'] })),
              Complement: v.pipe(v.string(), v.metadata({ examples: ['batiment A'] })),
              Country: v.pipe(v.string(), v.metadata({ examples: ['France'] })),
              Street: v.pipe(v.string(), v.metadata({ examples: ['2, rue du chateau'] })),
              ZipCode: v.pipe(v.string(), v.metadata({ examples: ['75001'] })),
            }),
          ),
          ArchivalDate: v.pipe(v.string(), v.metadata({ examples: ['20160203'] })),
          Birth: v.partial(
            v.object({
              Date: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [19671231] })),
              Place: v.pipe(v.string(), v.metadata({ examples: ['Lille'] })),
            }),
          ),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['my brother'] })),
          Email: v.pipe(v.string(), v.metadata({ examples: ['bertrand@monmail.com'] })),
          FirstName: v.pipe(v.string(), v.metadata({ examples: ['Bertrand'] })),
          Mobile: v.pipe(v.string(), v.metadata({ examples: ['+33606060606'] })),
          Name: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
          Sex: v.pipe(v.picklist(['male', 'female']), v.metadata({ examples: ['male'] })),
        }),
      ),
    },
  },
  description: 'Person to modify',
  required: true,
}
export const ModifyPlayerRequestBody = {
  content: {
    'application/json': {
      schema: v.object({
        ClientManagement: v.optional(v.picklist(['no', 'manager', 'adn'])),
        IsAdmin: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
        Player: v.pipe(
          v.picklist(['guest', 'owner', 'manager', 'assistant', 'collaborator']),
          v.metadata({ examples: ['guest'] }),
        ),
        PlayerEnd: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20210203'] }))),
      }),
    },
  },
  description: 'Person to modify',
  required: true,
}
export const ModifyPortfolioRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          Apply: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          Groups: v.pipe(
            v.union([
              v.literal('tax'),
              v.literal('wealth management'),
              v.literal('social'),
              v.literal('social manager'),
              v.literal('purchases'),
              v.literal('sales'),
              v.literal('legal'),
              v.literal('accounting'),
            ]),
            v.metadata({ examples: [['social', 'legal']] }),
          ),
          IsAdmin: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          Role: v.pipe(
            v.picklist(['collaborator', 'assistant', 'empty']),
            v.metadata({ examples: ['collaborator'] }),
          ),
        }),
      ),
    },
  },
  description: 'Portfolio to modify',
  required: true,
}
export const ModifyProfessionalVehicleRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
          Brand: v.pipe(v.string(), v.metadata({ examples: ['Renault'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['Peugeot Lyon'] })),
          CompanyTax: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          DateIn: v.pipe(v.string(), v.metadata({ examples: ['20201802'] })),
          DateOut: v.pipe(v.string(), v.metadata({ examples: ['20201802'] })),
          Designation: v.pipe(v.string(), v.metadata({ examples: ['peugeot siège'] })),
          Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
          Keywords: v.pipe(v.array(v.string()), v.metadata({ examples: [['paris', 'clio']] })),
          Level: v.pipe(
            v.picklist(['confidential', 'regular', 'public']),
            v.metadata({ examples: ['confidential'] }),
          ),
          Model: v.pipe(v.string(), v.metadata({ examples: ['Clio'] })),
          RegistrationDate: v.pipe(v.string(), v.metadata({ examples: ['20181231'] })),
          RegistrationNumber: v.pipe(v.string(), v.metadata({ examples: ['AA001AA'] })),
          Type: v.pipe(v.string(), v.metadata({ examples: ['car'] })),
          Value: v.pipe(v.number(), v.metadata({ examples: [1500.23] })),
        }),
      ),
    },
  },
  description: 'Professional vehicle to modify (except name, class and archivaldate)',
  required: true,
}
export const ModifyProfileRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          Birth: v.partial(
            v.object({
              City: v.pipe(v.string(), v.metadata({ examples: ['Créteil'] })),
              Country: v.pipe(v.string(), v.metadata({ examples: ['FR'] })),
              Date: v.pipe(v.string(), v.metadata({ examples: ['19800101'] })),
              ZipCode: v.pipe(v.string(), v.metadata({ examples: ['94000'] })),
            }),
          ),
          BirthName: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
          Email: v.pipe(v.string(), v.metadata({ examples: ['paule@durand.fr'] })),
          FirstName: v.pipe(v.string(), v.metadata({ examples: ['Paule'] })),
          IDFile: v.partial(
            v.object({
              Content64Encoded: v.pipe(v.string(), v.metadata({ examples: ['PIHFPAH20FBIA='] })),
              Name: v.pipe(v.string(), v.metadata({ examples: ['id.png'] })),
            }),
          ),
          Name: v.pipe(v.string(), v.metadata({ examples: ['Durand'] })),
          Sex: v.picklist(['male', 'female']),
        }),
      ),
    },
    'multipart/form-data': {
      schema: v.partial(
        v.object({
          Birth: v.partial(
            v.object({
              City: v.pipe(v.string(), v.metadata({ examples: ['Créteil'] })),
              Country: v.pipe(v.string(), v.metadata({ examples: ['France'] })),
              Date: v.pipe(v.string(), v.metadata({ examples: ['19800101'] })),
              ZipCode: v.pipe(v.string(), v.metadata({ examples: ['94000'] })),
            }),
          ),
          BirthName: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
          Email: v.pipe(v.string(), v.metadata({ examples: ['paule@durand.fr'] })),
          FirstName: v.pipe(v.string(), v.metadata({ examples: ['Paule'] })),
          IDFile: v.file(),
          Name: v.pipe(v.string(), v.metadata({ examples: ['Durand'] })),
          Sex: v.picklist(['male', 'female']),
        }),
      ),
    },
  },
  description: 'Profile to add',
  required: true,
}
export const ModifyProviderRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['pieces company'] })),
          Designation: v.pipe(v.string(), v.metadata({ examples: ['client pièces détachées'] })),
          End: v.pipe(v.string(), v.metadata({ examples: ['20190101'] })),
          Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
          Keywords: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['paris', 'comptabilité']] }),
          ),
          Level: v.pipe(
            v.picklist(['confidential', 'regular', 'public']),
            v.metadata({ examples: ['confidential'] }),
          ),
          ProviderNumber: v.pipe(v.string(), v.metadata({ examples: ['13587449420F'] })),
          Start: v.pipe(v.string(), v.metadata({ examples: ['20180630'] })),
        }),
      ),
    },
  },
  description: 'Provider to modify (except name, class and archivaldate)',
  required: true,
}
export const ModifyReqStatusRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          Status: v.pipe(
            v.picklist(['waiting', 'ended', 'validated']),
            v.metadata({ examples: ['waiting'] }),
          ),
        }),
      ),
    },
  },
  description: 'Status to modify',
  required: true,
}
export const ModifySocialContractRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          ContractDate: v.pipe(v.string(), v.metadata({ examples: ['20190202'] })),
          ContractDuration: v.pipe(v.string(), v.metadata({ examples: ['6 mois'] })),
          ContractualChange: v.pipe(v.string(), v.metadata({ examples: ['augmentation'] })),
          Position: v.pipe(v.string(), v.metadata({ examples: ['cadre'] })),
          WageDevelopments: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1548.63] }),
          ),
        }),
      ),
    },
  },
  description: 'A social contract to modify',
}
export const ModifySocialDeclarationRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          Amount: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [132.63] }),
          ),
          DeclarationDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
        }),
      ),
    },
  },
  description: 'A  Social Declaration to modify',
}
export const ModifySocialRegimeRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['pieces company'] })),
          Designation: v.pipe(v.string(), v.metadata({ examples: ['client pièces détachées'] })),
          End: v.pipe(v.string(), v.metadata({ examples: ['20190101'] })),
          Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
          Keywords: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['paris', 'comptabilité']] }),
          ),
          Level: v.pipe(
            v.picklist(['confidential', 'regular', 'public']),
            v.metadata({ examples: ['confidential'] }),
          ),
          Periodicity: v.pipe(
            v.picklist(['monthly', 'quarterly', 'half-yearly', 'annual', 'null']),
            v.metadata({ examples: ['monthly'] }),
          ),
          Start: v.pipe(v.string(), v.metadata({ examples: ['20180630'] })),
          Type: v.pipe(
            v.picklist(['mandatory', 'optional', 'null']),
            v.metadata({ examples: ['mandatory'] }),
          ),
        }),
      ),
    },
  },
  description: 'Social Regime to modify (except name, class and archivaldate)',
  required: true,
}
export const ModifySpaceRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          Logo: v.partial(
            v.object({
              Content64Encoded: v.pipe(v.string(), v.metadata({ examples: ['NIFHAZFA07GA='] })),
              Name: v.pipe(v.string(), v.metadata({ examples: ['toto.png'] })),
            }),
          ),
          Name: v.pipe(v.string(), v.metadata({ examples: ['Mon Entreprise'] })),
          TemplateSpaceId: v.pipe(v.string(), v.metadata({ examples: ['PHAOH8486'] })),
        }),
      ),
    },
  },
  description: 'Space to modify (except private)',
  required: true,
}
export const ModifyTaxContractRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
          ArchivalDate: v.pipe(v.string(), v.metadata({ examples: ['20160203'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['pieces company'] })),
          Designation: v.pipe(v.string(), v.metadata({ examples: ['taxes foncières'] })),
          End: v.pipe(v.string(), v.metadata({ examples: ['20190101'] })),
          Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
          Keywords: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['paris', 'comptabilité']] }),
          ),
          Level: v.pipe(
            v.picklist(['confidential', 'regular', 'public']),
            v.metadata({ examples: ['confidential'] }),
          ),
          Start: v.pipe(v.string(), v.metadata({ examples: ['20180630'] })),
        }),
      ),
    },
  },
  description: 'Tax contract to modify (except name, class and archivaldate)',
  required: true,
}
export const ModifyVATDeclarationRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          Begin: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
          CollectedVAT: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1548.63] }),
          ),
          CreditVAT: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [400.5] }),
          ),
          DeductibleVAT: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [20.5] }),
          ),
          End: v.pipe(v.string(), v.metadata({ examples: ['20160831'] })),
          ExemptTurnover: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [132.63] }),
          ),
          Number: v.pipe(v.string(), v.metadata({ examples: ['153126'] })),
          PayableVAT: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [2000.5] }),
          ),
          TaxableTurnover: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1352.63] }),
          ),
        }),
      ),
    },
  },
  description: 'A VAT Declaration to modify',
}
export const OtherTaxRequestBody = {
  content: {
    'application/json': {
      schema: v.union([
        v.partial(
          v.object({
            Amount: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [132.63] }),
            ),
            DeclarationDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
            DocumentId: v.pipe(v.string(), v.metadata({ examples: ['PBUFBAUBF1531'] })),
            Reference: v.pipe(v.string(), v.metadata({ examples: ['décla CFE'] })),
          }),
        ),
        v.partial(
          v.object({
            Accounting: v.partial(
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
            Amount: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [132.63] }),
            ),
            Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
            Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
            Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
            Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
            DeclarationDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
            File: v.partial(
              v.object({
                Content64Encoded: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] }),
                ),
                Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
              }),
            ),
            Reference: v.pipe(v.string(), v.metadata({ examples: ['décla CFE'] })),
            Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
          }),
        ),
      ]),
    },
    'multipart/form-data': {
      schema: v.partial(
        v.object({
          Accounting: v.partial(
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
          Amount: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [132.63] }),
          ),
          Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
          Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
          Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
          DeclarationDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
          File: v.file(),
          Reference: v.pipe(v.string(), v.metadata({ examples: ['décla CFE'] })),
          Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
        }),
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
      schema: v.partial(
        v.object({
          Groups: v.pipe(
            v.union([v.literal('tax'), v.literal('wealth management'), v.literal('legal')]),
            v.metadata({ examples: [['tax', 'legal']] }),
          ),
          Role: v.pipe(
            v.picklist(['collaborator', 'manager']),
            v.metadata({ examples: ['collaborator'] }),
          ),
        }),
      ),
    },
  },
  description: 'role and groups to apply to the managed private space',
  required: true,
}
export const PasswordRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          Comment: v.pipe(v.string(), v.metadata({ examples: ['mon compte google'] })),
          Designation: v.pipe(v.string(), v.metadata({ examples: ['compte google'] })),
          Ident: v.pipe(v.string(), v.metadata({ examples: ['test'] })),
          Link: v.pipe(v.string(), v.metadata({ examples: ['www.google.fr'] })),
          Password: v.pipe(v.string(), v.metadata({ examples: ['azerty'] })),
        }),
      ),
    },
  },
  description: 'Password to write',
  required: true,
}
export const PaySlipRequestBody = {
  content: {
    'application/json': {
      schema: v.union([
        v.partial(
          v.object({
            Begin: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
            DocumentId: v.pipe(v.string(), v.metadata({ examples: ['PBUFBAUBF1531'] })),
            EmployeeContributions: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [2000.5] }),
            ),
            EmployerContributions: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [400.5] }),
            ),
            End: v.pipe(v.string(), v.metadata({ examples: ['20160831'] })),
            FixedGrossAmount: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [1352.63] }),
            ),
            NetAmount: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [1005.63] }),
            ),
            TotalGrossAmount: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [1548.63] }),
            ),
            Vacation: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [20.5] }),
            ),
            VariableGrossAmount: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [132.63] }),
            ),
          }),
        ),
        v.partial(
          v.object({
            Accounting: v.partial(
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
            Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
            Begin: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
            Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
            Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
            Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
            EmployeeContributions: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [2000.5] }),
            ),
            EmployerContributions: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [400.5] }),
            ),
            End: v.pipe(v.string(), v.metadata({ examples: ['20160831'] })),
            File: v.partial(
              v.object({
                Content64Encoded: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] }),
                ),
                Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
              }),
            ),
            FixedGrossAmount: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [1352.63] }),
            ),
            NetAmount: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [1005.63] }),
            ),
            Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
            TotalGrossAmount: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [1548.63] }),
            ),
            Vacation: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [20.5] }),
            ),
            VariableGrossAmount: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [132.63] }),
            ),
          }),
        ),
      ]),
    },
    'multipart/form-data': {
      schema: v.partial(
        v.object({
          Accounting: v.partial(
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
          Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
          Begin: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
          Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
          Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
          EmployeeContributions: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [2000.5] }),
          ),
          EmployerContributions: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [400.5] }),
          ),
          End: v.pipe(v.string(), v.metadata({ examples: ['20160831'] })),
          File: v.file(),
          FixedGrossAmount: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1352.63] }),
          ),
          NetAmount: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1005.63] }),
          ),
          Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
          TotalGrossAmount: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1548.63] }),
          ),
          Vacation: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [20.5] }),
          ),
          VariableGrossAmount: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [132.63] }),
          ),
        }),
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
      schema: v.array(
        v.intersect([
          PaySlipSchema,
          v.partial(
            v.object({
              File: v.partial(
                v.object({
                  Content64Encoded: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] }),
                  ),
                  Name: v.pipe(v.string(), v.metadata({ examples: ['Ma fiche de salaire'] })),
                }),
              ),
            }),
          ),
        ]),
      ),
    },
    'multipart/form-data': {
      schema: v.array(v.intersect([PaySlipSchema, v.partial(v.object({ File: v.file() }))])),
    },
  },
  description: 'Payslips to add',
  required: true,
}
export const PayrollRequestBody = {
  content: {
    'application/json': {
      schema: v.union([
        v.partial(
          v.object({
            Begin: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
            DocumentId: v.pipe(v.string(), v.metadata({ examples: ['PBUFBAUBF1531'] })),
            EmployeeContributions: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [1352.63] }),
            ),
            EmployerContributions: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [132.63] }),
            ),
            End: v.pipe(v.string(), v.metadata({ examples: ['20160831'] })),
            NetAmount: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [1005.63] }),
            ),
            TotalGrossAmount: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [1548.63] }),
            ),
          }),
        ),
        v.partial(
          v.object({
            Accounting: v.partial(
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
            Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
            Begin: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
            Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
            Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
            Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
            EmployeeContributions: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [1352.63] }),
            ),
            EmployerContributions: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [132.63] }),
            ),
            End: v.pipe(v.string(), v.metadata({ examples: ['20160831'] })),
            File: v.partial(
              v.object({
                Content64Encoded: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] }),
                ),
                Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
              }),
            ),
            NetAmount: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [1005.63] }),
            ),
            Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
            TotalGrossAmount: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [1548.63] }),
            ),
          }),
        ),
      ]),
    },
    'multipart/form-data': {
      schema: v.partial(
        v.object({
          Accounting: v.partial(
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
          Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
          Begin: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
          Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
          Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
          EmployeeContributions: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1352.63] }),
          ),
          EmployerContributions: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [132.63] }),
          ),
          End: v.pipe(v.string(), v.metadata({ examples: ['20160831'] })),
          File: v.file(),
          NetAmount: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1005.63] }),
          ),
          Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
          TotalGrossAmount: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1548.63] }),
          ),
        }),
      ),
    },
  },
  description: 'Payroll to add or to generate',
  required: true,
}
export const PersonRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          Address: v.partial(
            v.object({
              City: v.pipe(v.string(), v.metadata({ examples: ['Paris'] })),
              Complement: v.pipe(v.string(), v.metadata({ examples: ['batiment A'] })),
              Country: v.pipe(v.string(), v.metadata({ examples: ['France'] })),
              Street: v.pipe(v.string(), v.metadata({ examples: ['2, rue du chateau'] })),
              ZipCode: v.pipe(v.string(), v.metadata({ examples: ['75001'] })),
            }),
          ),
          ArchivalDate: v.pipe(v.string(), v.metadata({ examples: ['20160203'] })),
          Birth: v.partial(
            v.object({
              Date: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [19671231] })),
              Place: v.pipe(v.string(), v.metadata({ examples: ['Lille'] })),
            }),
          ),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['my brother'] })),
          Email: v.pipe(v.string(), v.metadata({ examples: ['bertrand@monmail.com'] })),
          FirstName: v.pipe(v.string(), v.metadata({ examples: ['Bertrand'] })),
          Mobile: v.pipe(v.string(), v.metadata({ examples: ['+33606060606'] })),
          Name: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
          Sex: v.pipe(v.picklist(['male', 'female']), v.metadata({ examples: ['male'] })),
        }),
      ),
    },
  },
  description: 'Person to add',
  required: true,
}
export const PortfolioRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
          ArchivalDate: v.pipe(v.string(), v.metadata({ examples: ['20160203'] })),
          Designation: v.pipe(v.string(), v.metadata({ examples: ['My Portfolio'] })),
          Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
          Keywords: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['paris', 'comptabilité']] }),
          ),
          Level: v.pipe(
            v.picklist(['confidential', 'regular', 'public']),
            v.metadata({ examples: ['confidential'] }),
          ),
          Name: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
        }),
      ),
    },
  },
  description: 'Portfolio to add (except Class and Name)',
  required: false,
}
export const ProfessionalVehicleRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
          Brand: v.pipe(v.string(), v.metadata({ examples: ['Renault'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['Peugeot Lyon'] })),
          CompanyTax: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          DateIn: v.pipe(v.string(), v.metadata({ examples: ['20201802'] })),
          DateOut: v.pipe(v.string(), v.metadata({ examples: ['20201802'] })),
          Designation: v.pipe(v.string(), v.metadata({ examples: ['peugeot siège'] })),
          Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
          Keywords: v.pipe(v.array(v.string()), v.metadata({ examples: [['paris', 'clio']] })),
          Level: v.pipe(
            v.picklist(['confidential', 'regular', 'public']),
            v.metadata({ examples: ['confidential'] }),
          ),
          Model: v.pipe(v.string(), v.metadata({ examples: ['Clio'] })),
          RegistrationDate: v.pipe(v.string(), v.metadata({ examples: ['20181231'] })),
          RegistrationNumber: v.pipe(v.string(), v.metadata({ examples: ['AA001AA'] })),
          Type: v.pipe(v.string(), v.metadata({ examples: ['car'] })),
          Value: v.pipe(v.number(), v.metadata({ examples: [1500.23] })),
        }),
      ),
    },
  },
  description: 'Professional vehicle to add',
  required: true,
}
export const ProfileRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          Birth: v.partial(
            v.object({
              City: v.pipe(v.string(), v.metadata({ examples: ['Créteil'] })),
              Country: v.pipe(v.string(), v.metadata({ examples: ['FR'] })),
              Date: v.pipe(v.string(), v.metadata({ examples: ['19800101'] })),
              ZipCode: v.pipe(v.string(), v.metadata({ examples: ['94000'] })),
            }),
          ),
          BirthName: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
          Email: v.pipe(v.string(), v.metadata({ examples: ['paule@durand.fr'] })),
          FirstName: v.pipe(v.string(), v.metadata({ examples: ['Paule'] })),
          IDFile: v.partial(
            v.object({
              Content64Encoded: v.pipe(v.string(), v.metadata({ examples: ['PIHFPAH20FBIA='] })),
              Name: v.pipe(v.string(), v.metadata({ examples: ['id.png'] })),
            }),
          ),
          Name: v.pipe(v.string(), v.metadata({ examples: ['Durand'] })),
          Sex: v.picklist(['male', 'female']),
        }),
      ),
    },
    'multipart/form-data': {
      schema: v.partial(
        v.object({
          Birth: v.partial(
            v.object({
              City: v.pipe(v.string(), v.metadata({ examples: ['Créteil'] })),
              Country: v.pipe(v.string(), v.metadata({ examples: ['France'] })),
              Date: v.pipe(v.string(), v.metadata({ examples: ['19800101'] })),
              ZipCode: v.pipe(v.string(), v.metadata({ examples: ['94000'] })),
            }),
          ),
          BirthName: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
          Email: v.pipe(v.string(), v.metadata({ examples: ['paule@durand.fr'] })),
          FirstName: v.pipe(v.string(), v.metadata({ examples: ['Paule'] })),
          IDFile: v.file(),
          Name: v.pipe(v.string(), v.metadata({ examples: ['Durand'] })),
          Sex: v.picklist(['male', 'female']),
        }),
      ),
    },
  },
  description: 'Profile to add',
  required: true,
}
export const ProviderRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['pieces company'] })),
          Designation: v.pipe(v.string(), v.metadata({ examples: ['client pièces détachées'] })),
          End: v.pipe(v.string(), v.metadata({ examples: ['20190101'] })),
          Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
          Keywords: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['paris', 'comptabilité']] }),
          ),
          Level: v.pipe(
            v.picklist(['confidential', 'regular', 'public']),
            v.metadata({ examples: ['confidential'] }),
          ),
          ProviderNumber: v.pipe(v.string(), v.metadata({ examples: ['13587449420F'] })),
          Start: v.pipe(v.string(), v.metadata({ examples: ['20180630'] })),
        }),
      ),
    },
  },
  description: 'Provider to add (except name, class and archivaldate)',
  required: true,
}
export const RegistrationRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          Code: v.pipe(v.string(), v.metadata({ examples: ['OJFOA'] })),
          Secret: v.pipe(v.string(), v.metadata({ examples: [123456] })),
        }),
      ),
    },
  },
  description: 'code and secret to accept the invitation',
  required: true,
}
export const RequiredDocumentRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          File: v.partial(
            v.object({
              Content64Encoded: v.pipe(
                v.string(),
                v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] }),
              ),
              Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
            }),
          ),
        }),
      ),
    },
    'multipart/form-data': {
      schema: v.partial(
        v.object({
          File: v.file(),
          Name: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
        }),
      ),
    },
  },
  description: 'Required Document to add',
  required: true,
}
export const SendInvitationRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          Contact: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
          Message: v.pipe(
            v.string(),
            v.metadata({ examples: ["<p> Bienvenue dans l'espace de l'envtreprise SOCIETE </p>"] }),
          ),
          Signature: v.pipe(v.string(), v.metadata({ examples: ['cordialement'] })),
          Subject: v.pipe(v.string(), v.metadata({ examples: ['invitation sur le coffre'] })),
        }),
      ),
    },
  },
  description: 'content of invitation message to send',
  required: true,
}
export const SocialContractRequestBody = {
  content: {
    'application/json': {
      schema: v.union([
        v.partial(
          v.object({
            ContractDate: v.pipe(v.string(), v.metadata({ examples: ['20190202'] })),
            ContractDuration: v.pipe(v.string(), v.metadata({ examples: ['6 mois'] })),
            ContractualChange: v.pipe(v.string(), v.metadata({ examples: ['augmentation'] })),
            DocumentId: v.pipe(v.string(), v.metadata({ examples: ['PBUFBAUBF1531'] })),
            Position: v.pipe(v.string(), v.metadata({ examples: ['cadre'] })),
            WageDevelopments: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [1548.63] }),
            ),
          }),
        ),
        v.partial(
          v.object({
            Accounting: v.partial(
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
            Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
            Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
            Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
            ContractDate: v.pipe(v.string(), v.metadata({ examples: ['20190202'] })),
            ContractDuration: v.pipe(v.string(), v.metadata({ examples: ['6 mois'] })),
            ContractualChange: v.pipe(v.string(), v.metadata({ examples: ['augmentation'] })),
            Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
            File: v.partial(
              v.object({
                Content64Encoded: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] }),
                ),
                Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
              }),
            ),
            Position: v.pipe(v.string(), v.metadata({ examples: ['cadre'] })),
            Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
            WageDevelopments: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [1548.63] }),
            ),
          }),
        ),
      ]),
    },
    'multipart/form-data': {
      schema: v.partial(
        v.object({
          Accounting: v.partial(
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
          Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
          Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
          ContractDate: v.pipe(v.string(), v.metadata({ examples: ['20190202'] })),
          ContractDuration: v.pipe(v.string(), v.metadata({ examples: ['6 mois'] })),
          ContractualChange: v.pipe(v.string(), v.metadata({ examples: ['augmentation'] })),
          Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
          File: v.file(),
          Position: v.pipe(v.string(), v.metadata({ examples: ['cadre'] })),
          Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
          WageDevelopments: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1548.63] }),
          ),
        }),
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
      schema: v.union([
        v.partial(
          v.object({
            Amount: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [132.63] }),
            ),
            DeclarationDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
            DocumentId: v.pipe(v.string(), v.metadata({ examples: ['PBUFBAUBF1531'] })),
          }),
        ),
        v.partial(
          v.object({
            Accounting: v.partial(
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
            Amount: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [132.63] }),
            ),
            Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
            Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
            Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
            Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
            DeclarationDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
            File: v.partial(
              v.object({
                Content64Encoded: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] }),
                ),
                Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
              }),
            ),
            Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
          }),
        ),
      ]),
    },
    'multipart/form-data': {
      schema: v.partial(
        v.object({
          Accounting: v.partial(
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
          Amount: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [132.63] }),
          ),
          Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
          Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
          Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
          DeclarationDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
          File: v.file(),
          Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
        }),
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
      schema: v.partial(
        v.object({
          About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['pieces company'] })),
          Designation: v.pipe(v.string(), v.metadata({ examples: ['client pièces détachées'] })),
          End: v.pipe(v.string(), v.metadata({ examples: ['20190101'] })),
          Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
          Keywords: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['paris', 'comptabilité']] }),
          ),
          Level: v.pipe(
            v.picklist(['confidential', 'regular', 'public']),
            v.metadata({ examples: ['confidential'] }),
          ),
          Periodicity: v.pipe(
            v.picklist(['monthly', 'quarterly', 'half-yearly', 'annual', 'null']),
            v.metadata({ examples: ['monthly'] }),
          ),
          Start: v.pipe(v.string(), v.metadata({ examples: ['20180630'] })),
          Type: v.pipe(
            v.picklist(['mandatory', 'optional', 'null']),
            v.metadata({ examples: ['mandatory'] }),
          ),
        }),
      ),
    },
  },
  description: 'SocialRegime to add (except name, class and archivaldate)',
  required: true,
}
export const SpaceRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          LegalStatut: v.pipe(v.string(), v.metadata({ examples: ['SA'] })),
          Logo: v.partial(
            v.object({
              Content64Encoded: v.pipe(v.string(), v.metadata({ examples: ['NIFHAZFA07GA='] })),
              Name: v.pipe(v.string(), v.metadata({ examples: ['toto.png'] })),
            }),
          ),
          Name: v.pipe(v.string(), v.metadata({ examples: ['Mon Entreprise'] })),
          RegistrationNumber: v.pipe(v.string(), v.metadata({ examples: [5146486846] })),
          TemplateSpaceId: v.pipe(v.string(), v.metadata({ examples: ['PKOJOFOFKAOKF'] })),
          Type: v.pipe(
            v.picklist(['enterprise', 'company', 'association']),
            v.metadata({ examples: ['company'] }),
          ),
        }),
      ),
    },
  },
  description: 'Space to add (except private)',
  required: true,
}
export const StatusRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['my first code'] })),
          Label: v.pipe(v.string(), v.metadata({ examples: ['code 1'] })),
        }),
      ),
    },
  },
  description: 'Status to add or replace',
  required: true,
}
export const TaxContractRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['ogm of the company'] })),
          Designation: v.pipe(v.string(), v.metadata({ examples: ['année 2019'] })),
          End: v.pipe(v.string(), v.metadata({ examples: ['20181231'] })),
          Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
          Keywords: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['paris', 'comptabilité']] }),
          ),
          Level: v.pipe(
            v.picklist(['confidential', 'regular', 'public']),
            v.metadata({ examples: ['confidential'] }),
          ),
          Start: v.pipe(v.string(), v.metadata({ examples: ['20180101'] })),
        }),
      ),
    },
  },
  description: 'Tax contract to add',
  required: true,
}
export const VATDeclarationRequestBody = {
  content: {
    'application/json': {
      schema: v.union([
        v.partial(
          v.object({
            Begin: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
            CollectedVAT: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [1548.63] }),
            ),
            CreditVAT: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [400.5] }),
            ),
            DeductibleVAT: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [20.5] }),
            ),
            DocumentId: v.pipe(v.string(), v.metadata({ examples: ['PBUFBAUBF1531'] })),
            End: v.pipe(v.string(), v.metadata({ examples: ['20160831'] })),
            ExemptTurnover: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [132.63] }),
            ),
            Number: v.pipe(v.string(), v.metadata({ examples: ['153126'] })),
            PayableVAT: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [2000.5] }),
            ),
            TaxableTurnover: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [1352.63] }),
            ),
          }),
        ),
        v.partial(
          v.object({
            Accounting: v.partial(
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
            Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
            Begin: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
            Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
            CollectedVAT: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [1548.63] }),
            ),
            Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
            CreditVAT: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [400.5] }),
            ),
            Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
            DeductibleVAT: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [20.5] }),
            ),
            End: v.pipe(v.string(), v.metadata({ examples: ['20160831'] })),
            ExemptTurnover: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [132.63] }),
            ),
            File: v.partial(
              v.object({
                Content64Encoded: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] }),
                ),
                Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
              }),
            ),
            Number: v.pipe(v.string(), v.metadata({ examples: ['153126'] })),
            PayableVAT: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [2000.5] }),
            ),
            TaxableTurnover: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [1352.63] }),
            ),
            Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
          }),
        ),
      ]),
    },
    'multipart/form-data': {
      schema: v.partial(
        v.object({
          Accounting: v.partial(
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
          Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
          Begin: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
          Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
          CollectedVAT: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1548.63] }),
          ),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
          CreditVAT: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [400.5] }),
          ),
          Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
          DeductibleVAT: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [20.5] }),
          ),
          End: v.pipe(v.string(), v.metadata({ examples: ['20160831'] })),
          ExemptTurnover: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [132.63] }),
          ),
          File: v.file(),
          Number: v.pipe(v.string(), v.metadata({ examples: ['153126'] })),
          PayableVAT: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [2000.5] }),
          ),
          TaxableTurnover: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1352.63] }),
          ),
          Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
        }),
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
      schema: v.partial(
        v.object({
          Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
          Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
          Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
          File: v.partial(
            v.object({
              Content64Encoded: v.pipe(
                v.string(),
                v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] }),
              ),
              Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
            }),
          ),
          Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
        }),
      ),
    },
    'multipart/form-data': {
      schema: v.partial(
        v.object({
          Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
          Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
          Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
          File: v.file(),
          Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
        }),
      ),
    },
  },
  description: 'Version to add',
  required: true,
}
export const ZipRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          DocumentId: v.array(v.pipe(v.string(), v.metadata({ examples: ['POFA872498'] }))),
        }),
      ),
    },
  },
  description: 'Documents to archive',
  required: true,
}

export const AccountingResponse = {
  content: { 'application/json': { schema: v.array(AccountingSchema) } },
  description: 'A list of accountings document of the folder',
}
export const AccountingYearResponse = {
  content: {
    'application/json': {
      schema: v.array(
        v.intersect([
          AccountingYearSchema,
          v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P45IHFA'] })) })),
        ]),
      ),
    },
  },
  description: 'A list of accounting years',
}
export const AccountingsJournalResponse = {
  content: {
    'application/json': {
      schema: v.array(
        v.partial(
          v.object({
            AccountingDate: v.pipe(v.string(), v.metadata({ examples: ['20181123'] })),
            AccountingDocumentId: v.pipe(v.string(), v.metadata({ examples: ['P0I4UIBH91'] })),
            Class: v.pipe(v.string(), v.metadata({ examples: ['invoice'] })),
            Code: v.pipe(v.string(), v.metadata({ examples: ['delivered'] })),
            DeliveryDate: v.pipe(v.string(), v.metadata({ examples: ['20181123082356'] })),
            Id: v.pipe(v.string(), v.metadata({ examples: ['PJDAKAZ9299'] })),
            Number: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [12] })),
            TargetFolder: v.partial(
              v.object({
                Id: v.pipe(v.string(), v.metadata({ examples: ['P90742HB'] })),
                Name: v.pipe(v.string(), v.metadata({ examples: ['Exercice clos le'] })),
              }),
            ),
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
            YearMonth: v.pipe(v.string(), v.metadata({ examples: ['201811'] })),
          }),
        ),
      ),
    },
  },
  description: 'A list of accountings document (journal)',
}
export const BankResponse = {
  content: { 'application/json': { schema: v.array(BankSchema) } },
  description: 'A list of bank folders',
}
export const BankStatementResponse = {
  content: { 'application/json': { schema: v.array(BankStatementSchema) } },
  description: 'A list of bank statements of the folder bank',
}
export const BusinessGroupResponse = {
  content: { 'application/json': { schema: v.array(BusinessGroupSchema) } },
  description: 'A list of groups',
}
export const CollectiveDecisionResponse = {
  content: {
    'application/json': {
      schema: v.array(
        v.intersect([
          CollectiveDecisionSchema,
          v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P45IHFA'] })) })),
        ]),
      ),
    },
  },
  description: 'A list of collective decisions',
}
export const CompanyEntityResponse = {
  content: { 'application/json': { schema: v.array(CompanyEntitySchema) } },
  description: 'A list of company entities',
}
export const ContractResponse = {
  content: { 'application/json': { schema: v.array(ContractSchema) } },
  description: 'A list of contracts folders',
}
export const ContractingCustomerResponse = {
  content: {
    'application/json': {
      schema: v.array(
        v.intersect([
          CustomerSchema,
          v.partial(
            v.object({
              Contracting: v.partial(
                v.object({
                  Id: v.pipe(v.string(), v.metadata({ examples: ['P12345'] })),
                  Type: v.pipe(v.string(), v.metadata({ examples: ['Person'] })),
                }),
              ),
            }),
          ),
        ]),
      ),
    },
  },
  description: 'A list of customer folders',
}
export const ContractingPartnerResponse = {
  content: {
    'application/json': {
      schema: v.array(
        v.partial(
          v.object({
            Class: v.pipe(
              v.picklist(['CompanyEntity', 'Person']),
              v.metadata({ examples: ['Person'] }),
            ),
            Id: v.pipe(v.string(), v.metadata({ examples: ['P12345'] })),
            Role: v.pipe(v.string(), v.metadata({ examples: ['employee'] })),
          }),
        ),
      ),
    },
  },
  description: 'A list of contracting partners',
}
export const ContractingSpaceResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({ SpaceId: v.pipe(v.string(), v.metadata({ examples: ['P12345'] })) }),
      ),
    },
  },
  description: 'Id of contracting space',
}
export const ContractualRelationshipResponse = {
  content: { 'application/json': { schema: v.array(ContractualRelationshipSchema) } },
  description: 'A list of other contract folders',
}
export const ContractualDocumentResponse = {
  content: { 'application/json': { schema: v.array(ContractualDocumentSchema) } },
  description: 'A list of documents of the folder',
}
export const CorporateTaxDeclarationResponse = {
  content: { 'application/json': { schema: v.array(CorporateTaxDeclarationSchema) } },
  description: 'A list of Corporate Tax declarations',
}
export const CurrentDocumentResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
          Class: v.array(v.pipe(v.string(), v.metadata({ examples: [['Contract', 'Invoice']] }))),
          Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
          Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
          Extension: v.pipe(v.string(), v.metadata({ examples: ['png'] })),
          Id: v.pipe(v.string(), v.metadata({ examples: ['P45IHFA'] })),
          Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
        }),
      ),
    },
  },
  description: 'current version of the document',
}
export const CustomerResponse = {
  content: { 'application/json': { schema: v.array(CustomerSchema) } },
  description: 'A list of customer folders',
}
export const DeliveriesJournalResponse = {
  content: {
    'application/json': {
      schema: v.array(
        v.partial(
          v.object({
            Author: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
            Class: v.pipe(v.string(), v.metadata({ examples: ['invoice'] })),
            DeleteDate: v.pipe(v.string(), v.metadata({ examples: ['20220223'] })),
            DeliveryDate: v.pipe(v.string(), v.metadata({ examples: ['20181123082356'] })),
            Id: v.pipe(v.string(), v.metadata({ examples: ['PJDAKAZ9299'] })),
            Number: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [12] })),
            TargetFolder: v.partial(
              v.object({
                Id: v.pipe(v.string(), v.metadata({ examples: ['P90742HB'] })),
                Name: v.pipe(v.string(), v.metadata({ examples: ['Exercice clos le'] })),
              }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'A list of document (journal)',
}
export const DetailsResponse = {
  content: {
    'application/json': {
      schema: v.array(
        v.partial(
          v.object({
            Address: v.partial(
              v.object({
                City: v.pipe(v.string(), v.metadata({ examples: ['Paris'] })),
                Complement: v.pipe(v.string(), v.metadata({ examples: ['batiment A'] })),
                Country: v.pipe(v.string(), v.metadata({ examples: ['France'] })),
                Street: v.pipe(v.string(), v.metadata({ examples: ['2, rue du chateau'] })),
                ZipCode: v.pipe(v.string(), v.metadata({ examples: ['75001'] })),
              }),
            ),
            Designation: v.pipe(v.string(), v.metadata({ examples: ['Office'] })),
            Email: v.array(
              v.pipe(v.string(), v.metadata({ examples: [['bertrand@monmail.com']] })),
            ),
            Phone: v.array(v.pipe(v.string(), v.metadata({ examples: [['+33606060606']] }))),
          }),
        ),
      ),
    },
  },
  description: 'A list of contact details of a person',
}
export const DocumentResponse = {
  content: { 'application/json': { schema: v.array(DocumentSchema) } },
  description: 'A list of documents of the folder',
}
export const DocumentDataResponse = {
  content: {
    'application/json': {
      schema: v.array(v.intersect([DocumentSchema, v.partial(v.object({ Extend: v.object({}) }))])),
    },
  },
  description: 'A list of documents of the folder',
}
export const DocumentSearchResponse = {
  content: {
    'application/json': {
      schema: v.array(
        v.partial(
          v.object({
            Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
            Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
            Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
            Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
            Extension: v.pipe(v.string(), v.metadata({ examples: ['pdf'] })),
            Folders: v.array(
              v.partial(
                v.object({
                  Id: v.pipe(v.string(), v.metadata({ examples: ['PHFIHA393'] })),
                  Name: v.pipe(v.string(), v.metadata({ examples: ['My Folder'] })),
                }),
              ),
            ),
            Id: v.pipe(v.string(), v.metadata({ examples: ['P45IHFA'] })),
            Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
          }),
        ),
      ),
    },
  },
  description: 'A list of documents returned by the search',
}
export const EmployeeResponse = {
  content: { 'application/json': { schema: v.array(EmployeeSchema) } },
  description: 'A list of employees folders',
}
export const EmployerResponse = {
  content: { 'application/json': { schema: v.array(EmployerSchema) } },
  description: 'A list of employers folders',
}
export const ExpenseProofResponse = {
  content: { 'application/json': { schema: v.array(ExpenseProofSchema) } },
  description:
    'A list of expense proof of the folder (if the folder is social the PersonId is also returned)',
}
export const ExpenseReportResponse = {
  content: { 'application/json': { schema: v.array(ExpenseReportSchema) } },
  description:
    'A list of expense reports of the folder (if the folder is social the PersonId is also returned)',
}
export const FolderResponse = {
  content: { 'application/json': { schema: v.array(FolderSchema) } },
  description: 'A list of folders',
}
export const FollowUpResponse = {
  content: { 'application/json': { schema: FollowUpSchema } },
  description: 'the folder of a person',
}
export const GroupResponse = {
  content: { 'application/json': { schema: v.array(GroupSchema) } },
  description: 'A list of groups',
}
export const InsuranceResponse = {
  content: { 'application/json': { schema: v.array(InsuranceSchema) } },
  description: 'A list of insurance folders',
}
export const InvoiceResponse = {
  content: { 'application/json': { schema: v.array(InvoiceSchema) } },
  description:
    'A list of invoices of the folder  (if the folder is the root folder (Customers of Providers) the FolderId, the Designation and the Contracting  of the contract are also returned)',
}
export const LegalEntityFollowResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          Class: v.pipe(
            v.picklist(['CompanyEntity', 'Person']),
            v.metadata({ examples: ['Person'] }),
          ),
          Id: v.pipe(v.string(), v.metadata({ examples: ['P12345'] })),
        }),
      ),
    },
  },
  description: 'legal entity of the folder',
}
export const LoanResponse = {
  content: { 'application/json': { schema: v.array(LoanSchema) } },
  description: 'A list of loan folders',
}
export const LogsResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({ Enabled: v.pipe(v.boolean(), v.metadata({ examples: [true] })) }),
      ),
    },
  },
  description: 'State of activation of the logs',
}
export const MailingResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          PageNb: v.pipe(v.number(), v.metadata({ examples: [2] })),
          Price: v.pipe(v.string(), v.metadata({ examples: ['1.37'] })),
        }),
      ),
    },
  },
  description: 'A list of documents of the folder',
}
export const MenusResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          Folders: v.array(
            v.partial(
              v.object({
                Id: v.pipe(v.string(), v.metadata({ examples: ['PIHDOIAH81'] })),
                Name: v.pipe(v.string(), v.metadata({ examples: ['My Folder'] })),
              }),
            ),
          ),
          Workbooks: v.array(v.pipe(v.string(), v.metadata({ examples: ['customer'] }))),
        }),
      ),
    },
  },
  description: 'menus of the hub',
}
export const MessageResponse = {
  content: { 'application/json': { schema: v.array(MessageSchema) } },
  description: 'A list of messages',
}
export const NSDResponse = {
  content: {
    'application/json': {
      schema: v.array(
        v.intersect([
          PayrollSchema,
          v.partial(
            v.object({ PayrollId: v.pipe(v.string(), v.metadata({ examples: ['PJOFAP2089'] })) }),
          ),
        ]),
      ),
    },
  },
  description: 'A list of nominative social declarations of the folder social',
}
export const OneAccessResponse = {
  content: { 'application/json': { schema: v.intersect([AccessSchema, FolderSchema]) } },
  description: 'An access to a folder',
}
export const OneAccessDocumentResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          Access: v.array(
            v.partial(
              v.object({
                DownloadedOn: v.pipe(v.string(), v.metadata({ examples: ['20210205'] })),
                FirstName: v.pipe(v.string(), v.metadata({ examples: ['Martin'] })),
                Name: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
                SeenOn: v.pipe(v.string(), v.metadata({ examples: ['20180201'] })),
              }),
            ),
          ),
          Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
          Class: v.array(v.pipe(v.string(), v.metadata({ examples: [['Contract', 'Invoice']] }))),
          Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
          Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
          Extension: v.pipe(v.string(), v.metadata({ examples: ['png'] })),
          Id: v.pipe(v.string(), v.metadata({ examples: ['P45IHFA'] })),
          Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
        }),
      ),
    },
  },
  description: 'accesses of one document (without folder date)',
}
export const OneAccountingResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          Accounting: v.partial(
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
              YearMonth: v.pipe(v.string(), v.metadata({ examples: [201802] })),
            }),
          ),
          Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
          Class: v.array(v.pipe(v.string(), v.metadata({ examples: [['Contract', 'Invoice']] }))),
          Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
          Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
          Extension: v.pipe(v.string(), v.metadata({ examples: ['png'] })),
          Id: v.pipe(v.string(), v.metadata({ examples: ['P45IHFA'] })),
          Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
        }),
      ),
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
      schema: v.intersect([
        BusinessGroupSchema,
        v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P45IHFA'] })) })),
        v.partial(
          v.object({
            ModificationDate: v.pipe(v.string(), v.metadata({ examples: ['20190325125042'] })),
          }),
        ),
      ]),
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
      schema: v.intersect([
        CustomerSchema,
        v.partial(
          v.object({
            Actors: v.array(
              v.partial(
                v.object({
                  Active: v.pipe(v.string(), v.metadata({ examples: ['no'] })),
                  IsAdmin: v.pipe(v.string(), v.metadata({ examples: ['yes'] })),
                  MemberId: v.pipe(v.string(), v.metadata({ examples: ['P12345'] })),
                  Name: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
                  Role: v.pipe(v.string(), v.metadata({ examples: ['collaborator'] })),
                }),
              ),
            ),
            ClientSpaceId: v.pipe(v.string(), v.metadata({ examples: ['PDHIADHIA'] })),
            PortfolioId: v.pipe(v.string(), v.metadata({ examples: ['PJFAIOJFR'] })),
            SecondaryPortfolioIds: v.array(
              v.pipe(v.string(), v.metadata({ examples: ['PJFAIOJFR'] })),
            ),
          }),
        ),
      ]),
    },
  },
  description: 'A customer folder',
}
export const OneDocumentResponse = {
  content: {
    '*/*': { schema: v.partial(v.object({ File: v.file() })) },
    'application/json': {
      schema: v.partial(
        v.object({
          Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
          Class: v.pipe(v.array(v.string()), v.metadata({ examples: [['Contract', 'Invoice']] })),
          Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
          Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
          Extension: v.pipe(v.string(), v.metadata({ examples: ['png'] })),
          File: v.partial(
            v.object({
              Content64Encoded: v.pipe(v.string(), v.metadata({ examples: ['JFOJAOJF='] })),
            }),
          ),
          Id: v.pipe(v.string(), v.metadata({ examples: ['P45IHFA'] })),
          Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
        }),
      ),
    },
    'multipart/form-data': {
      schema: v.partial(
        v.object({
          DTO: v.partial(
            v.object({
              Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
              Class: v.array(
                v.pipe(v.string(), v.metadata({ examples: [['Contract', 'Invoice']] })),
              ),
              Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
              Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
              Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
              Extension: v.pipe(v.string(), v.metadata({ examples: ['png'] })),
              Id: v.pipe(v.string(), v.metadata({ examples: ['P45IHFA'] })),
              Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
            }),
          ),
          File: v.file(),
        }),
      ),
    },
  },
  description: 'content of one document (without folder date)',
}
export const OneDocumentFoldersResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
          Class: v.array(v.pipe(v.string(), v.metadata({ examples: [['Contract', 'Invoice']] }))),
          Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
          Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
          Extension: v.pipe(v.string(), v.metadata({ examples: ['png'] })),
          FolderDate: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
          Folders: v.array(
            v.partial(
              v.object({
                Id: v.pipe(v.string(), v.metadata({ examples: ['PHFIHA393'] })),
                Name: v.pipe(v.string(), v.metadata({ examples: ['My Folder'] })),
              }),
            ),
          ),
          Id: v.pipe(v.string(), v.metadata({ examples: ['P45IHFA'] })),
          Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
        }),
      ),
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
      schema: v.intersect([
        FolderSchema,
        v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T45IHFA'] })) })),
        v.partial(
          v.object({
            ModificationDate: v.pipe(v.string(), v.metadata({ examples: ['20190325125042'] })),
          }),
        ),
      ]),
    },
  },
  description: 'A folder',
}
export const OneGroupResponse = {
  content: {
    'application/json': {
      schema: v.intersect([
        GroupSchema,
        v.partial(
          v.object({
            Accesses: v.partial(
              v.object({
                Id: v.pipe(v.string(), v.metadata({ examples: ['PAHIA1564165'] })),
                Name: v.pipe(v.string(), v.metadata({ examples: ['Social'] })),
                Right: v.pipe(v.picklist(['read', 'write']), v.metadata({ examples: ['read'] })),
              }),
            ),
            Persons: v.partial(
              v.object({
                MemberId: v.pipe(v.string(), v.metadata({ examples: ['PAHIA1564165'] })),
              }),
            ),
          }),
        ),
      ]),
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
      schema: v.intersect([
        MessageSchema,
        v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T45IHFA'] })) })),
        v.partial(
          v.object({
            ModificationDate: v.pipe(v.string(), v.metadata({ examples: ['20190325125042'] })),
          }),
        ),
      ]),
    },
  },
  description: 'A message',
}
export const OneNSDResponse = {
  content: {
    'application/json': {
      schema: v.intersect([
        PayrollSchema,
        v.partial(
          v.object({ PayrollId: v.pipe(v.string(), v.metadata({ examples: ['PJOFAP2089'] })) }),
        ),
      ]),
    },
  },
  description: 'A nominative social declaration of the folder social',
}
export const OnePasswordResponse = {
  content: {
    'application/json': {
      schema: v.intersect([
        PasswordSchema,
        v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T45IHFA'] })) })),
      ]),
    },
  },
  description: 'A password',
}
export const OnePersonResponse = {
  content: {
    'application/json': {
      schema: v.intersect([
        PersonSchema,
        v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T45IHFA'] })) })),
        v.partial(
          v.object({
            ModificationDate: v.pipe(v.string(), v.metadata({ examples: ['20190325125042'] })),
          }),
        ),
        v.partial(
          v.object({ MemberId: v.pipe(v.string(), v.metadata({ examples: ['P1A6FD090A'] })) }),
        ),
      ]),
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
      schema: v.partial(
        v.object({
          Id: v.pipe(v.string(), v.metadata({ examples: ['P12345'] })),
          ModificationDate: v.pipe(v.string(), v.metadata({ examples: ['20190325125042'] })),
          Name: v.pipe(v.string(), v.metadata({ examples: ['Mon Entreprise'] })),
          Type: v.pipe(
            v.picklist(['private', 'enterprise', 'company', 'association']),
            v.metadata({ examples: ['company'] }),
          ),
        }),
      ),
    },
  },
  description: 'A space',
}
export const OneSpaceWithExtendResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          Extend: v.pipe(v.object({}), v.metadata({ examples: [{ test: 'test' }] })),
          Id: v.pipe(v.string(), v.metadata({ examples: ['P12345'] })),
          ModificationDate: v.pipe(v.string(), v.metadata({ examples: ['20190325125042'] })),
          Name: v.pipe(v.string(), v.metadata({ examples: ['Mon Entreprise'] })),
          Type: v.pipe(
            v.picklist(['private', 'enterprise', 'company', 'association']),
            v.metadata({ examples: ['company'] }),
          ),
        }),
      ),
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
  content: { 'application/json': { schema: v.array(OtherTaxSchema) } },
  description: 'A list of other taxes declarations',
}
export const PartialProfileResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          Birth: v.partial(
            v.object({
              City: v.pipe(v.string(), v.metadata({ examples: ['Créteil'] })),
              Country: v.pipe(v.string(), v.metadata({ examples: ['FR'] })),
              Date: v.pipe(v.string(), v.metadata({ examples: ['19800101'] })),
              ZipCode: v.pipe(v.string(), v.metadata({ examples: ['94000'] })),
            }),
          ),
          BirthName: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
          FirstName: v.pipe(v.string(), v.metadata({ examples: ['Paule'] })),
          Name: v.pipe(v.string(), v.metadata({ examples: ['Durand'] })),
          PrivateSpaceId: v.pipe(v.string(), v.metadata({ examples: ['PFJAOJHFA'] })),
          Sex: v.picklist(['male', 'female']),
          Status: v.pipe(
            v.picklist(['validated', 'not validated']),
            v.metadata({ examples: ['Person'] }),
          ),
        }),
      ),
    },
  },
  description: 'the status of the member',
}
export const PasswordResponse = {
  content: {
    'application/json': {
      schema: v.array(
        v.intersect([
          PasswordSchema,
          v.partial(
            v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['TJVPJAJJAFA'] })) }),
          ),
        ]),
      ),
    },
  },
  description: 'A list of passwords',
}
export const PaySlipResponse = {
  content: { 'application/json': { schema: v.array(PaySlipSchema) } },
  description: 'A list of payslips of the folder employee',
}
export const PayrollResponse = {
  content: { 'application/json': { schema: v.array(PayrollSchema) } },
  description: 'A list of payrolls of the folder social',
}
export const PersonResponse = {
  content: { 'application/json': { schema: v.array(PersonSchema) } },
  description: 'A list of persons',
}
export const PersonAccessResponse = {
  content: {
    'application/json': {
      schema: v.array(
        v.partial(
          v.object({
            Active: v.pipe(v.string(), v.metadata({ examples: ['no'] })),
            IsAdmin: v.pipe(v.string(), v.metadata({ examples: ['yes'] })),
            MemberId: v.pipe(v.string(), v.metadata({ examples: ['P12345'] })),
            Name: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
            Role: v.pipe(v.string(), v.metadata({ examples: ['collaborator'] })),
          }),
        ),
      ),
    },
  },
  description: 'the access of a person to a customer contract folder',
}
export const PortfoliosResponse = {
  content: {
    'application/json': {
      schema: v.array(
        v.intersect([
          PortfolioSchema,
          v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P45IHFA'] })) })),
        ]),
      ),
    },
  },
  description: 'A list of portfolios',
}
export const ProfessionalVehicleResponse = {
  content: {
    'application/json': {
      schema: v.array(
        v.intersect([
          ProfessionalVehicleSchema,
          v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P45IHFA'] })) })),
        ]),
      ),
    },
  },
  description: 'A list of professional Vehicles',
}
export const ProfileResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          Birth: v.partial(
            v.object({
              City: v.pipe(v.string(), v.metadata({ examples: ['Créteil'] })),
              Country: v.pipe(v.string(), v.metadata({ examples: ['FR'] })),
              Date: v.pipe(v.string(), v.metadata({ examples: ['19800101'] })),
              ZipCode: v.pipe(v.string(), v.metadata({ examples: ['94000'] })),
            }),
          ),
          BirthName: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
          FirstName: v.pipe(v.string(), v.metadata({ examples: ['Paule'] })),
          IDFile: v.partial(
            v.object({
              Content64Encoded: v.pipe(v.string(), v.metadata({ examples: ['PKDJFAJAFA'] })),
            }),
          ),
          Name: v.pipe(v.string(), v.metadata({ examples: ['Durand'] })),
          PrivateSpaceId: v.pipe(v.string(), v.metadata({ examples: ['PFJAOJHFA'] })),
          Sex: v.picklist(['male', 'female']),
          Status: v.pipe(
            v.picklist(['validated', 'not validated']),
            v.metadata({ examples: ['Person'] }),
          ),
        }),
      ),
    },
    'multipart/form-data': {
      schema: v.partial(
        v.object({
          Birth: v.partial(
            v.object({
              City: v.pipe(v.string(), v.metadata({ examples: ['Créteil'] })),
              Country: v.pipe(v.string(), v.metadata({ examples: ['France'] })),
              Date: v.pipe(v.string(), v.metadata({ examples: ['19800101'] })),
              ZipCode: v.pipe(v.string(), v.metadata({ examples: ['94000'] })),
            }),
          ),
          BirthName: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
          FirstName: v.pipe(v.string(), v.metadata({ examples: ['Paule'] })),
          IDFile: v.file(),
          Name: v.pipe(v.string(), v.metadata({ examples: ['Durand'] })),
          PrivateSpaceId: v.pipe(v.string(), v.metadata({ examples: ['PFJAOJHFA'] })),
          Sex: v.picklist(['male', 'female']),
          Status: v.pipe(
            v.picklist(['validated', 'not validated']),
            v.metadata({ examples: ['Person'] }),
          ),
        }),
      ),
    },
  },
  description: 'the status of the member',
}
export const ProviderResponse = {
  content: { 'application/json': { schema: v.array(ProviderSchema) } },
  description: 'A list of provider folders',
}
export const RegistrationResponse = {
  content: {
    'application/json': {
      schema: v.union([
        v.partial(
          v.object({
            Message: v.pipe(v.string(), v.metadata({ examples: ['Contacter Antoine Dupond'] })),
          }),
        ),
        v.partial(
          v.object({
            url: v.pipe(v.string(), v.metadata({ examples: ['https://www.google.com'] })),
          }),
        ),
      ]),
    },
  },
  description: 'the method to get the validation code or the registration link',
}
export const RequiredDocumentResponse = {
  content: {
    'application/json': {
      schema: v.array(
        v.partial(
          v.object({
            Comment: v.pipe(v.string(), v.metadata({ examples: ['recto verso'] })),
            Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
            DocIds: v.array(
              v.pipe(v.string(), v.metadata({ examples: [['PIHFAHAF', 'PPJFAJHFHR94982']] })),
            ),
            Id: v.pipe(v.string(), v.metadata({ examples: ['TPKAZ9299'] })),
            Name: v.pipe(v.string(), v.metadata({ examples: ['passeport'] })),
            Status: v.picklist(['waiting', 'validated', 'ended']),
          }),
        ),
      ),
    },
  },
  description: 'A list of required documents',
}
export const SearchResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          Count: v.array(
            v.partial(
              v.object({
                Class: v.pipe(
                  v.picklist(['Document', 'Message', 'Folder']),
                  v.metadata({ examples: ['Folder'] }),
                ),
                Count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [3] })),
              }),
            ),
          ),
          Results: v.array(
            v.partial(
              v.object({
                Class: v.pipe(
                  v.picklist(['Document', 'Message', 'Folder']),
                  v.metadata({ examples: ['Folder'] }),
                ),
                Extract: v.partial(
                  v.object({
                    Text: v.pipe(v.string(), v.metadata({ examples: ['le dossier social'] })),
                    Where: v.pipe(v.string(), v.metadata({ examples: ['Content'] })),
                  }),
                ),
                Id: v.pipe(v.string(), v.metadata({ examples: ['P94901'] })),
                Label: v.pipe(v.string(), v.metadata({ examples: ['Document 1'] })),
                Location: v.array(v.pipe(v.string(), v.metadata({ examples: ['Document 1'] }))),
                Score: v.pipe(v.number(), v.metadata({ examples: [15.5656] })),
                Specific: v.partial(
                  v.object({ Extension: v.pipe(v.string(), v.metadata({ examples: ['pdf'] })) }),
                ),
              }),
            ),
          ),
          TotalCount: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [3] })),
        }),
      ),
    },
  },
  description: 'result object of search',
}
export const SectionResponse = {
  content: {
    'application/json': {
      schema: v.array(
        v.intersect([
          SectionSchema,
          v.partial(v.object({ Type: v.pipe(v.string(), v.metadata({ examples: ['About'] })) })),
        ]),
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
  content: { 'application/json': { schema: v.array(SocialContractSchema) } },
  description: 'A list of social contracts of the folder employee',
}
export const SocialDeclarationResponse = {
  content: { 'application/json': { schema: v.array(SocialDeclarationSchema) } },
  description: 'A list of social declarations',
}
export const SocialRegimeResponse = {
  content: { 'application/json': { schema: v.array(SocialRegimeSchema) } },
  description: 'A list of social regime folders',
}
export const SpaceResponse = {
  content: {
    'application/json': {
      schema: v.array(
        v.partial(
          v.object({
            Id: v.pipe(v.string(), v.metadata({ examples: ['P12345'] })),
            ModificationDate: v.pipe(v.string(), v.metadata({ examples: ['20190325125042'] })),
            Name: v.pipe(v.string(), v.metadata({ examples: ['Mon Entreprise'] })),
            RegistrationNumber: v.pipe(v.string(), v.metadata({ examples: ['123456'] })),
            Type: v.pipe(
              v.picklist(['private', 'enterprise', 'company', 'association']),
              v.metadata({ examples: ['company'] }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'A list of Spaces',
}
export const SpaceMenusResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          Menus: v.array(
            v.partial(
              v.object({
                Class: v.pipe(v.string(), v.metadata({ examples: ['Customer'] })),
                Id: v.pipe(v.string(), v.metadata({ examples: ['/F/Piozhgzihgiahgoi'] })),
                Name: v.pipe(v.string(), v.metadata({ examples: ['My Folder'] })),
              }),
            ),
          ),
          SpaceId: v.pipe(v.string(), v.metadata({ examples: ['PFHIAH4684'] })),
          SpaceName: v.pipe(v.string(), v.metadata({ examples: ['Mon entreprise'] })),
        }),
      ),
    },
  },
  description: 'menus tree of the hub/box',
}
export const SpaceMenusAllResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          BusinessGroup: v.partial(
            v.object({
              Id: v.pipe(v.string(), v.metadata({ examples: ['Piozhgzihgiahgoi'] })),
              Name: v.pipe(v.string(), v.metadata({ examples: ['My BusinessGroup'] })),
            }),
          ),
          Menus: v.array(
            v.partial(
              v.object({
                Class: v.pipe(v.string(), v.metadata({ examples: ['Customer'] })),
                Id: v.pipe(v.string(), v.metadata({ examples: ['/F/Piozhgzihgiahgoi'] })),
                Name: v.pipe(v.string(), v.metadata({ examples: ['My Folder'] })),
              }),
            ),
          ),
          SpaceId: v.pipe(v.string(), v.metadata({ examples: ['PFHIAH4684'] })),
          SpaceName: v.pipe(v.string(), v.metadata({ examples: ['Mon entreprise'] })),
        }),
      ),
    },
  },
  description: 'menus tree of the hub',
}
export const SpaceOneMenusResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          Label: v.pipe(v.string(), v.metadata({ examples: ['Dossier banque'] })),
          MenuId: v.pipe(v.string(), v.metadata({ examples: ['PFHIAH4684'] })),
          Pictogram: v.pipe(v.string(), v.metadata({ examples: ['KPFJAPFJKA'] })),
          SubMenus: v.array(
            v.partial(
              v.object({
                Label: v.pipe(v.string(), v.metadata({ examples: ['Dossier banque'] })),
                MenuId: v.pipe(v.string(), v.metadata({ examples: ['/F/Piozhgzihgiahgoi'] })),
                Pictogram: v.pipe(v.string(), v.metadata({ examples: ['KPFJAPFJKA'] })),
              }),
            ),
          ),
        }),
      ),
    },
  },
  description: 'menu tree of the hub/box',
}
export const SpacesInvoicingResponse = {
  content: { 'application/json': { schema: v.array(SpacesInvoicingSchema) } },
  description: 'A list of csv invoicings',
}
export const StatusResponse = {
  content: {
    'application/json': {
      schema: v.array(
        v.partial(
          v.object({
            Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
            Comment: v.pipe(v.string(), v.metadata({ examples: ['my first code'] })),
            Label: v.pipe(v.string(), v.metadata({ examples: ['code 1'] })),
          }),
        ),
      ),
    },
  },
  description: 'A list of status of',
}
export const SumInvoiceResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          BeforeVAT: v.pipe(v.number(), v.metadata({ examples: [1229.5] })),
          InclVAT: v.pipe(v.number(), v.metadata({ examples: [1329.5] })),
          VAT: v.pipe(v.number(), v.metadata({ examples: [29.5] })),
        }),
      ),
    },
  },
  description: 'Sum of the invoices of the folder',
}
export const TaxContractResponse = {
  content: {
    'application/json': {
      schema: v.array(
        v.intersect([
          TaxContractSchema,
          v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P45IHFA'] })) })),
        ]),
      ),
    },
  },
  description: 'A list of tax contracts',
}
export const TriggersResponse = {
  content: { 'application/json': { schema: v.array(TriggerSchema) } },
  description: 'A list of triggers',
}
export const VATDeclarationResponse = {
  content: { 'application/json': { schema: v.array(VATDeclarationSchema) } },
  description: 'A list of VAT declarations',
}

export const getBoxMenusHandler = defineHandler({
  response: v.partial(
    v.object({
      Menus: v.array(
        v.partial(
          v.object({
            Class: v.pipe(v.string(), v.metadata({ examples: ['Customer'] })),
            Id: v.pipe(v.string(), v.metadata({ examples: ['/F/Piozhgzihgiahgoi'] })),
            Name: v.pipe(v.string(), v.metadata({ examples: ['My Folder'] })),
          }),
        ),
      ),
      SpaceId: v.pipe(v.string(), v.metadata({ examples: ['PFHIAH4684'] })),
      SpaceName: v.pipe(v.string(), v.metadata({ examples: ['Mon entreprise'] })),
    }),
  ),
})

export const getBusinessGroupsHandler = defineHandler({
  query: v.partial(v.object({ Name: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })) })),
  response: v.array(BusinessGroupSchema),
})

export const postBusinessGroupsHandler = defineHandler({
  json: v.partial(
    v.object({ Name: v.pipe(v.string(), v.metadata({ examples: ['Client Durand'] })) }),
  ),
  response: v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P1234'] })) })),
})

export const patchBusinessGroupsHandler = defineHandler({
  json: v.partial(
    v.object({ Name: v.pipe(v.string(), v.metadata({ examples: ['Client Durand'] })) }),
  ),
})

export const getBusinessGroupsAllHandler = defineHandler({
  query: v.partial(v.object({ Name: v.string() })),
  response: v.array(BusinessGroupSchema),
})

export const getBusinessGroupsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })) }),
  response: v.intersect([
    BusinessGroupSchema,
    v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P45IHFA'] })) })),
    v.partial(
      v.object({
        ModificationDate: v.pipe(v.string(), v.metadata({ examples: ['20190325125042'] })),
      }),
    ),
  ]),
})

export const getBusinessGroupsIdSpacesHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })) }),
  query: v.partial(
    v.object({
      Name: v.pipe(v.string(), v.metadata({ examples: ['Mon Entreprise'] })),
      Type: v.pipe(
        v.picklist(['private', 'enterprise', 'company', 'association']),
        v.metadata({ examples: ['private'] }),
      ),
      RegistrationNumber: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
    }),
  ),
  response: v.array(
    v.partial(
      v.object({
        Id: v.pipe(v.string(), v.metadata({ examples: ['P12345'] })),
        ModificationDate: v.pipe(v.string(), v.metadata({ examples: ['20190325125042'] })),
        Name: v.pipe(v.string(), v.metadata({ examples: ['Mon Entreprise'] })),
        RegistrationNumber: v.pipe(v.string(), v.metadata({ examples: ['123456'] })),
        Type: v.pipe(
          v.picklist(['private', 'enterprise', 'company', 'association']),
          v.metadata({ examples: ['company'] }),
        ),
      }),
    ),
  ),
})

export const deleteBusinessGroupsIdSpacesSpaceIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
  }),
})

export const postBusinessGroupsIdSpacesSpaceIdLegalEntitiesPersonIdCustomersFolderIdGuestInSpaceHandler =
  defineHandler({
    param: v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
      spaceId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
      personId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
      folderId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
    }),
    json: v.partial(
      v.object({
        Groups: v.pipe(
          v.union([v.literal('tax'), v.literal('wealth management'), v.literal('legal')]),
          v.metadata({ examples: [['tax', 'legal']] }),
        ),
        Role: v.pipe(
          v.picklist(['collaborator', 'manager']),
          v.metadata({ examples: ['collaborator'] }),
        ),
      }),
    ),
    response: v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P1234'] })) })),
  })

export const postBusinessGroupsIdSpacesSpaceIdLegalEntitiesPersonIdCustomersFolderIdSpacesHandler =
  defineHandler({
    param: v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
      spaceId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
      personId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
      folderId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
    }),
    json: v.partial(
      v.object({
        Logo: v.partial(
          v.object({
            Content64Encoded: v.pipe(v.string(), v.metadata({ examples: ['NIFHAZFA07GA='] })),
            Name: v.pipe(v.string(), v.metadata({ examples: ['toto.png'] })),
          }),
        ),
        Name: v.pipe(v.string(), v.metadata({ examples: ['Mon Entreprise'] })),
        TemplateSpaceId: v.pipe(v.string(), v.metadata({ examples: ['PKOJOFOFKAOKF'] })),
        Type: v.pipe(
          v.picklist(['enterprise', 'company', 'association']),
          v.metadata({ examples: ['company'] }),
        ),
      }),
    ),
    response: v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P1234'] })) })),
  })

export const getHubBusinessGroupsIdMenusHandler = defineHandler({
  param: v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
  response: v.partial(
    v.object({
      Menus: v.array(
        v.partial(
          v.object({
            Class: v.pipe(v.string(), v.metadata({ examples: ['Customer'] })),
            Id: v.pipe(v.string(), v.metadata({ examples: ['/F/Piozhgzihgiahgoi'] })),
            Name: v.pipe(v.string(), v.metadata({ examples: ['My Folder'] })),
          }),
        ),
      ),
      SpaceId: v.pipe(v.string(), v.metadata({ examples: ['PFHIAH4684'] })),
      SpaceName: v.pipe(v.string(), v.metadata({ examples: ['Mon entreprise'] })),
    }),
  ),
})

export const postHubDocumentsHandler = defineHandler({
  form: v.object({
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
  json: v.object({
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
  response: v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })),
})

export const getHubMenusHandler = defineHandler({
  response: v.partial(
    v.object({
      Menus: v.array(
        v.partial(
          v.object({
            Class: v.pipe(v.string(), v.metadata({ examples: ['Customer'] })),
            Id: v.pipe(v.string(), v.metadata({ examples: ['/F/Piozhgzihgiahgoi'] })),
            Name: v.pipe(v.string(), v.metadata({ examples: ['My Folder'] })),
          }),
        ),
      ),
      SpaceId: v.pipe(v.string(), v.metadata({ examples: ['PFHIAH4684'] })),
      SpaceName: v.pipe(v.string(), v.metadata({ examples: ['Mon entreprise'] })),
    }),
  ),
})

export const getHubMenusAllHandler = defineHandler({
  response: v.partial(
    v.object({
      BusinessGroup: v.partial(
        v.object({
          Id: v.pipe(v.string(), v.metadata({ examples: ['Piozhgzihgiahgoi'] })),
          Name: v.pipe(v.string(), v.metadata({ examples: ['My BusinessGroup'] })),
        }),
      ),
      Menus: v.array(
        v.partial(
          v.object({
            Class: v.pipe(v.string(), v.metadata({ examples: ['Customer'] })),
            Id: v.pipe(v.string(), v.metadata({ examples: ['/F/Piozhgzihgiahgoi'] })),
            Name: v.pipe(v.string(), v.metadata({ examples: ['My Folder'] })),
          }),
        ),
      ),
      SpaceId: v.pipe(v.string(), v.metadata({ examples: ['PFHIAH4684'] })),
      SpaceName: v.pipe(v.string(), v.metadata({ examples: ['Mon entreprise'] })),
    }),
  ),
})

export const postHubPayslipsHandler = defineHandler({
  form: v.object({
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
  json: v.object({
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
  response: v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })),
})

export const postHubSpacesSpaceIdDocumentsHandler = defineHandler({
  param: v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
  form: v.object({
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
  json: v.object({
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
  response: v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })),
})

export const getHubSpacesSpaceIdMenusHandler = defineHandler({
  param: v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
  response: v.partial(
    v.object({
      Folders: v.array(
        v.partial(
          v.object({
            Id: v.pipe(v.string(), v.metadata({ examples: ['PIHDOIAH81'] })),
            Name: v.pipe(v.string(), v.metadata({ examples: ['My Folder'] })),
          }),
        ),
      ),
      Workbooks: v.array(v.pipe(v.string(), v.metadata({ examples: ['customer'] }))),
    }),
  ),
})

export const postHubSpacesSpaceIdPayslipsHandler = defineHandler({
  param: v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
  form: v.object({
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
  json: v.object({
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
  response: v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })),
})

export const getMenusHandler = defineHandler({
  response: v.partial(
    v.object({
      Label: v.pipe(v.string(), v.metadata({ examples: ['Dossier banque'] })),
      MenuId: v.pipe(v.string(), v.metadata({ examples: ['PFHIAH4684'] })),
      Pictogram: v.pipe(v.string(), v.metadata({ examples: ['KPFJAPFJKA'] })),
      SubMenus: v.array(
        v.partial(
          v.object({
            Label: v.pipe(v.string(), v.metadata({ examples: ['Dossier banque'] })),
            MenuId: v.pipe(v.string(), v.metadata({ examples: ['/F/Piozhgzihgiahgoi'] })),
            Pictogram: v.pipe(v.string(), v.metadata({ examples: ['KPFJAPFJKA'] })),
          }),
        ),
      ),
    }),
  ),
})

export const postMenusMenuIdDocumentsHandler = defineHandler({
  param: v.object({ menuId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
  form: v.object({
    Author: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] }))),
    Comment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['my document'] }))),
    Date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20161203'] }))),
    File: v.file(),
    Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
  }),
  json: v.object({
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
  response: v.partial(
    v.object({ Report: v.pipe(v.object({}), v.metadata({ examples: ['T1234'] })) }),
  ),
})

export const getProfileHandler = defineHandler({
  query: v.partial(
    v.object({ Contract: v.pipe(v.string(), v.metadata({ examples: ['member'] })) }),
  ),
  response: v.partial(
    v.object({
      Birth: v.partial(
        v.object({
          City: v.pipe(v.string(), v.metadata({ examples: ['Créteil'] })),
          Country: v.pipe(v.string(), v.metadata({ examples: ['FR'] })),
          Date: v.pipe(v.string(), v.metadata({ examples: ['19800101'] })),
          ZipCode: v.pipe(v.string(), v.metadata({ examples: ['94000'] })),
        }),
      ),
      BirthName: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
      FirstName: v.pipe(v.string(), v.metadata({ examples: ['Paule'] })),
      Name: v.pipe(v.string(), v.metadata({ examples: ['Durand'] })),
      PrivateSpaceId: v.pipe(v.string(), v.metadata({ examples: ['PFJAOJHFA'] })),
      Sex: v.picklist(['male', 'female']),
      Status: v.pipe(
        v.picklist(['validated', 'not validated']),
        v.metadata({ examples: ['Person'] }),
      ),
    }),
  ),
})

export const postProfileHandler = defineHandler({
  form: v.partial(
    v.object({
      Birth: v.partial(
        v.object({
          City: v.pipe(v.string(), v.metadata({ examples: ['Créteil'] })),
          Country: v.pipe(v.string(), v.metadata({ examples: ['France'] })),
          Date: v.pipe(v.string(), v.metadata({ examples: ['19800101'] })),
          ZipCode: v.pipe(v.string(), v.metadata({ examples: ['94000'] })),
        }),
      ),
      BirthName: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
      Email: v.pipe(v.string(), v.metadata({ examples: ['paule@durand.fr'] })),
      FirstName: v.pipe(v.string(), v.metadata({ examples: ['Paule'] })),
      IDFile: v.file(),
      Name: v.pipe(v.string(), v.metadata({ examples: ['Durand'] })),
      Sex: v.picklist(['male', 'female']),
    }),
  ),
  json: v.partial(
    v.object({
      Birth: v.partial(
        v.object({
          City: v.pipe(v.string(), v.metadata({ examples: ['Créteil'] })),
          Country: v.pipe(v.string(), v.metadata({ examples: ['FR'] })),
          Date: v.pipe(v.string(), v.metadata({ examples: ['19800101'] })),
          ZipCode: v.pipe(v.string(), v.metadata({ examples: ['94000'] })),
        }),
      ),
      BirthName: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
      Email: v.pipe(v.string(), v.metadata({ examples: ['paule@durand.fr'] })),
      FirstName: v.pipe(v.string(), v.metadata({ examples: ['Paule'] })),
      IDFile: v.partial(
        v.object({
          Content64Encoded: v.pipe(v.string(), v.metadata({ examples: ['PIHFPAH20FBIA='] })),
          Name: v.pipe(v.string(), v.metadata({ examples: ['id.png'] })),
        }),
      ),
      Name: v.pipe(v.string(), v.metadata({ examples: ['Durand'] })),
      Sex: v.picklist(['male', 'female']),
    }),
  ),
})

export const patchProfileHandler = defineHandler({
  form: v.partial(
    v.object({
      Birth: v.partial(
        v.object({
          City: v.pipe(v.string(), v.metadata({ examples: ['Créteil'] })),
          Country: v.pipe(v.string(), v.metadata({ examples: ['France'] })),
          Date: v.pipe(v.string(), v.metadata({ examples: ['19800101'] })),
          ZipCode: v.pipe(v.string(), v.metadata({ examples: ['94000'] })),
        }),
      ),
      BirthName: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
      Email: v.pipe(v.string(), v.metadata({ examples: ['paule@durand.fr'] })),
      FirstName: v.pipe(v.string(), v.metadata({ examples: ['Paule'] })),
      IDFile: v.file(),
      Name: v.pipe(v.string(), v.metadata({ examples: ['Durand'] })),
      Sex: v.picklist(['male', 'female']),
    }),
  ),
  json: v.partial(
    v.object({
      Birth: v.partial(
        v.object({
          City: v.pipe(v.string(), v.metadata({ examples: ['Créteil'] })),
          Country: v.pipe(v.string(), v.metadata({ examples: ['FR'] })),
          Date: v.pipe(v.string(), v.metadata({ examples: ['19800101'] })),
          ZipCode: v.pipe(v.string(), v.metadata({ examples: ['94000'] })),
        }),
      ),
      BirthName: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
      Email: v.pipe(v.string(), v.metadata({ examples: ['paule@durand.fr'] })),
      FirstName: v.pipe(v.string(), v.metadata({ examples: ['Paule'] })),
      IDFile: v.partial(
        v.object({
          Content64Encoded: v.pipe(v.string(), v.metadata({ examples: ['PIHFPAH20FBIA='] })),
          Name: v.pipe(v.string(), v.metadata({ examples: ['id.png'] })),
        }),
      ),
      Name: v.pipe(v.string(), v.metadata({ examples: ['Durand'] })),
      Sex: v.picklist(['male', 'female']),
    }),
  ),
})

export const patchProfileEmailHandler = defineHandler({
  json: v.union([
    v.partial(
      v.object({ Email: v.pipe(v.string(), v.metadata({ examples: ['paule@durand.fr'] })) }),
    ),
    v.partial(
      v.object({
        Email: v.pipe(v.string(), v.metadata({ examples: ['paule@durand.fr'] })),
        EmailCode: v.pipe(v.string(), v.metadata({ examples: ['1256'] })),
        SMSCode: v.pipe(v.string(), v.metadata({ examples: ['FAHF'] })),
      }),
    ),
  ]),
})

export const getProfileIdFileHandler = defineHandler({
  query: v.partial(
    v.object({ Contract: v.pipe(v.string(), v.metadata({ examples: ['member'] })) }),
  ),
  response: v.partial(
    v.object({
      Birth: v.partial(
        v.object({
          City: v.pipe(v.string(), v.metadata({ examples: ['Créteil'] })),
          Country: v.pipe(v.string(), v.metadata({ examples: ['FR'] })),
          Date: v.pipe(v.string(), v.metadata({ examples: ['19800101'] })),
          ZipCode: v.pipe(v.string(), v.metadata({ examples: ['94000'] })),
        }),
      ),
      BirthName: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
      FirstName: v.pipe(v.string(), v.metadata({ examples: ['Paule'] })),
      IDFile: v.partial(
        v.object({
          Content64Encoded: v.pipe(v.string(), v.metadata({ examples: ['PKDJFAJAFA'] })),
        }),
      ),
      Name: v.pipe(v.string(), v.metadata({ examples: ['Durand'] })),
      PrivateSpaceId: v.pipe(v.string(), v.metadata({ examples: ['PFJAOJHFA'] })),
      Sex: v.picklist(['male', 'female']),
      Status: v.pipe(
        v.picklist(['validated', 'not validated']),
        v.metadata({ examples: ['Person'] }),
      ),
    }),
  ),
})

export const patchProfileMobileHandler = defineHandler({
  json: v.union([
    v.partial(v.object({ Mobile: v.pipe(v.string(), v.metadata({ examples: [33606060606] })) })),
    v.partial(
      v.object({
        Mobile: v.pipe(v.string(), v.metadata({ examples: [33606060606] })),
        Password: v.pipe(v.string(), v.metadata({ examples: ['azerty'] })),
        SMSCode: v.pipe(v.string(), v.metadata({ examples: ['FAHF'] })),
      }),
    ),
  ]),
})

export const getRegistrationHandler = defineHandler({
  query: v.object({ Code: v.pipe(v.string(), v.metadata({ examples: ['HFIHA'] })) }),
  response: v.union([
    v.partial(
      v.object({
        Message: v.pipe(v.string(), v.metadata({ examples: ['Contacter Antoine Dupond'] })),
      }),
    ),
    v.partial(
      v.object({ url: v.pipe(v.string(), v.metadata({ examples: ['https://www.google.com'] })) }),
    ),
  ]),
})

export const postRegistrationHandler = defineHandler({
  json: v.partial(
    v.object({
      Code: v.pipe(v.string(), v.metadata({ examples: ['OJFOA'] })),
      Secret: v.pipe(v.string(), v.metadata({ examples: [123456] })),
    }),
  ),
  response: v.partial(
    v.object({
      Private: v.partial(
        v.object({
          FolderId: v.pipe(v.string(), v.metadata({ examples: ['POJFA987EA'] })),
          SpaceId: v.pipe(v.string(), v.metadata({ examples: ['P1234'] })),
        }),
      ),
    }),
  ),
})

export const getSessionHandler = defineHandler({ response: SessionSchema })

export const getSpacesHandler = defineHandler({
  query: v.partial(
    v.object({
      Name: v.pipe(v.string(), v.metadata({ examples: ['Mon Entreprise'] })),
      Type: v.pipe(
        v.picklist(['private', 'enterprise', 'company', 'association']),
        v.metadata({ examples: ['private'] }),
      ),
      RegistrationNumber: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
    }),
  ),
  response: v.array(
    v.partial(
      v.object({
        Id: v.pipe(v.string(), v.metadata({ examples: ['P12345'] })),
        ModificationDate: v.pipe(v.string(), v.metadata({ examples: ['20190325125042'] })),
        Name: v.pipe(v.string(), v.metadata({ examples: ['Mon Entreprise'] })),
        RegistrationNumber: v.pipe(v.string(), v.metadata({ examples: ['123456'] })),
        Type: v.pipe(
          v.picklist(['private', 'enterprise', 'company', 'association']),
          v.metadata({ examples: ['company'] }),
        ),
      }),
    ),
  ),
})

export const postSpacesHandler = defineHandler({
  json: v.partial(
    v.object({
      LegalStatut: v.pipe(v.string(), v.metadata({ examples: ['SA'] })),
      Logo: v.partial(
        v.object({
          Content64Encoded: v.pipe(v.string(), v.metadata({ examples: ['NIFHAZFA07GA='] })),
          Name: v.pipe(v.string(), v.metadata({ examples: ['toto.png'] })),
        }),
      ),
      Name: v.pipe(v.string(), v.metadata({ examples: ['Mon Entreprise'] })),
      RegistrationNumber: v.pipe(v.string(), v.metadata({ examples: [5146486846] })),
      TemplateSpaceId: v.pipe(v.string(), v.metadata({ examples: ['PKOJOFOFKAOKF'] })),
      Type: v.pipe(
        v.picklist(['enterprise', 'company', 'association']),
        v.metadata({ examples: ['company'] }),
      ),
    }),
  ),
  response: v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P1234'] })) })),
})

export const getSpacesAllHandler = defineHandler({
  query: v.partial(
    v.object({
      Name: v.pipe(v.string(), v.metadata({ examples: ['Mon Entreprise'] })),
      Type: v.pipe(
        v.picklist(['private', 'enterprise', 'company', 'association']),
        v.metadata({ examples: ['private'] }),
      ),
    }),
  ),
  response: v.array(
    v.partial(
      v.object({
        Id: v.pipe(v.string(), v.metadata({ examples: ['P12345'] })),
        ModificationDate: v.pipe(v.string(), v.metadata({ examples: ['20190325125042'] })),
        Name: v.pipe(v.string(), v.metadata({ examples: ['Mon Entreprise'] })),
        RegistrationNumber: v.pipe(v.string(), v.metadata({ examples: ['123456'] })),
        Type: v.pipe(
          v.picklist(['private', 'enterprise', 'company', 'association']),
          v.metadata({ examples: ['company'] }),
        ),
      }),
    ),
  ),
})

export const getSpacesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })) }),
  response: v.partial(
    v.object({
      Id: v.pipe(v.string(), v.metadata({ examples: ['P12345'] })),
      ModificationDate: v.pipe(v.string(), v.metadata({ examples: ['20190325125042'] })),
      Name: v.pipe(v.string(), v.metadata({ examples: ['Mon Entreprise'] })),
      Type: v.pipe(
        v.picklist(['private', 'enterprise', 'company', 'association']),
        v.metadata({ examples: ['company'] }),
      ),
    }),
  ),
})

export const deleteSpacesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })) }),
})

export const patchSpacesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })) }),
  json: v.partial(
    v.object({
      Logo: v.partial(
        v.object({
          Content64Encoded: v.pipe(v.string(), v.metadata({ examples: ['NIFHAZFA07GA='] })),
          Name: v.pipe(v.string(), v.metadata({ examples: ['toto.png'] })),
        }),
      ),
      Name: v.pipe(v.string(), v.metadata({ examples: ['Mon Entreprise'] })),
      TemplateSpaceId: v.pipe(v.string(), v.metadata({ examples: ['PHAOH8486'] })),
    }),
  ),
})

export const getSpacesIdAccountingYearHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })) }),
  query: v.partial(
    v.object({
      End: v.pipe(v.string(), v.metadata({ examples: ['201603'] })),
      EffectiveDate: v.pipe(v.string(), v.metadata({ examples: ['20160301'] })),
    }),
  ),
  response: v.array(
    v.intersect([
      AccountingYearSchema,
      v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P45IHFA'] })) })),
    ]),
  ),
})

export const postSpacesIdAccountingYearHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P198746'] })) }),
  json: v.partial(
    v.object({
      About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
      Comment: v.pipe(v.string(), v.metadata({ examples: ['ogm of the company'] })),
      End: v.pipe(v.string(), v.metadata({ examples: ['20181231'] })),
      Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
      Keywords: v.pipe(v.array(v.string()), v.metadata({ examples: [['paris', 'comptabilité']] })),
      Level: v.pipe(
        v.picklist(['confidential', 'regular', 'public']),
        v.metadata({ examples: ['confidential'] }),
      ),
      NetIncome: v.pipe(v.number(), v.metadata({ examples: [52634.36] })),
      NetPosition: v.pipe(v.number(), v.metadata({ examples: [14580.36] })),
      Start: v.pipe(v.string(), v.metadata({ examples: ['20180101'] })),
      Tax: v.pipe(v.number(), v.metadata({ examples: [45698.36] })),
      TaxableIncome: v.pipe(v.number(), v.metadata({ examples: [869523.36] })),
      Turnover: v.pipe(v.number(), v.metadata({ examples: [1025.36] })),
    }),
  ),
  response: v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })),
})

export const getSpacesIdCollectiveDecisionHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })) }),
  query: v.partial(
    v.object({
      Date: v.pipe(v.string(), v.metadata({ examples: ['20160302,null'] })),
      Event: v.pipe(v.string(), v.metadata({ examples: ['OGM'] })),
      Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
      HasCompanyRegistrationCertificate: v.pipe(
        v.picklist(['true', 'false']),
        v.metadata({ examples: ['true'] }),
      ),
      HasStatus: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: ['true'] })),
      HasSireneRegister: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: ['true'] })),
      HasMinutes: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: ['true'] })),
    }),
  ),
  response: v.array(
    v.intersect([
      CollectiveDecisionSchema,
      v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P45IHFA'] })) })),
    ]),
  ),
})

export const postSpacesIdCollectiveDecisionHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P198746'] })) }),
  json: v.partial(
    v.object({
      About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
      Comment: v.pipe(v.string(), v.metadata({ examples: ['ogm of the company'] })),
      Date: v.pipe(v.string(), v.metadata({ examples: ['20180202'] })),
      DividendDistributions: v.pipe(v.number(), v.metadata({ examples: [1025.36] })),
      DividendDistributionsDate: v.pipe(v.string(), v.metadata({ examples: ['20180203'] })),
      Event: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          "for space type 'company' enums allowed are  'EGM','CGM','OGM','ConstituentAssembly','SolePartner','OtherEvent','Office','ExecutiveCommittee','Consulting','Board','PartnersMeeting' and for space type 'association' enums allowed are 'EGM','CGM','OGM','Other','Office','ExecutiveCommittee'",
        ),
        v.metadata({ examples: ['EGM'] }),
      ),
      Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
      Keywords: v.pipe(v.array(v.string()), v.metadata({ examples: [['paris', 'comptabilité']] })),
      Level: v.pipe(
        v.picklist(['confidential', 'regular', 'public']),
        v.metadata({ examples: ['confidential'] }),
      ),
    }),
  ),
  response: v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })),
})

export const getSpacesIdCompanyEntitiesHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })) }),
  query: v.partial(
    v.object({
      Name: v.pipe(v.string(), v.metadata({ examples: ['Source de France'] })),
      LegalName: v.pipe(v.string(), v.metadata({ examples: ['Source de France SAS'] })),
      RegistrationNumber: v.pipe(v.string(), v.metadata({ examples: ['12356213854'] })),
    }),
  ),
  response: v.array(CompanyEntitySchema),
})

export const postSpacesIdCompanyEntitiesHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['T198746'] })) }),
  json: v.partial(
    v.object({
      ApeCode: v.pipe(v.string(), v.metadata({ examples: ['420F'] })),
      ArchivalDate: v.pipe(v.string(), v.metadata({ examples: ['20160203'] })),
      Comment: v.pipe(v.string(), v.metadata({ examples: ['my brother'] })),
      LegalName: v.pipe(v.string(), v.metadata({ examples: ['Mon entreprise Dupond'] })),
      LegalStatut: v.pipe(v.string(), v.metadata({ examples: ['SAS'] })),
      Name: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
      RegistrationNumber: v.pipe(v.string(), v.metadata({ examples: ['236542158'] })),
      Type: v.pipe(v.string(), v.metadata({ examples: ['EPT'] })),
      VatNumber: v.pipe(v.string(), v.metadata({ examples: ['46546847864'] })),
    }),
  ),
  response: v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })),
})

export const getSpacesIdCompanyEntitiesAllHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })) }),
  query: v.partial(
    v.object({
      Name: v.pipe(v.string(), v.metadata({ examples: ['Source de France'] })),
      RegistrationNumber: v.pipe(v.string(), v.metadata({ examples: ['12356213854'] })),
    }),
  ),
  response: v.array(CompanyEntitySchema),
})

export const getSpacesIdCompanyEntitiesCompanyIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
    companyId: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
  }),
  response: CompanyEntitySchema,
})

export const patchSpacesIdCompanyEntitiesCompanyIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P187867864'] })),
    companyId: v.pipe(v.string(), v.metadata({ examples: ['P1863763784'] })),
  }),
  json: v.partial(
    v.object({
      ApeCode: v.pipe(v.string(), v.metadata({ examples: ['420F'] })),
      ArchivalDate: v.pipe(v.string(), v.metadata({ examples: ['20160203'] })),
      Comment: v.pipe(v.string(), v.metadata({ examples: ['my brother'] })),
      LegalName: v.pipe(v.string(), v.metadata({ examples: ['Mon entreprise Dupond'] })),
      LegalStatut: v.pipe(v.string(), v.metadata({ examples: ['SAS'] })),
      Name: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
      RegistrationNumber: v.pipe(v.string(), v.metadata({ examples: ['236542158'] })),
      Type: v.pipe(v.string(), v.metadata({ examples: ['EPT'] })),
      VatNumber: v.pipe(v.string(), v.metadata({ examples: ['46546847864'] })),
    }),
  ),
})

export const getSpacesIdCompanyEntitiesPersonIdDetailsHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
    personId: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
  }),
  response: v.array(
    v.partial(
      v.object({
        Address: v.partial(
          v.object({
            City: v.pipe(v.string(), v.metadata({ examples: ['Paris'] })),
            Complement: v.pipe(v.string(), v.metadata({ examples: ['batiment A'] })),
            Country: v.pipe(v.string(), v.metadata({ examples: ['France'] })),
            Street: v.pipe(v.string(), v.metadata({ examples: ['2, rue du chateau'] })),
            ZipCode: v.pipe(v.string(), v.metadata({ examples: ['75001'] })),
          }),
        ),
        Designation: v.pipe(v.string(), v.metadata({ examples: ['Office'] })),
        Email: v.array(v.pipe(v.string(), v.metadata({ examples: [['bertrand@monmail.com']] }))),
        Phone: v.array(v.pipe(v.string(), v.metadata({ examples: [['+33606060606']] }))),
      }),
    ),
  ),
})

export const postSpacesIdCompanyEntitiesPersonIdDetailsHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
    personId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
  }),
  json: v.partial(
    v.object({
      Address: v.partial(
        v.object({
          City: v.pipe(v.string(), v.metadata({ examples: ['Paris'] })),
          Complement: v.pipe(v.string(), v.metadata({ examples: ['batiment A'] })),
          Country: v.pipe(v.string(), v.metadata({ examples: ['France'] })),
          Street: v.pipe(v.string(), v.metadata({ examples: ['2, rue du chateau'] })),
          ZipCode: v.pipe(v.string(), v.metadata({ examples: ['75001'] })),
        }),
      ),
      Designation: v.pipe(v.string(), v.metadata({ examples: ['Office'] })),
      Email: v.array(v.pipe(v.string(), v.metadata({ examples: [['bertrand@monmail.com']] }))),
      Phone: v.array(v.pipe(v.string(), v.metadata({ examples: [['+33606060606']] }))),
    }),
  ),
})

export const deleteSpacesIdCompanyEntitiesPersonIdDetailsDesignationHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
    personId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
    designation: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
  }),
})

export const postSpacesIdDocumentsDownloadHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P198746'] })) }),
  json: v.partial(
    v.object({ DocumentId: v.array(v.pipe(v.string(), v.metadata({ examples: ['POFA872498'] }))) }),
  ),
  response: v.partial(
    v.object({ ZipFile: v.pipe(v.string(), v.metadata({ examples: ['KPFKPKAAFKFJ'] })) }),
  ),
})

export const getSpacesIdFoldersFolderIdPersonsMemberIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
    memberId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
    folderId: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
  }),
  response: v.array(
    v.partial(
      v.object({
        Active: v.pipe(v.string(), v.metadata({ examples: ['no'] })),
        IsAdmin: v.pipe(v.string(), v.metadata({ examples: ['yes'] })),
        MemberId: v.pipe(v.string(), v.metadata({ examples: ['P12345'] })),
        Name: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
        Role: v.pipe(v.string(), v.metadata({ examples: ['collaborator'] })),
      }),
    ),
  ),
})

export const patchSpacesIdFoldersFolderIdPersonsMemberIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
    memberId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
    folderId: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
  }),
  json: v.partial(
    v.object({
      Groups: v.pipe(
        v.union([
          v.literal('tax'),
          v.literal('wealth management'),
          v.literal('social'),
          v.literal('social manager'),
          v.literal('purchases'),
          v.literal('sales'),
          v.literal('legal'),
          v.literal('accounting'),
        ]),
        v.metadata({ examples: [['social', 'legal']] }),
      ),
      IsAdmin: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      Role: v.pipe(
        v.picklist(['collaborator', 'assistant', 'empty']),
        v.metadata({ examples: ['collaborator'] }),
      ),
    }),
  ),
})

export const patchSpacesIdFoldersFolderIdPersonsMemberIdActiveaccessHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
    memberId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
    folderId: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
  }),
})

export const patchSpacesIdFoldersFolderIdPersonsMemberIdUnactiveaccessHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
    memberId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
    folderId: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
  }),
})

export const postSpacesIdFoldersFolderIdPersonsPersonIdGuestInSpaceHandler = defineHandler({
  param: v.object({
    folderId: v.pipe(v.string(), v.metadata({ examples: ['T198NFNIAJFAA46'] })),
    personId: v.pipe(v.string(), v.metadata({ examples: ['P198NFNIAJFAA46'] })),
    id: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  json: InvitationPersonSchema,
})

export const getSpacesIdGroupsHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })) }),
  query: v.partial(v.object({ Name: v.pipe(v.string(), v.metadata({ examples: ['RH'] })) })),
  response: v.array(GroupSchema),
})

export const postSpacesIdGroupsHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['T198746'] })) }),
  json: v.partial(
    v.object({
      EndDate: v.pipe(v.string(), v.metadata({ examples: ['20160203'] })),
      Name: v.pipe(v.string(), v.metadata({ examples: ['RH'] })),
    }),
  ),
  response: v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })),
})

export const getSpacesIdGroupsAllHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })) }),
  query: v.partial(v.object({ Name: v.pipe(v.string(), v.metadata({ examples: ['RH'] })) })),
  response: v.array(GroupSchema),
})

export const getSpacesIdGroupsGroupIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
    groupId: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
  }),
  response: v.intersect([
    GroupSchema,
    v.partial(
      v.object({
        Accesses: v.partial(
          v.object({
            Id: v.pipe(v.string(), v.metadata({ examples: ['PAHIA1564165'] })),
            Name: v.pipe(v.string(), v.metadata({ examples: ['Social'] })),
            Right: v.pipe(v.picklist(['read', 'write']), v.metadata({ examples: ['read'] })),
          }),
        ),
        Persons: v.partial(
          v.object({ MemberId: v.pipe(v.string(), v.metadata({ examples: ['PAHIA1564165'] })) }),
        ),
      }),
    ),
  ]),
})

export const patchSpacesIdGroupsGroupIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P187867864'] })),
    groupId: v.pipe(v.string(), v.metadata({ examples: ['P1863763784'] })),
  }),
  json: v.partial(
    v.object({
      EndDate: v.pipe(v.string(), v.metadata({ examples: ['20160203'] })),
      Name: v.pipe(v.string(), v.metadata({ examples: ['RH'] })),
    }),
  ),
})

export const deleteSpacesIdGroupsGroupIdFoldersFolderIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P187867864'] })),
    groupId: v.pipe(v.string(), v.metadata({ examples: ['P1863763784'] })),
    folderId: v.pipe(v.string(), v.metadata({ examples: ['P1863763784'] })),
  }),
})

export const patchSpacesIdGroupsGroupIdFoldersFolderIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P187867864'] })),
    groupId: v.pipe(v.string(), v.metadata({ examples: ['P1863763784'] })),
    folderId: v.pipe(v.string(), v.metadata({ examples: ['P1863763784'] })),
  }),
  json: v.partial(
    v.object({ Right: v.pipe(v.picklist(['read', 'write']), v.metadata({ examples: ['read'] })) }),
  ),
})

export const deleteSpacesIdGroupsGroupIdPersonsMemberIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P187867864'] })),
    groupId: v.pipe(v.string(), v.metadata({ examples: ['P1863763784'] })),
    memberId: v.pipe(v.string(), v.metadata({ examples: ['P1863763784'] })),
  }),
})

export const patchSpacesIdGroupsGroupIdPersonsMemberIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P187867864'] })),
    groupId: v.pipe(v.string(), v.metadata({ examples: ['P1863763784'] })),
    memberId: v.pipe(v.string(), v.metadata({ examples: ['P1863763784'] })),
  }),
})

export const getSpacesIdLegalHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })) }),
  response: LegalSchema,
})

export const patchSpacesIdLegalHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })) }),
  json: LegalSchema,
})

export const getSpacesIdLogoHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })) }),
  response: SpaceSchema,
})

export const getSpacesIdPersonsHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })) }),
  query: v.partial(
    v.object({
      Function: v.pipe(v.string(), v.metadata({ examples: ['employee'] })),
      Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
      Name: v.pipe(v.string(), v.metadata({ examples: ['Germain'] })),
      Validated: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: ['true'] })),
      Email: v.pipe(v.string(), v.metadata({ examples: ['maxgermain@maxgermain.com'] })),
    }),
  ),
  response: v.array(PersonSchema),
})

export const postSpacesIdPersonsHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P198746'] })) }),
  json: v.partial(
    v.object({
      Address: v.partial(
        v.object({
          City: v.pipe(v.string(), v.metadata({ examples: ['Paris'] })),
          Complement: v.pipe(v.string(), v.metadata({ examples: ['batiment A'] })),
          Country: v.pipe(v.string(), v.metadata({ examples: ['France'] })),
          Street: v.pipe(v.string(), v.metadata({ examples: ['2, rue du chateau'] })),
          ZipCode: v.pipe(v.string(), v.metadata({ examples: ['75001'] })),
        }),
      ),
      ArchivalDate: v.pipe(v.string(), v.metadata({ examples: ['20160203'] })),
      Birth: v.partial(
        v.object({
          Date: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [19671231] })),
          Place: v.pipe(v.string(), v.metadata({ examples: ['Lille'] })),
        }),
      ),
      Comment: v.pipe(v.string(), v.metadata({ examples: ['my brother'] })),
      Email: v.pipe(v.string(), v.metadata({ examples: ['bertrand@monmail.com'] })),
      FirstName: v.pipe(v.string(), v.metadata({ examples: ['Bertrand'] })),
      Mobile: v.pipe(v.string(), v.metadata({ examples: ['+33606060606'] })),
      Name: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
      Sex: v.pipe(v.picklist(['male', 'female']), v.metadata({ examples: ['male'] })),
    }),
  ),
  response: v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })),
})

export const getSpacesIdPersonsAllHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })) }),
  query: v.partial(
    v.object({
      Name: v.pipe(v.string(), v.metadata({ examples: ['Germain'] })),
      Function: v.pipe(v.string(), v.metadata({ examples: ['employee'] })),
      Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
      Validated: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: ['true'] })),
      Email: v.pipe(v.string(), v.metadata({ examples: ['maxgermain@maxgermain.com'] })),
    }),
  ),
  response: v.array(PersonSchema),
})

export const patchSpacesIdPersonsMemberIdPlayerHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
    memberId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
  }),
  json: v.object({
    ClientManagement: v.optional(v.picklist(['no', 'manager', 'adn'])),
    IsAdmin: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
    Player: v.pipe(
      v.picklist(['guest', 'owner', 'manager', 'assistant', 'collaborator']),
      v.metadata({ examples: ['guest'] }),
    ),
    PlayerEnd: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20210203'] }))),
  }),
})

export const getSpacesIdPersonsPersonIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
    personId: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
  }),
  response: v.intersect([
    PersonSchema,
    v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T45IHFA'] })) })),
    v.partial(
      v.object({
        ModificationDate: v.pipe(v.string(), v.metadata({ examples: ['20190325125042'] })),
      }),
    ),
    v.partial(v.object({ MemberId: v.pipe(v.string(), v.metadata({ examples: ['P1A6FD090A'] })) })),
  ]),
})

export const deleteSpacesIdPersonsPersonIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
    personId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
  }),
})

export const patchSpacesIdPersonsPersonIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
    personId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
  }),
  json: v.partial(
    v.object({
      Address: v.partial(
        v.object({
          City: v.pipe(v.string(), v.metadata({ examples: ['Paris'] })),
          Complement: v.pipe(v.string(), v.metadata({ examples: ['batiment A'] })),
          Country: v.pipe(v.string(), v.metadata({ examples: ['France'] })),
          Street: v.pipe(v.string(), v.metadata({ examples: ['2, rue du chateau'] })),
          ZipCode: v.pipe(v.string(), v.metadata({ examples: ['75001'] })),
        }),
      ),
      ArchivalDate: v.pipe(v.string(), v.metadata({ examples: ['20160203'] })),
      Birth: v.partial(
        v.object({
          Date: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [19671231] })),
          Place: v.pipe(v.string(), v.metadata({ examples: ['Lille'] })),
        }),
      ),
      Comment: v.pipe(v.string(), v.metadata({ examples: ['my brother'] })),
      Email: v.pipe(v.string(), v.metadata({ examples: ['bertrand@monmail.com'] })),
      FirstName: v.pipe(v.string(), v.metadata({ examples: ['Bertrand'] })),
      Mobile: v.pipe(v.string(), v.metadata({ examples: ['+33606060606'] })),
      Name: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
      Sex: v.pipe(v.picklist(['male', 'female']), v.metadata({ examples: ['male'] })),
    }),
  ),
})

export const getSpacesIdPersonsPersonIdDetailsHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
    personId: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
  }),
  response: v.array(
    v.partial(
      v.object({
        Address: v.partial(
          v.object({
            City: v.pipe(v.string(), v.metadata({ examples: ['Paris'] })),
            Complement: v.pipe(v.string(), v.metadata({ examples: ['batiment A'] })),
            Country: v.pipe(v.string(), v.metadata({ examples: ['France'] })),
            Street: v.pipe(v.string(), v.metadata({ examples: ['2, rue du chateau'] })),
            ZipCode: v.pipe(v.string(), v.metadata({ examples: ['75001'] })),
          }),
        ),
        Designation: v.pipe(v.string(), v.metadata({ examples: ['Office'] })),
        Email: v.array(v.pipe(v.string(), v.metadata({ examples: [['bertrand@monmail.com']] }))),
        Phone: v.array(v.pipe(v.string(), v.metadata({ examples: [['+33606060606']] }))),
      }),
    ),
  ),
})

export const postSpacesIdPersonsPersonIdDetailsHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
    personId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
  }),
  json: v.partial(
    v.object({
      Address: v.partial(
        v.object({
          City: v.pipe(v.string(), v.metadata({ examples: ['Paris'] })),
          Complement: v.pipe(v.string(), v.metadata({ examples: ['batiment A'] })),
          Country: v.pipe(v.string(), v.metadata({ examples: ['France'] })),
          Street: v.pipe(v.string(), v.metadata({ examples: ['2, rue du chateau'] })),
          ZipCode: v.pipe(v.string(), v.metadata({ examples: ['75001'] })),
        }),
      ),
      Designation: v.pipe(v.string(), v.metadata({ examples: ['Office'] })),
      Email: v.array(v.pipe(v.string(), v.metadata({ examples: [['bertrand@monmail.com']] }))),
      Phone: v.array(v.pipe(v.string(), v.metadata({ examples: [['+33606060606']] }))),
    }),
  ),
})

export const deleteSpacesIdPersonsPersonIdDetailsDesignationHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
    personId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
    designation: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
  }),
})

export const getSpacesIdPersonsPersonIdFoldersHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
    personId: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
  }),
  query: v.partial(v.object({ Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })) })),
  response: v.array(FolderSchema),
})

export const getSpacesIdPersonsPersonIdGroupsHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
    personId: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
  }),
  response: v.array(GroupSchema),
})

export const getSpacesIdPersonsPersonIdPortfoliosHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
    personId: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
  }),
  response: v.array(
    v.intersect([
      PortfolioSchema,
      v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P45IHFA'] })) })),
    ]),
  ),
})

export const postSpacesIdPersonsPersonIdPortfoliosHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P198746'] })),
    personId: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
  }),
  json: v.partial(
    v.object({
      About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
      ArchivalDate: v.pipe(v.string(), v.metadata({ examples: ['20160203'] })),
      Designation: v.pipe(v.string(), v.metadata({ examples: ['My Portfolio'] })),
      Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
      Keywords: v.pipe(v.array(v.string()), v.metadata({ examples: [['paris', 'comptabilité']] })),
      Level: v.pipe(
        v.picklist(['confidential', 'regular', 'public']),
        v.metadata({ examples: ['confidential'] }),
      ),
      Name: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
    }),
  ),
  response: v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P1234'] })) })),
})

export const patchSpacesIdPortfoliosPortfolioIdPersonsMemberIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
    memberId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
    portfolioId: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
  }),
  json: v.partial(
    v.object({
      Apply: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      Groups: v.pipe(
        v.union([
          v.literal('tax'),
          v.literal('wealth management'),
          v.literal('social'),
          v.literal('social manager'),
          v.literal('purchases'),
          v.literal('sales'),
          v.literal('legal'),
          v.literal('accounting'),
        ]),
        v.metadata({ examples: [['social', 'legal']] }),
      ),
      IsAdmin: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      Role: v.pipe(
        v.picklist(['collaborator', 'assistant', 'empty']),
        v.metadata({ examples: ['collaborator'] }),
      ),
    }),
  ),
})

export const getSpacesIdProfessionalVehiclesHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })) }),
  query: v.partial(
    v.object({ Designation: v.pipe(v.string(), v.metadata({ examples: ['peugeot'] })) }),
  ),
  response: v.array(
    v.intersect([
      ProfessionalVehicleSchema,
      v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P45IHFA'] })) })),
    ]),
  ),
})

export const postSpacesIdProfessionalVehiclesHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P198746'] })) }),
  json: v.partial(
    v.object({
      About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
      Brand: v.pipe(v.string(), v.metadata({ examples: ['Renault'] })),
      Comment: v.pipe(v.string(), v.metadata({ examples: ['Peugeot Lyon'] })),
      CompanyTax: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      DateIn: v.pipe(v.string(), v.metadata({ examples: ['20201802'] })),
      DateOut: v.pipe(v.string(), v.metadata({ examples: ['20201802'] })),
      Designation: v.pipe(v.string(), v.metadata({ examples: ['peugeot siège'] })),
      Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
      Keywords: v.pipe(v.array(v.string()), v.metadata({ examples: [['paris', 'clio']] })),
      Level: v.pipe(
        v.picklist(['confidential', 'regular', 'public']),
        v.metadata({ examples: ['confidential'] }),
      ),
      Model: v.pipe(v.string(), v.metadata({ examples: ['Clio'] })),
      RegistrationDate: v.pipe(v.string(), v.metadata({ examples: ['20181231'] })),
      RegistrationNumber: v.pipe(v.string(), v.metadata({ examples: ['AA001AA'] })),
      Type: v.pipe(v.string(), v.metadata({ examples: ['car'] })),
      Value: v.pipe(v.number(), v.metadata({ examples: [1500.23] })),
    }),
  ),
  response: v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })),
})

export const getSpacesIdSettingsNf203LogsHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })) }),
  response: v.partial(v.object({ Enabled: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
})

export const postSpacesIdSettingsNf203LogsHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P198746'] })) }),
  json: v.partial(v.object({ Enabled: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
})

export const getSpacesIdStatusHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })) }),
  response: v.array(
    v.partial(
      v.object({
        Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
        Comment: v.pipe(v.string(), v.metadata({ examples: ['my first code'] })),
        Label: v.pipe(v.string(), v.metadata({ examples: ['code 1'] })),
      }),
    ),
  ),
})

export const postSpacesIdStatusHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })) }),
  json: v.partial(
    v.object({
      Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
      Comment: v.pipe(v.string(), v.metadata({ examples: ['my first code'] })),
      Label: v.pipe(v.string(), v.metadata({ examples: ['code 1'] })),
    }),
  ),
})

export const deleteSpacesIdStatusCodeHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
    code: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
  }),
})

export const getSpacesIdTaxContractsHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })) }),
  response: v.array(
    v.intersect([
      TaxContractSchema,
      v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P45IHFA'] })) })),
    ]),
  ),
})

export const postSpacesIdTaxContractsHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P198746'] })) }),
  json: v.partial(
    v.object({
      About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
      Comment: v.pipe(v.string(), v.metadata({ examples: ['ogm of the company'] })),
      Designation: v.pipe(v.string(), v.metadata({ examples: ['année 2019'] })),
      End: v.pipe(v.string(), v.metadata({ examples: ['20181231'] })),
      Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
      Keywords: v.pipe(v.array(v.string()), v.metadata({ examples: [['paris', 'comptabilité']] })),
      Level: v.pipe(
        v.picklist(['confidential', 'regular', 'public']),
        v.metadata({ examples: ['confidential'] }),
      ),
      Start: v.pipe(v.string(), v.metadata({ examples: ['20180101'] })),
    }),
  ),
  response: v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })),
})

export const getSpacesIdTriggersHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })) }),
  response: v.array(TriggerSchema),
})

export const postSpacesIdTriggersNameHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P198746'] })),
    name: v.pipe(v.string(), v.metadata({ examples: ['collect'] })),
  }),
})

export const deleteSpacesIdTriggersNameHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P198746'] })),
    name: v.pipe(v.string(), v.metadata({ examples: ['collect'] })),
  }),
})

export const deleteSpacesSpaceIdCommonFoldersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
})

export const patchSpacesSpaceIdCommonFoldersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  json: v.partial(
    v.object({
      About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
      ArchivalDate: v.pipe(v.string(), v.metadata({ examples: ['20160203'] })),
      Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
      Keywords: v.pipe(v.array(v.string()), v.metadata({ examples: [['paris', 'comptabilité']] })),
      Level: v.pipe(
        v.picklist(['confidential', 'regular', 'public']),
        v.metadata({ examples: ['confidential'] }),
      ),
      Name: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
    }),
  ),
})

export const getSpacesSpaceIdCompanyEntitiesIdFollowUpsHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  response: v.array(FolderSchema),
})

export const getSpacesSpaceIdCustomersHandler = defineHandler({
  param: v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
  query: v.partial(v.object({ CustomerNumber: v.string(), WithContractingPartner: v.string() })),
  response: v.array(CustomerSchema),
})

export const getSpacesSpaceIdCustomersAllHandler = defineHandler({
  param: v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
  query: v.partial(v.object({ CustomerNumber: v.string(), WithContractingPartner: v.string() })),
  response: v.array(CustomerSchema),
})

export const getSpacesSpaceIdDocumentsHandler = defineHandler({
  param: v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
  query: v.partial(
    v.object({
      FullText: v.pipe(v.string(), v.metadata({ examples: ['durand'] })),
      Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
      Class: v.pipe(v.string(), v.metadata({ examples: ['payslip'] })),
    }),
  ),
  response: v.array(
    v.partial(
      v.object({
        Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
        Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
        Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
        Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
        Extension: v.pipe(v.string(), v.metadata({ examples: ['pdf'] })),
        Folders: v.array(
          v.partial(
            v.object({
              Id: v.pipe(v.string(), v.metadata({ examples: ['PHFIHA393'] })),
              Name: v.pipe(v.string(), v.metadata({ examples: ['My Folder'] })),
            }),
          ),
        ),
        Id: v.pipe(v.string(), v.metadata({ examples: ['P45IHFA'] })),
        Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
      }),
    ),
  ),
})

export const patchSpacesSpaceIdDocumentsDocumentIdHandler = defineHandler({
  param: v.object({
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
    documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
  }),
  json: v.partial(
    v.object({
      Accounting: v.partial(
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
          YearMonth: v.pipe(v.string(), v.metadata({ examples: [201802] })),
        }),
      ),
      Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
      Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
      Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
      Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
      Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
    }),
  ),
})

export const getSpacesSpaceIdDocumentsDocumentIdExtendHandler = defineHandler({
  param: v.object({
    documentId: v.pipe(v.string(), v.metadata({ examples: ['P15646IFHA476'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  response: v.array(v.intersect([DocumentSchema, v.partial(v.object({ Extend: v.object({}) }))])),
})

export const postSpacesSpaceIdDocumentsDocumentIdExtendHandler = defineHandler({
  param: v.object({
    documentId: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  json: v.object({}),
  response: v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P1234'] })) })),
})

export const getSpacesSpaceIdDocumentsDocumentIdFoldersHandler = defineHandler({
  param: v.object({
    documentId: v.pipe(v.string(), v.metadata({ examples: ['P15646IFHA476'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  response: v.partial(
    v.object({
      Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
      Class: v.array(v.pipe(v.string(), v.metadata({ examples: [['Contract', 'Invoice']] }))),
      Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
      Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
      Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
      Extension: v.pipe(v.string(), v.metadata({ examples: ['png'] })),
      FolderDate: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
      Folders: v.array(
        v.partial(
          v.object({
            Id: v.pipe(v.string(), v.metadata({ examples: ['PHFIHA393'] })),
            Name: v.pipe(v.string(), v.metadata({ examples: ['My Folder'] })),
          }),
        ),
      ),
      Id: v.pipe(v.string(), v.metadata({ examples: ['P45IHFA'] })),
      Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
    }),
  ),
})

export const postSpacesSpaceIdDocumentsDocumentIdMailingHandler = defineHandler({
  param: v.object({
    documentId: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  json: v.partial(
    v.object({
      Address: v.partial(
        v.object({
          City: v.pipe(v.string(), v.metadata({ examples: ['Paris'] })),
          Complement: v.pipe(v.string(), v.metadata({ examples: ['batiment A'] })),
          Country: v.pipe(v.string(), v.metadata({ examples: ['France'] })),
          Street: v.pipe(v.string(), v.metadata({ examples: ['2, rue du chateau'] })),
          ZipCode: v.pipe(v.string(), v.metadata({ examples: ['75001'] })),
        }),
      ),
      Name: v.pipe(v.string(), v.metadata({ examples: ['Société Dupond'] })),
    }),
  ),
  response: v.partial(
    v.object({
      PageNb: v.pipe(v.number(), v.metadata({ examples: [2] })),
      Price: v.pipe(v.string(), v.metadata({ examples: ['1.37'] })),
    }),
  ),
})

export const getSpacesSpaceIdDocumentsDocumentIdMailingpriceHandler = defineHandler({
  param: v.object({
    documentId: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  response: v.partial(
    v.object({
      PageNb: v.pipe(v.number(), v.metadata({ examples: [2] })),
      Price: v.pipe(v.string(), v.metadata({ examples: ['1.37'] })),
    }),
  ),
})

export const getSpacesSpaceIdDocumentsDocumentIdVersionsHandler = defineHandler({
  param: v.object({
    documentId: v.pipe(v.string(), v.metadata({ examples: ['P15646IFHA476'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  response: v.array(DocumentSchema),
})

export const postSpacesSpaceIdDocumentsDocumentIdVersionsHandler = defineHandler({
  param: v.object({
    documentId: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  form: v.partial(
    v.object({
      Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
      Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
      Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
      Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
      File: v.file(),
      Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
    }),
  ),
  json: v.partial(
    v.object({
      Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
      Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
      Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
      Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
      File: v.partial(
        v.object({
          Content64Encoded: v.pipe(v.string(), v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] })),
          Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
        }),
      ),
      Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
    }),
  ),
  response: v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P1234'] })) })),
})

export const getSpacesSpaceIdDocumentsDocumentIdVersionsCurrentHandler = defineHandler({
  param: v.object({
    documentId: v.pipe(v.string(), v.metadata({ examples: ['P15646IFHA476'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  response: v.partial(
    v.object({
      Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
      Class: v.array(v.pipe(v.string(), v.metadata({ examples: [['Contract', 'Invoice']] }))),
      Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
      Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
      Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
      Extension: v.pipe(v.string(), v.metadata({ examples: ['png'] })),
      Id: v.pipe(v.string(), v.metadata({ examples: ['P45IHFA'] })),
      Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
    }),
  ),
})

export const getSpacesSpaceIdDocumentsIdAccessHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P15646IFHA476'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  response: v.partial(
    v.object({
      Access: v.array(
        v.partial(
          v.object({
            DownloadedOn: v.pipe(v.string(), v.metadata({ examples: ['20210205'] })),
            FirstName: v.pipe(v.string(), v.metadata({ examples: ['Martin'] })),
            Name: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
            SeenOn: v.pipe(v.string(), v.metadata({ examples: ['20180201'] })),
          }),
        ),
      ),
      Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
      Class: v.array(v.pipe(v.string(), v.metadata({ examples: [['Contract', 'Invoice']] }))),
      Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
      Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
      Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
      Extension: v.pipe(v.string(), v.metadata({ examples: ['png'] })),
      Id: v.pipe(v.string(), v.metadata({ examples: ['P45IHFA'] })),
      Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
    }),
  ),
})

export const getSpacesSpaceIdDocumentsIdAccountingHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P15646IFHA476'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  response: v.partial(
    v.object({
      Accounting: v.partial(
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
          YearMonth: v.pipe(v.string(), v.metadata({ examples: [201802] })),
        }),
      ),
      Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
      Class: v.array(v.pipe(v.string(), v.metadata({ examples: [['Contract', 'Invoice']] }))),
      Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
      Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
      Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
      Extension: v.pipe(v.string(), v.metadata({ examples: ['png'] })),
      Id: v.pipe(v.string(), v.metadata({ examples: ['P45IHFA'] })),
      Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
    }),
  ),
})

export const getSpacesSpaceIdDocumentsIdDownloadHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P15646IFHA476'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  response: v.partial(
    v.object({
      Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
      Class: v.pipe(v.array(v.string()), v.metadata({ examples: [['Contract', 'Invoice']] })),
      Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
      Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
      Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
      Extension: v.pipe(v.string(), v.metadata({ examples: ['png'] })),
      File: v.partial(
        v.object({ Content64Encoded: v.pipe(v.string(), v.metadata({ examples: ['JFOJAOJF='] })) }),
      ),
      Id: v.pipe(v.string(), v.metadata({ examples: ['P45IHFA'] })),
      Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
    }),
  ),
})

export const getSpacesSpaceIdEmployeesHandler = defineHandler({
  param: v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
  query: v.partial(
    v.object({
      SSNumber: v.string(),
      EmployeeNumber: v.string(),
      WithContractingPartner: v.string(),
    }),
  ),
  response: v.array(EmployeeSchema),
})

export const getSpacesSpaceIdEmployeesAllHandler = defineHandler({
  param: v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
  query: v.partial(
    v.object({
      SSNumber: v.string(),
      EmployeeNumber: v.string(),
      WithContractingPartner: v.string(),
    }),
  ),
  response: v.array(EmployeeSchema),
})

export const getSpacesSpaceIdEmployersHandler = defineHandler({
  param: v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
  query: v.partial(v.object({ EmployeeNumber: v.string(), WithContractingPartner: v.string() })),
  response: v.array(EmployeeSchema),
})

export const getSpacesSpaceIdEmployersAllHandler = defineHandler({
  param: v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
  query: v.partial(v.object({ EmployeeNumber: v.string(), WithContractingPartner: v.string() })),
  response: v.array(EmployeeSchema),
})

export const getSpacesSpaceIdExtendHandler = defineHandler({
  param: v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
  response: v.partial(
    v.object({
      Extend: v.pipe(v.object({}), v.metadata({ examples: [{ test: 'test' }] })),
      Id: v.pipe(v.string(), v.metadata({ examples: ['P12345'] })),
      ModificationDate: v.pipe(v.string(), v.metadata({ examples: ['20190325125042'] })),
      Name: v.pipe(v.string(), v.metadata({ examples: ['Mon Entreprise'] })),
      Type: v.pipe(
        v.picklist(['private', 'enterprise', 'company', 'association']),
        v.metadata({ examples: ['company'] }),
      ),
    }),
  ),
})

export const postSpacesSpaceIdExtendHandler = defineHandler({
  param: v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
  json: v.object({}),
  response: v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P1234'] })) })),
})

export const getSpacesSpaceIdFoldersHandler = defineHandler({
  param: v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
  query: v.partial(
    v.object({
      Name: v.pipe(v.string(), v.metadata({ examples: ['Secrétariat juridique'] })),
      Keywords: v.pipe(v.string(), v.metadata({ examples: ['juridique'] })),
      RootFolders: v.pipe(v.literal('all'), v.metadata({ examples: ['all'] })),
      Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
      Class: v.pipe(v.string(), v.metadata({ examples: ['social'] })),
    }),
  ),
  response: v.array(FolderSchema),
})

export const getSpacesSpaceIdFoldersAllHandler = defineHandler({
  param: v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
  query: v.partial(
    v.object({
      Name: v.pipe(v.string(), v.metadata({ examples: ['Secrétariat juridique'] })),
      Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
      Keywords: v.pipe(v.string(), v.metadata({ examples: ['juridique'] })),
      Class: v.pipe(v.string(), v.metadata({ examples: ['social'] })),
    }),
  ),
  response: v.array(FolderSchema),
})

export const deleteSpacesSpaceIdFoldersFolderIdBankStatementsDocumentIdHandler = defineHandler({
  param: v.object({
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
    folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
    documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
  }),
})

export const patchSpacesSpaceIdFoldersFolderIdBankStatementsDocumentIdHandler = defineHandler({
  param: v.object({
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
    folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
    documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
  }),
  json: v.partial(
    v.object({
      Balance: v.pipe(v.number(), v.metadata({ examples: [1352.63] })),
      Number: v.pipe(v.number(), v.metadata({ examples: ['10015848'] })),
      StatementDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
    }),
  ),
})

export const deleteSpacesSpaceIdFoldersFolderIdContractualDocumentsDocumentIdHandler =
  defineHandler({
    param: v.object({
      spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
    }),
  })

export const patchSpacesSpaceIdFoldersFolderIdContractualDocumentsDocumentIdHandler = defineHandler(
  {
    param: v.object({
      spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
    }),
    json: v.partial(
      v.object({
        Amount: v.pipe(v.string(), v.metadata({ examples: ['1001.36'] })),
        Designation: v.pipe(v.string(), v.metadata({ examples: ['contrat client'] })),
        Reference: v.pipe(v.string(), v.metadata({ examples: ['151465AFHIA'] })),
        StartDate: v.pipe(v.string(), v.metadata({ examples: ['20181128'] })),
        Type: v.pipe(
          v.picklist([
            'contract',
            'engagement-letter',
            'amendment',
            'purchase-order',
            'delivery-order',
            'quotation',
            'other',
          ]),
          v.metadata({ examples: ['quotation'] }),
        ),
      }),
    ),
  },
)

export const deleteSpacesSpaceIdFoldersFolderIdCorporateTaxDeclarationsDocumentIdHandler =
  defineHandler({
    param: v.object({
      spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
    }),
  })

export const patchSpacesSpaceIdFoldersFolderIdCorporateTaxDeclarationsDocumentIdHandler =
  defineHandler({
    param: v.object({
      spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
    }),
    json: v.partial(
      v.object({
        Amount: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.metadata({ examples: [132.63] }),
        ),
        DeclarationDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
        Order: v.pipe(
          v.picklist([
            '1st advance',
            '2nd advance',
            '3rd advance',
            '4th advance',
            'regularization',
          ]),
          v.metadata({ examples: ['1st advance'] }),
        ),
        Rate: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.metadata({ examples: [10.63] }),
        ),
        TaxBase: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.metadata({ examples: [123.36] }),
        ),
      }),
    ),
  })

export const deleteSpacesSpaceIdFoldersFolderIdExpenseProofsDocumentIdHandler = defineHandler({
  param: v.object({
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
    folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
    documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
  }),
})

export const patchSpacesSpaceIdFoldersFolderIdExpenseProofsDocumentIdHandler = defineHandler({
  param: v.object({
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
    folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
    documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
  }),
  json: v.partial(
    v.object({
      Account: v.pipe(
        v.picklist(['CAB', 'IKM', 'PRK', 'TXI', 'VOY', 'PTT', 'FHR', 'DIV', 'RES']),
        v.metadata({ examples: ['CAB'] }),
      ),
      ArchivalDate: v.pipe(v.string(), v.metadata({ examples: [20211231] })),
      BeforeVAT: v.pipe(v.number(), v.metadata({ examples: [1000] })),
      ExpenseDate: v.pipe(v.string(), v.metadata({ examples: ['20200202'] })),
      ExpenseReportId: v.pipe(v.string(), v.metadata({ examples: ['PFOIAHF874984'] })),
      Provider: v.pipe(v.string(), v.metadata({ examples: ['G7'] })),
      Reason: v.pipe(v.string(), v.metadata({ examples: ['taxi'] })),
      Status: v.pipe(v.picklist(['R', 'V', 'W']), v.metadata({ examples: ['R'] })),
      VAT: v.pipe(v.number(), v.metadata({ examples: [19.5] })),
    }),
  ),
})

export const deleteSpacesSpaceIdFoldersFolderIdExpenseReportsDocumentIdHandler = defineHandler({
  param: v.object({
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
    folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
    documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
  }),
})

export const patchSpacesSpaceIdFoldersFolderIdExpenseReportsDocumentIdHandler = defineHandler({
  param: v.object({
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
    folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
    documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
  }),
  json: v.partial(
    v.object({
      BeforeVAT: v.pipe(v.number(), v.metadata({ examples: [1000] })),
      ExpenseDate: v.pipe(v.string(), v.metadata({ examples: ['20200202'] })),
      InclVAT: v.pipe(v.number(), v.metadata({ examples: [1200] })),
      ProcessingDate: v.pipe(v.string(), v.metadata({ examples: ['20200203'] })),
      VAT: v.pipe(v.number(), v.metadata({ examples: [19.5] })),
    }),
  ),
})

export const deleteSpacesSpaceIdFoldersFolderIdInvoicesDocumentIdHandler = defineHandler({
  param: v.object({
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
    folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
    documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
  }),
})

export const patchSpacesSpaceIdFoldersFolderIdInvoicesDocumentIdHandler = defineHandler({
  param: v.object({
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
    folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
    documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
  }),
  json: v.partial(
    v.object({
      BeforeVAT: v.pipe(v.number(), v.metadata({ examples: [1000] })),
      DueDate: v.pipe(v.string(), v.metadata({ examples: [20190130] })),
      InclVAT: v.pipe(v.number(), v.metadata({ examples: [1200] })),
      InvoiceDate: v.pipe(v.string(), v.metadata({ examples: ['20200202'] })),
      Number: v.pipe(v.string(), v.metadata({ examples: ['036459879874'] })),
      PaymentDate: v.pipe(v.string(), v.metadata({ examples: [20190131] })),
      Type: v.pipe(
        v.picklist([
          'commercial-invoice',
          'credit-note',
          'amending-invoice',
          'self-billing',
          'credit-self-billing',
          'down-payment-invoice',
          'informations-invoice',
        ]),
        v.metadata({ examples: ['commercial-invoice'] }),
      ),
      VAT: v.pipe(v.number(), v.metadata({ examples: [19.5] })),
    }),
  ),
})

export const getSpacesSpaceIdFoldersFolderIdNominativeSocialDeclarationsDocumentIdHandler =
  defineHandler({
    param: v.object({
      spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
    }),
    response: v.intersect([
      PayrollSchema,
      v.partial(
        v.object({ PayrollId: v.pipe(v.string(), v.metadata({ examples: ['PJOFAP2089'] })) }),
      ),
    ]),
  })

export const deleteSpacesSpaceIdFoldersFolderIdOtherTaxesDocumentIdHandler = defineHandler({
  param: v.object({
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
    folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
    documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
  }),
})

export const patchSpacesSpaceIdFoldersFolderIdOtherTaxesDocumentIdHandler = defineHandler({
  param: v.object({
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
    folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
    documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
  }),
  json: v.partial(
    v.object({
      Amount: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [132.63] }),
      ),
      DeclarationDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
      Reference: v.pipe(v.string(), v.metadata({ examples: ['décla CFE'] })),
    }),
  ),
})

export const deleteSpacesSpaceIdFoldersFolderIdPayrollsDocumentIdHandler = defineHandler({
  param: v.object({
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
    folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
    documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
  }),
})

export const patchSpacesSpaceIdFoldersFolderIdPayrollsDocumentIdHandler = defineHandler({
  param: v.object({
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
    folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
    documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
  }),
  json: v.partial(
    v.object({
      Begin: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
      EmployeeContributions: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [1352.63] }),
      ),
      EmployerContributions: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [132.63] }),
      ),
      End: v.pipe(v.string(), v.metadata({ examples: ['20160831'] })),
      NetAmount: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [1005.63] }),
      ),
      TotalGrossAmount: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [1548.63] }),
      ),
    }),
  ),
})

export const postSpacesSpaceIdFoldersFolderIdPayrollsDocumentIdRefreshHandler = defineHandler({
  param: v.object({
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
    folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
    documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
  }),
  response: v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })),
})

export const deleteSpacesSpaceIdFoldersFolderIdPayslipsDocumentIdHandler = defineHandler({
  param: v.object({
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
    folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
    documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
  }),
})

export const patchSpacesSpaceIdFoldersFolderIdPayslipsDocumentIdHandler = defineHandler({
  param: v.object({
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
    folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
    documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
  }),
  json: v.partial(
    v.object({
      Begin: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
      EmployeeContributions: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [2000.5] }),
      ),
      EmployerContributions: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [400.5] }),
      ),
      End: v.pipe(v.string(), v.metadata({ examples: ['20160831'] })),
      FixedGrossAmount: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [1352.63] }),
      ),
      NetAmount: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [1005.63] }),
      ),
      TotalGrossAmount: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [1548.63] }),
      ),
      Vacation: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [20.5] }),
      ),
      VariableGrossAmount: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [132.63] }),
      ),
    }),
  ),
})

export const deleteSpacesSpaceIdFoldersFolderIdSocialContractsDocumentIdHandler = defineHandler({
  param: v.object({
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
    folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
    documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
  }),
})

export const patchSpacesSpaceIdFoldersFolderIdSocialContractsDocumentIdHandler = defineHandler({
  param: v.object({
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
    folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
    documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
  }),
  json: v.partial(
    v.object({
      ContractDate: v.pipe(v.string(), v.metadata({ examples: ['20190202'] })),
      ContractDuration: v.pipe(v.string(), v.metadata({ examples: ['6 mois'] })),
      ContractualChange: v.pipe(v.string(), v.metadata({ examples: ['augmentation'] })),
      Position: v.pipe(v.string(), v.metadata({ examples: ['cadre'] })),
      WageDevelopments: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [1548.63] }),
      ),
    }),
  ),
})

export const deleteSpacesSpaceIdFoldersFolderIdSocialDeclarationsDocumentIdHandler = defineHandler({
  param: v.object({
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
    folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
    documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
  }),
})

export const patchSpacesSpaceIdFoldersFolderIdSocialDeclarationsDocumentIdHandler = defineHandler({
  param: v.object({
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
    folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
    documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
  }),
  json: v.partial(
    v.object({
      Amount: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [132.63] }),
      ),
      DeclarationDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
    }),
  ),
})

export const deleteSpacesSpaceIdFoldersFolderIdVatDeclarationsDocumentIdHandler = defineHandler({
  param: v.object({
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
    folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
    documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
  }),
})

export const patchSpacesSpaceIdFoldersFolderIdVatDeclarationsDocumentIdHandler = defineHandler({
  param: v.object({
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
    folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
    documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
  }),
  json: v.partial(
    v.object({
      Begin: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
      CollectedVAT: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [1548.63] }),
      ),
      CreditVAT: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [400.5] }),
      ),
      DeductibleVAT: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [20.5] }),
      ),
      End: v.pipe(v.string(), v.metadata({ examples: ['20160831'] })),
      ExemptTurnover: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [132.63] }),
      ),
      Number: v.pipe(v.string(), v.metadata({ examples: ['153126'] })),
      PayableVAT: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [2000.5] }),
      ),
      TaxableTurnover: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [1352.63] }),
      ),
    }),
  ),
})

export const getSpacesSpaceIdFoldersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  response: v.intersect([
    FolderSchema,
    v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T45IHFA'] })) })),
    v.partial(
      v.object({
        ModificationDate: v.pipe(v.string(), v.metadata({ examples: ['20190325125042'] })),
      }),
    ),
  ]),
})

export const patchSpacesSpaceIdFoldersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  json: v.partial(
    v.object({
      About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
      Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
      Keywords: v.pipe(v.array(v.string()), v.metadata({ examples: [['paris', 'comptabilité']] })),
      Level: v.pipe(
        v.picklist(['confidential', 'regular', 'public']),
        v.metadata({ examples: ['confidential'] }),
      ),
    }),
  ),
})

export const deleteSpacesSpaceIdFoldersIdAccountingYearHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
})

export const patchSpacesSpaceIdFoldersIdAccountingYearHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  json: v.partial(
    v.object({
      About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
      Comment: v.pipe(v.string(), v.metadata({ examples: ['ogm of the company'] })),
      End: v.pipe(v.string(), v.metadata({ examples: ['20181231'] })),
      Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
      Keywords: v.pipe(v.array(v.string()), v.metadata({ examples: [['paris', 'comptabilité']] })),
      Level: v.pipe(
        v.picklist(['confidential', 'regular', 'public']),
        v.metadata({ examples: ['confidential'] }),
      ),
      NetIncome: v.pipe(v.number(), v.metadata({ examples: [52634.36] })),
      NetPosition: v.pipe(v.number(), v.metadata({ examples: [14580.36] })),
      Start: v.pipe(v.string(), v.metadata({ examples: ['20180101'] })),
      Tax: v.pipe(v.number(), v.metadata({ examples: [45698.36] })),
      TaxableIncome: v.pipe(v.number(), v.metadata({ examples: [869523.36] })),
      Turnover: v.pipe(v.number(), v.metadata({ examples: [1025.36] })),
    }),
  ),
})

export const getSpacesSpaceIdFoldersIdAccountingsHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  query: v.partial(
    v.object({
      Date: v.pipe(v.string(), v.metadata({ examples: ['20160321,null'] })),
      FolderDate: v.pipe(v.string(), v.metadata({ examples: ['20180306,null'] })),
      Title: v.pipe(v.string(), v.metadata({ examples: ['Accounting'] })),
      Workbook: v.pipe(v.string(), v.metadata({ examples: ['Accounting'] })),
      Class: v.pipe(v.string(), v.metadata({ examples: ['Invoice'] })),
      AccountedOn: v.pipe(v.string(), v.metadata({ examples: ['20180201,null'] })),
      WithFolders: v.pipe(v.string(), v.metadata({ examples: ['yes'] })),
      Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
    }),
  ),
  response: v.array(AccountingSchema),
})

export const getSpacesSpaceIdFoldersIdAccountingsJournalHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  query: v.partial(
    v.object({
      DeliveryDate: v.pipe(v.string(), v.metadata({ examples: ['20191123082536,null'] })),
      AccountingDate: v.pipe(v.string(), v.metadata({ examples: ['20170215,null'] })),
      Number: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: ['12,17'] }),
      ),
      Workbook: v.pipe(v.string(), v.metadata({ examples: ['cashwoucher'] })),
      YearMonth: v.pipe(v.string(), v.metadata({ examples: ['201802'] })),
      Class: v.pipe(v.string(), v.metadata({ examples: ['invoice'] })),
      Code: v.pipe(v.string(), v.metadata({ examples: ['delivered'] })),
      TargetFolderName: v.pipe(v.string(), v.metadata({ examples: ['Exercice*'] })),
    }),
  ),
  response: v.array(
    v.partial(
      v.object({
        AccountingDate: v.pipe(v.string(), v.metadata({ examples: ['20181123'] })),
        AccountingDocumentId: v.pipe(v.string(), v.metadata({ examples: ['P0I4UIBH91'] })),
        Class: v.pipe(v.string(), v.metadata({ examples: ['invoice'] })),
        Code: v.pipe(v.string(), v.metadata({ examples: ['delivered'] })),
        DeliveryDate: v.pipe(v.string(), v.metadata({ examples: ['20181123082356'] })),
        Id: v.pipe(v.string(), v.metadata({ examples: ['PJDAKAZ9299'] })),
        Number: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [12] })),
        TargetFolder: v.partial(
          v.object({
            Id: v.pipe(v.string(), v.metadata({ examples: ['P90742HB'] })),
            Name: v.pipe(v.string(), v.metadata({ examples: ['Exercice clos le'] })),
          }),
        ),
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
        YearMonth: v.pipe(v.string(), v.metadata({ examples: ['201811'] })),
      }),
    ),
  ),
})

export const getSpacesSpaceIdFoldersIdBankHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  response: BankSchema,
})

export const deleteSpacesSpaceIdFoldersIdBankHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
})

export const patchSpacesSpaceIdFoldersIdBankHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  json: v.partial(
    v.object({
      About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
      Comment: v.pipe(v.string(), v.metadata({ examples: ['pieces company'] })),
      ContractReference: v.pipe(v.string(), v.metadata({ examples: ['13587449420F'] })),
      Designation: v.pipe(v.string(), v.metadata({ examples: ['client pièces détachées'] })),
      End: v.pipe(v.string(), v.metadata({ examples: ['20190101'] })),
      Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
      Keywords: v.pipe(v.array(v.string()), v.metadata({ examples: [['paris', 'comptabilité']] })),
      Level: v.pipe(
        v.picklist(['confidential', 'regular', 'public']),
        v.metadata({ examples: ['confidential'] }),
      ),
      Start: v.pipe(v.string(), v.metadata({ examples: ['20180630'] })),
    }),
  ),
})

export const getSpacesSpaceIdFoldersIdBankStatementsHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  query: v.partial(
    v.object({
      Date: v.pipe(v.string(), v.metadata({ examples: ['20160321, null'] })),
      Number: v.pipe(v.string(), v.metadata({ examples: ['201603'] })),
      Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
    }),
  ),
  response: v.array(BankStatementSchema),
})

export const postSpacesSpaceIdFoldersIdBankStatementsHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  form: v.partial(
    v.object({
      Accounting: v.partial(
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
      Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
      Balance: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1352.63] }),
      ),
      Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
      Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
      Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
      File: v.file(),
      Number: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: ['10015848'] }),
      ),
      StatementDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
      Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
    }),
  ),
  json: v.union([
    v.partial(
      v.object({
        Balance: v.pipe(v.number(), v.metadata({ examples: [1352.63] })),
        DocumentId: v.pipe(v.string(), v.metadata({ examples: ['PBUFBAUBF1531'] })),
        Number: v.pipe(v.number(), v.metadata({ examples: ['10015848'] })),
        StatementDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
      }),
    ),
    v.partial(
      v.object({
        Accounting: v.partial(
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
        Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
        Balance: v.pipe(v.number(), v.metadata({ examples: [1352.63] })),
        Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
        Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
        Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
        File: v.partial(
          v.object({
            Content64Encoded: v.pipe(v.string(), v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] })),
            Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
          }),
        ),
        Number: v.pipe(v.number(), v.metadata({ examples: ['10015848'] })),
        StatementDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
        Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
      }),
    ),
  ]),
  response: v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })),
})

export const patchSpacesSpaceIdFoldersIdCollectiveDecisionHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  json: v.partial(
    v.object({
      About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
      Comment: v.pipe(v.string(), v.metadata({ examples: ['ogm of the company'] })),
      Date: v.pipe(v.string(), v.metadata({ examples: ['20180202'] })),
      DividendDistributions: v.pipe(v.number(), v.metadata({ examples: [1025.36] })),
      DividendDistributionsDate: v.pipe(v.string(), v.metadata({ examples: ['20180203'] })),
      Event: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          "for space type 'company' enums allowed are  'EGM','CGM','OGM','ConstituentAssembly','SolePartner','OtherEvent','Office','ExecutiveCommittee','Consulting','Board','PartnersMeeting' and for space type 'association' enums allowed are 'EGM','CGM','OGM','Other','Office','ExecutiveCommittee'",
        ),
        v.metadata({ examples: ['EGM'] }),
      ),
      Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
      Keywords: v.pipe(v.array(v.string()), v.metadata({ examples: [['paris', 'comptabilité']] })),
      Level: v.pipe(
        v.picklist(['confidential', 'regular', 'public']),
        v.metadata({ examples: ['confidential'] }),
      ),
    }),
  ),
})

export const getSpacesSpaceIdFoldersIdCommonFoldersHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P15646IFHA476'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  query: v.partial(
    v.object({
      Name: v.pipe(v.string(), v.metadata({ examples: ['Folder one'] })),
      Keywords: v.pipe(v.string(), v.metadata({ examples: ['juridique'] })),
    }),
  ),
  response: v.array(FolderSchema),
})

export const postSpacesSpaceIdFoldersIdCommonFoldersHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  json: v.partial(
    v.object({
      About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
      ArchivalDate: v.pipe(v.string(), v.metadata({ examples: ['20160203'] })),
      Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
      Keywords: v.pipe(v.array(v.string()), v.metadata({ examples: [['paris', 'comptabilité']] })),
      Level: v.pipe(
        v.picklist(['confidential', 'regular', 'public']),
        v.metadata({ examples: ['confidential'] }),
      ),
      Name: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
      Rights: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    }),
  ),
  response: v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })),
})

export const getSpacesSpaceIdFoldersIdCommonFoldersAllHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P15646IFHA476'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  query: v.partial(
    v.object({
      Name: v.pipe(v.string(), v.metadata({ examples: ['Folder one'] })),
      Keywords: v.pipe(v.string(), v.metadata({ examples: ['juridique'] })),
    }),
  ),
  response: v.array(FolderSchema),
})

export const getSpacesSpaceIdFoldersIdContractingPartnerHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  response: v.array(
    v.partial(
      v.object({
        Class: v.pipe(
          v.picklist(['CompanyEntity', 'Person']),
          v.metadata({ examples: ['Person'] }),
        ),
        Id: v.pipe(v.string(), v.metadata({ examples: ['P12345'] })),
        Role: v.pipe(v.string(), v.metadata({ examples: ['employee'] })),
      }),
    ),
  ),
})

export const getSpacesSpaceIdFoldersIdContractingPartnerSpaceHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  response: v.array(
    v.partial(
      v.object({
        Class: v.pipe(
          v.picklist(['CompanyEntity', 'Person']),
          v.metadata({ examples: ['Person'] }),
        ),
        Id: v.pipe(v.string(), v.metadata({ examples: ['P12345'] })),
        Role: v.pipe(v.string(), v.metadata({ examples: ['employee'] })),
      }),
    ),
  ),
})

export const getSpacesSpaceIdFoldersIdContractualDocumentsHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  query: v.partial(
    v.object({
      Date: v.pipe(v.string(), v.metadata({ examples: ['20160321,null'] })),
      FolderDate: v.pipe(v.string(), v.metadata({ examples: ['20180306,null'] })),
      Type: v.pipe(
        v.picklist([
          'contract',
          'engagement-letter',
          'amendment',
          'purchase-order',
          'delivery-order',
          'quotation',
          'other',
        ]),
        v.metadata({ examples: ['amendment'] }),
      ),
      Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
    }),
  ),
  response: v.array(ContractualDocumentSchema),
})

export const postSpacesSpaceIdFoldersIdContractualDocumentsHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  form: v.partial(
    v.object({
      Accounting: v.partial(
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
      Amount: v.pipe(v.string(), v.metadata({ examples: ['1001.36'] })),
      Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
      Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
      Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
      Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
      Designation: v.pipe(v.string(), v.metadata({ examples: ['contrat client'] })),
      File: v.file(),
      Reference: v.pipe(v.string(), v.metadata({ examples: ['151465AFHIA'] })),
      StartDate: v.pipe(v.string(), v.metadata({ examples: ['20181128'] })),
      Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
      Type: v.pipe(
        v.picklist([
          'contract',
          'engagement-letter',
          'amendment',
          'purchase-order',
          'delivery-order',
          'quotation',
          'other',
        ]),
        v.metadata({ examples: ['quotation'] }),
      ),
    }),
  ),
  json: v.union([
    v.partial(
      v.object({
        Amount: v.pipe(v.string(), v.metadata({ examples: ['1001.36'] })),
        Designation: v.pipe(v.string(), v.metadata({ examples: ['contrat client'] })),
        DocumentId: v.pipe(v.string(), v.metadata({ examples: ['PBUFBAUBF1531'] })),
        Reference: v.pipe(v.string(), v.metadata({ examples: ['151465AFHIA'] })),
        StartDate: v.pipe(v.string(), v.metadata({ examples: ['20181128'] })),
        Type: v.pipe(
          v.picklist([
            'contract',
            'engagement-letter',
            'amendment',
            'purchase-order',
            'delivery-order',
            'quotation',
            'other',
          ]),
          v.metadata({ examples: ['quotation'] }),
        ),
      }),
    ),
    v.partial(
      v.object({
        Accounting: v.partial(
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
        Amount: v.pipe(v.string(), v.metadata({ examples: ['1001.36'] })),
        Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
        Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
        Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
        Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
        Designation: v.pipe(v.string(), v.metadata({ examples: ['contrat client'] })),
        File: v.partial(
          v.object({
            Content64Encoded: v.pipe(v.string(), v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] })),
            Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
          }),
        ),
        Reference: v.pipe(v.string(), v.metadata({ examples: ['151465AFHIA'] })),
        StartDate: v.pipe(v.string(), v.metadata({ examples: ['20181128'] })),
        Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
        Type: v.pipe(
          v.picklist([
            'contract',
            'engagement-letter',
            'amendment',
            'purchase-order',
            'delivery-order',
            'quotation',
            'other',
          ]),
          v.metadata({ examples: ['quotation'] }),
        ),
      }),
    ),
  ]),
  response: v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })),
})

export const getSpacesSpaceIdFoldersIdContractualRelationshipHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  response: ContractualRelationshipSchema,
})

export const getSpacesSpaceIdFoldersIdCoporateTaxDeclarationsHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  query: v.partial(
    v.object({
      Date: v.pipe(v.string(), v.metadata({ examples: ['20160321, null'] })),
      Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
    }),
  ),
  response: v.array(CorporateTaxDeclarationSchema),
})

export const postSpacesSpaceIdFoldersIdCoporateTaxDeclarationsHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  form: v.partial(
    v.object({
      Accounting: v.partial(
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
      Amount: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        v.metadata({ examples: [132.63] }),
      ),
      Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
      Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
      Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
      Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
      DeclarationDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
      File: v.file(),
      Order: v.pipe(
        v.picklist(['1st advance', '2nd advance', '3rd advance', '4th advance', 'regularization']),
        v.metadata({ examples: ['1st advance'] }),
      ),
      Rate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        v.metadata({ examples: [10.63] }),
      ),
      TaxBase: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        v.metadata({ examples: [123.36] }),
      ),
      Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
    }),
  ),
  json: v.union([
    v.partial(
      v.object({
        Amount: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.metadata({ examples: [132.63] }),
        ),
        DeclarationDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
        DocumentId: v.pipe(v.string(), v.metadata({ examples: ['PBUFBAUBF1531'] })),
        Order: v.pipe(
          v.picklist([
            '1st advance',
            '2nd advance',
            '3rd advance',
            '4th advance',
            'regularization',
          ]),
          v.metadata({ examples: ['1st advance'] }),
        ),
        Rate: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.metadata({ examples: [10.63] }),
        ),
        TaxBase: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.metadata({ examples: [123.36] }),
        ),
      }),
    ),
    v.partial(
      v.object({
        Accounting: v.partial(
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
        Amount: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.metadata({ examples: [132.63] }),
        ),
        Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
        Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
        Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
        Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
        DeclarationDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
        File: v.partial(
          v.object({
            Content64Encoded: v.pipe(v.string(), v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] })),
            Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
          }),
        ),
        Order: v.pipe(
          v.picklist([
            '1st advance',
            '2nd advance',
            '3rd advance',
            '4th advance',
            'regularization',
          ]),
          v.metadata({ examples: ['1st advance'] }),
        ),
        Rate: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.metadata({ examples: [10.63] }),
        ),
        TaxBase: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.metadata({ examples: [123.36] }),
        ),
        Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
      }),
    ),
  ]),
  response: v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })),
})

export const getSpacesSpaceIdFoldersIdCustomerHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  response: v.intersect([
    CustomerSchema,
    v.partial(
      v.object({
        Actors: v.array(
          v.partial(
            v.object({
              Active: v.pipe(v.string(), v.metadata({ examples: ['no'] })),
              IsAdmin: v.pipe(v.string(), v.metadata({ examples: ['yes'] })),
              MemberId: v.pipe(v.string(), v.metadata({ examples: ['P12345'] })),
              Name: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
              Role: v.pipe(v.string(), v.metadata({ examples: ['collaborator'] })),
            }),
          ),
        ),
        ClientSpaceId: v.pipe(v.string(), v.metadata({ examples: ['PDHIADHIA'] })),
        PortfolioId: v.pipe(v.string(), v.metadata({ examples: ['PJFAIOJFR'] })),
        SecondaryPortfolioIds: v.array(v.pipe(v.string(), v.metadata({ examples: ['PJFAIOJFR'] }))),
      }),
    ),
  ]),
})

export const deleteSpacesSpaceIdFoldersIdCustomerHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
})

export const patchSpacesSpaceIdFoldersIdCustomerHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  json: v.partial(
    v.object({
      About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
      Comment: v.pipe(v.string(), v.metadata({ examples: ['pieces company'] })),
      CustomerNumber: v.pipe(v.string(), v.metadata({ examples: ['13587449420F'] })),
      Designation: v.pipe(v.string(), v.metadata({ examples: ['client pièces détachées'] })),
      End: v.pipe(v.string(), v.metadata({ examples: ['20190101'] })),
      Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
      KeepOld: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      Keywords: v.pipe(v.array(v.string()), v.metadata({ examples: [['paris', 'comptabilité']] })),
      Level: v.pipe(
        v.picklist(['confidential', 'regular', 'public']),
        v.metadata({ examples: ['confidential'] }),
      ),
      PortfolioId: v.pipe(v.string(), v.metadata({ examples: ['T1OJFOAZ7449420F'] })),
      SecondaryPortfolioId: v.pipe(v.string(), v.metadata({ examples: ['T1OJFOAZ7449420F'] })),
      Start: v.pipe(v.string(), v.metadata({ examples: ['20180630'] })),
    }),
  ),
})

export const getSpacesSpaceIdFoldersIdDeliveriesJournalHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  query: v.partial(
    v.object({
      DeliveryDate: v.pipe(v.string(), v.metadata({ examples: ['20191123082536,null'] })),
      AccountingDate: v.pipe(v.string(), v.metadata({ examples: ['20170215,null'] })),
      Number: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: ['12,17'] }),
      ),
      Class: v.pipe(v.string(), v.metadata({ examples: ['invoice'] })),
      TargetFolderName: v.pipe(v.string(), v.metadata({ examples: ['Exercice*'] })),
    }),
  ),
  response: v.array(
    v.partial(
      v.object({
        Author: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
        Class: v.pipe(v.string(), v.metadata({ examples: ['invoice'] })),
        DeleteDate: v.pipe(v.string(), v.metadata({ examples: ['20220223'] })),
        DeliveryDate: v.pipe(v.string(), v.metadata({ examples: ['20181123082356'] })),
        Id: v.pipe(v.string(), v.metadata({ examples: ['PJDAKAZ9299'] })),
        Number: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [12] })),
        TargetFolder: v.partial(
          v.object({
            Id: v.pipe(v.string(), v.metadata({ examples: ['P90742HB'] })),
            Name: v.pipe(v.string(), v.metadata({ examples: ['Exercice clos le'] })),
          }),
        ),
      }),
    ),
  ),
})

export const getSpacesSpaceIdFoldersIdDocumentsHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  query: v.partial(
    v.object({
      Date: v.pipe(v.string(), v.metadata({ examples: ['20160321,null'] })),
      Title: v.pipe(v.string(), v.metadata({ examples: ['Facture EDF'] })),
      FolderDate: v.pipe(v.string(), v.metadata({ examples: ['20180306,null'] })),
      Class: v.pipe(v.string(), v.metadata({ examples: ['Contract'] })),
      Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
    }),
  ),
  response: v.array(DocumentSchema),
})

export const postSpacesSpaceIdFoldersIdDocumentsHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  form: v.partial(
    v.object({
      Accounting: v.partial(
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
      Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
      Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
      Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
      Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
      File: v.file(),
      Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
    }),
  ),
  json: v.union([
    v.partial(
      v.object({ DocumentId: v.pipe(v.string(), v.metadata({ examples: ['PBUFBAUBF1531'] })) }),
    ),
    v.partial(
      v.object({
        Accounting: v.partial(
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
        Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
        Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
        Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
        Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
        File: v.partial(
          v.object({
            Content64Encoded: v.pipe(v.string(), v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] })),
            Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
          }),
        ),
        Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
      }),
    ),
  ]),
  response: v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P1234'] })) })),
})

export const patchSpacesSpaceIdFoldersIdDocumentsDocumentIdDetachHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
    documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
  }),
})

export const getSpacesSpaceIdFoldersIdEmployeeHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  response: EmployeeSchema,
})

export const deleteSpacesSpaceIdFoldersIdEmployeeHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
})

export const patchSpacesSpaceIdFoldersIdEmployeeHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  json: v.partial(
    v.object({
      About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
      Comment: v.pipe(v.string(), v.metadata({ examples: ['pieces company'] })),
      ContractType: v.pipe(v.string(), v.metadata({ examples: ['01'] })),
      EmployeeNumber: v.pipe(v.string(), v.metadata({ examples: ['13587FAZCD420F'] })),
      End: v.pipe(v.string(), v.metadata({ examples: ['20190101'] })),
      Function: v.pipe(v.string(), v.metadata({ examples: ['commercial'] })),
      Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
      Keywords: v.pipe(v.array(v.string()), v.metadata({ examples: [['paris', 'comptabilité']] })),
      Level: v.pipe(
        v.picklist(['confidential', 'regular', 'public']),
        v.metadata({ examples: ['confidential'] }),
      ),
      PostalMail: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      SSNumber: v.pipe(v.string(), v.metadata({ examples: ['1542012365985215'] })),
      Start: v.pipe(v.string(), v.metadata({ examples: ['20180630'] })),
    }),
  ),
})

export const getSpacesSpaceIdFoldersIdExpenseProofsHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  query: v.partial(
    v.object({
      Date: v.pipe(v.string(), v.metadata({ examples: ['20160321,null'] })),
      FolderDate: v.pipe(v.string(), v.metadata({ examples: ['20180306,null'] })),
      Status: v.pipe(v.picklist(['R', 'W', 'V']), v.metadata({ examples: ['R'] })),
      NoExpenseReport: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: ['1'] }),
      ),
      Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
    }),
  ),
  response: v.array(ExpenseProofSchema),
})

export const postSpacesSpaceIdFoldersIdExpenseProofsHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  form: v.partial(
    v.object({
      Account: v.pipe(
        v.picklist(['CAB', 'IKM', 'PRK', 'TXI', 'VOY', 'PTT', 'FHR', 'DIV', 'RES']),
        v.metadata({ examples: ['CAB'] }),
      ),
      Accounting: v.partial(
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
      ArchivalDate: v.pipe(v.string(), v.metadata({ examples: [20211231] })),
      Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
      BeforeVAT: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1000] }),
      ),
      Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
      Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
      Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
      ExpenseDate: v.pipe(v.string(), v.metadata({ examples: ['20200202'] })),
      ExpenseReportId: v.pipe(v.string(), v.metadata({ examples: ['PFOIAHF874984'] })),
      File: v.file(),
      Provider: v.pipe(v.string(), v.metadata({ examples: ['G7'] })),
      Reason: v.pipe(v.string(), v.metadata({ examples: ['taxi'] })),
      Status: v.pipe(v.picklist(['R', 'V', 'W']), v.metadata({ examples: ['R'] })),
      Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
      VAT: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [19.5] }),
      ),
    }),
  ),
  json: v.union([
    v.partial(
      v.object({
        Account: v.pipe(
          v.picklist(['CAB', 'IKM', 'PRK', 'TXI', 'VOY', 'PTT', 'FHR', 'DIV', 'RES']),
          v.metadata({ examples: ['CAB'] }),
        ),
        ArchivalDate: v.pipe(v.string(), v.metadata({ examples: [20211231] })),
        BeforeVAT: v.pipe(v.number(), v.metadata({ examples: [1000] })),
        DocumentId: v.pipe(v.string(), v.metadata({ examples: ['PBUFBAUBF1531'] })),
        ExpenseDate: v.pipe(v.string(), v.metadata({ examples: ['20200202'] })),
        ExpenseReportId: v.pipe(v.string(), v.metadata({ examples: ['PFOIAHF874984'] })),
        Provider: v.pipe(v.string(), v.metadata({ examples: ['G7'] })),
        Reason: v.pipe(v.string(), v.metadata({ examples: ['taxi'] })),
        Status: v.pipe(v.picklist(['R', 'V', 'W']), v.metadata({ examples: ['R'] })),
        VAT: v.pipe(v.number(), v.metadata({ examples: [19.5] })),
      }),
    ),
    v.partial(
      v.object({
        Account: v.pipe(
          v.picklist(['CAB', 'IKM', 'PRK', 'TXI', 'VOY', 'PTT', 'FHR', 'DIV', 'RES']),
          v.metadata({ examples: ['CAB'] }),
        ),
        Accounting: v.partial(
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
        ArchivalDate: v.pipe(v.string(), v.metadata({ examples: [20211231] })),
        Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
        BeforeVAT: v.pipe(v.number(), v.metadata({ examples: [1000] })),
        Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
        Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
        Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
        ExpenseDate: v.pipe(v.string(), v.metadata({ examples: ['20200202'] })),
        ExpenseReportId: v.pipe(v.string(), v.metadata({ examples: ['PFOIAHF874984'] })),
        File: v.partial(
          v.object({
            Content64Encoded: v.pipe(v.string(), v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] })),
            Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
          }),
        ),
        Provider: v.pipe(v.string(), v.metadata({ examples: ['G7'] })),
        Reason: v.pipe(v.string(), v.metadata({ examples: ['taxi'] })),
        Status: v.pipe(v.picklist(['R', 'V', 'W']), v.metadata({ examples: ['R'] })),
        Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
        VAT: v.pipe(v.number(), v.metadata({ examples: [19.5] })),
      }),
    ),
  ]),
  response: v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })),
})

export const getSpacesSpaceIdFoldersIdExpenseReportsHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  query: v.partial(
    v.object({
      Date: v.pipe(v.string(), v.metadata({ examples: ['20160321,null'] })),
      FolderDate: v.pipe(v.string(), v.metadata({ examples: ['20180306,null'] })),
      WithExtend: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: ['true'] })),
      Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
      ProcessingDate: v.pipe(v.string(), v.metadata({ examples: ['20180526,null'] })),
      ExpenseDate: v.pipe(v.any(), v.metadata({ examples: ['20180526,null'] })),
      SortOrder: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
      SortName: v.pipe(
        v.picklist(['ExpenseDate', 'InclVAT', 'Title']),
        v.metadata({ examples: ['ExpenseDate'] }),
      ),
    }),
  ),
  response: v.array(ExpenseReportSchema),
})

export const postSpacesSpaceIdFoldersIdExpenseReportsHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  form: v.partial(
    v.object({
      Accounting: v.partial(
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
      Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
      BeforeVAT: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1000] }),
      ),
      Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
      Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
      Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
      ExpenseDate: v.pipe(v.string(), v.metadata({ examples: ['20200202'] })),
      File: v.file(),
      InclVAT: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1200] }),
      ),
      ProcessingDate: v.pipe(v.string(), v.metadata({ examples: ['20200203'] })),
      Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
      VAT: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [19.5] }),
      ),
    }),
  ),
  json: v.union([
    v.partial(
      v.object({
        BeforeVAT: v.pipe(v.number(), v.metadata({ examples: [1000] })),
        Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
        DocumentId: v.pipe(v.string(), v.metadata({ examples: ['PBUFBAUBF1531'] })),
        ExpenseDate: v.pipe(v.string(), v.metadata({ examples: ['20200202'] })),
        InclVAT: v.pipe(v.number(), v.metadata({ examples: [1200] })),
        ProcessingDate: v.pipe(v.string(), v.metadata({ examples: ['20200203'] })),
        VAT: v.pipe(v.number(), v.metadata({ examples: [19.5] })),
      }),
    ),
    v.partial(
      v.object({
        Accounting: v.partial(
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
        Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
        BeforeVAT: v.pipe(v.number(), v.metadata({ examples: [1000] })),
        Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
        Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
        Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
        ExpenseDate: v.pipe(v.string(), v.metadata({ examples: ['20200202'] })),
        File: v.partial(
          v.object({
            Content64Encoded: v.pipe(v.string(), v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] })),
            Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
          }),
        ),
        InclVAT: v.pipe(v.number(), v.metadata({ examples: [1200] })),
        ProcessingDate: v.pipe(v.string(), v.metadata({ examples: ['20200203'] })),
        Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
        VAT: v.pipe(v.number(), v.metadata({ examples: [19.5] })),
      }),
    ),
  ]),
  response: v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })),
})

export const getSpacesSpaceIdFoldersIdExpenseReportsExpenseReportIdExpenseProofsHandler =
  defineHandler({
    param: v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
      spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      expenseReportId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
    }),
    query: v.partial(
      v.object({
        Date: v.pipe(v.string(), v.metadata({ examples: ['20160321'] })),
        Status: v.pipe(v.picklist(['R', 'W', 'V']), v.metadata({ examples: ['R'] })),
        FolderDate: v.pipe(v.string(), v.metadata({ examples: [20180202000000] })),
      }),
    ),
    response: v.array(ExpenseProofSchema),
  })

export const getSpacesSpaceIdFoldersIdInsuranceHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  response: InsuranceSchema,
})

export const deleteSpacesSpaceIdFoldersIdInsuranceHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
})

export const patchSpacesSpaceIdFoldersIdInsuranceHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  json: v.partial(
    v.object({
      About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
      Comment: v.pipe(v.string(), v.metadata({ examples: ['pieces company'] })),
      CustomerNumber: v.pipe(v.string(), v.metadata({ examples: ['13587449420F'] })),
      Designation: v.pipe(v.string(), v.metadata({ examples: ['client pièces détachées'] })),
      End: v.pipe(v.string(), v.metadata({ examples: ['20190101'] })),
      Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
      Keywords: v.pipe(v.array(v.string()), v.metadata({ examples: [['paris', 'comptabilité']] })),
      Level: v.pipe(
        v.picklist(['confidential', 'regular', 'public']),
        v.metadata({ examples: ['confidential'] }),
      ),
      PolicyNumber: v.pipe(v.string(), v.metadata({ examples: ['1358'] })),
      Start: v.pipe(v.string(), v.metadata({ examples: ['20180630'] })),
    }),
  ),
})

export const getSpacesSpaceIdFoldersIdInvoicesHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  query: v.partial(
    v.object({
      Title: v.pipe(v.string(), v.metadata({ examples: ['factrure'] })),
      Date: v.pipe(v.string(), v.metadata({ examples: ['20160321,null'] })),
      Number: v.pipe(v.string(), v.metadata({ examples: [23585] })),
      InclVAT: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: ['100.50,123.69'] }),
      ),
      BeforeVAT: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: ['102.50,123.69'] }),
      ),
      DueDate: v.pipe(v.string(), v.metadata({ examples: ['20201231,20211231'] })),
      PaymentDate: v.pipe(v.string(), v.metadata({ examples: ['20201201,20211201'] })),
      InvoiceDate: v.pipe(v.string(), v.metadata({ examples: ['20201201'] })),
      FolderDate: v.pipe(v.string(), v.metadata({ examples: ['20180306,null'] })),
      AccountedOn: v.pipe(v.string(), v.metadata({ examples: ['20220101'] })),
      WithExtend: v.pipe(v.string(), v.metadata({ examples: ['202102,null'] })),
      Extend: v.pipe(
        v.string(),
        v.metadata({
          examples: [
            '[{"Name":"field1","Equals":"test"},{"Name":"field2","Start":"20180101"},{"Name":"field3","End":"20190101"}]',
          ],
        }),
      ),
      Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
      SortOrder: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
      SortName: v.pipe(
        v.picklist(['DueDate', 'PaymentDate', 'InvoiceDate', 'InclVAT', 'Contracting', 'Title']),
        v.metadata({ examples: ['PaymentDate'] }),
      ),
    }),
  ),
  response: v.array(InvoiceSchema),
})

export const postSpacesSpaceIdFoldersIdInvoicesHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  form: v.partial(
    v.object({
      Accounting: v.partial(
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
      Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
      BeforeVAT: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1000] }),
      ),
      Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
      Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
      Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
      DueDate: v.pipe(v.string(), v.metadata({ examples: [20190130] })),
      File: v.file(),
      InclVAT: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1200] }),
      ),
      InvoiceDate: v.pipe(v.string(), v.metadata({ examples: ['20200202'] })),
      Number: v.pipe(v.string(), v.metadata({ examples: ['036459879874'] })),
      PaymentDate: v.pipe(v.string(), v.metadata({ examples: [20190131] })),
      Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
      Type: v.pipe(
        v.picklist([
          'commercial-invoice',
          'credit-note',
          'amending-invoice',
          'self-billing',
          'credit-self-billing',
          'down-payment-invoice',
          'informations-invoice',
        ]),
        v.metadata({ examples: ['commercial-invoice'] }),
      ),
      VAT: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [19.5] }),
      ),
    }),
  ),
  json: v.union([
    v.partial(
      v.object({
        BeforeVAT: v.pipe(v.number(), v.metadata({ examples: [1000] })),
        Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
        DocumentId: v.pipe(v.string(), v.metadata({ examples: ['PBUFBAUBF1531'] })),
        DueDate: v.pipe(v.string(), v.metadata({ examples: [20190130] })),
        InclVAT: v.pipe(v.number(), v.metadata({ examples: [1200] })),
        InvoiceDate: v.pipe(v.string(), v.metadata({ examples: ['20200202'] })),
        Number: v.pipe(v.string(), v.metadata({ examples: ['036459879874'] })),
        PaymentDate: v.pipe(v.string(), v.metadata({ examples: [20190131] })),
        Type: v.pipe(
          v.picklist([
            'commercial-invoice',
            'credit-note',
            'amending-invoice',
            'self-billing',
            'credit-self-billing',
            'down-payment-invoice',
            'informations-invoice',
          ]),
          v.metadata({ examples: ['commercial-invoice'] }),
        ),
        VAT: v.pipe(v.number(), v.metadata({ examples: [19.5] })),
      }),
    ),
    v.partial(
      v.object({
        Accounting: v.partial(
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
        Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
        BeforeVAT: v.pipe(v.number(), v.metadata({ examples: [1000] })),
        Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
        Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
        Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
        DueDate: v.pipe(v.string(), v.metadata({ examples: [20190130] })),
        File: v.partial(
          v.object({
            Content64Encoded: v.pipe(v.string(), v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] })),
            Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
          }),
        ),
        InclVAT: v.pipe(v.number(), v.metadata({ examples: [1200] })),
        InvoiceDate: v.pipe(v.string(), v.metadata({ examples: ['20200202'] })),
        Number: v.pipe(v.string(), v.metadata({ examples: ['036459879874'] })),
        PaymentDate: v.pipe(v.string(), v.metadata({ examples: [20190131] })),
        Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
        Type: v.pipe(
          v.picklist([
            'commercial-invoice',
            'credit-note',
            'amending-invoice',
            'self-billing',
            'credit-self-billing',
            'down-payment-invoice',
            'informations-invoice',
          ]),
          v.metadata({ examples: ['commercial-invoice'] }),
        ),
        VAT: v.pipe(v.number(), v.metadata({ examples: [19.5] })),
      }),
    ),
  ]),
  response: v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })),
})

export const getSpacesSpaceIdFoldersIdLegalEntityHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  response: v.partial(
    v.object({
      Class: v.pipe(v.picklist(['CompanyEntity', 'Person']), v.metadata({ examples: ['Person'] })),
      Id: v.pipe(v.string(), v.metadata({ examples: ['P12345'] })),
    }),
  ),
})

export const getSpacesSpaceIdFoldersIdLoanHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  response: LoanSchema,
})

export const deleteSpacesSpaceIdFoldersIdLoanHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
})

export const patchSpacesSpaceIdFoldersIdLoanHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  json: v.partial(
    v.object({
      About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
      Amount: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [1000] }),
      ),
      Category: v.pipe(
        v.picklist([
          'debt spreading',
          'bank loan',
          'current account',
          'overdraft agreement',
          'leasing',
          'obligation',
        ]),
        v.metadata({ examples: ['debt spreading'] }),
      ),
      Comment: v.pipe(v.string(), v.metadata({ examples: ['pieces company'] })),
      Designation: v.pipe(v.string(), v.metadata({ examples: ['emprunt entreprise'] })),
      DueAmount: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [1000.6] }),
      ),
      End: v.pipe(v.string(), v.metadata({ examples: ['20190101'] })),
      Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
      Keywords: v.pipe(v.array(v.string()), v.metadata({ examples: [['paris', 'comptabilité']] })),
      Level: v.pipe(
        v.picklist(['confidential', 'regular', 'public']),
        v.metadata({ examples: ['confidential'] }),
      ),
      MonthsNumber: v.pipe(v.number(), v.metadata({ examples: [12] })),
      Rate: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [2.5] }),
      ),
      Start: v.pipe(v.string(), v.metadata({ examples: ['20180630'] })),
      TotalCost: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [10200] }),
      ),
    }),
  ),
})

export const getSpacesSpaceIdFoldersIdMessagesHandler = defineHandler({
  param: v.object({
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
    id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
  }),
  query: v.partial(
    v.object({
      Text: v.pipe(v.string(), v.metadata({ examples: ['*welcom*'] })),
      Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
      MessageDate: v.pipe(v.string(), v.metadata({ examples: ['20190202'] })),
    }),
  ),
  response: v.array(MessageSchema),
})

export const postSpacesSpaceIdFoldersIdMessagesHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  json: v.partial(
    v.object({
      Level: v.pipe(
        v.picklist(['confidential', 'regular']),
        v.metadata({ examples: ['confidential'] }),
      ),
      MessageDate: v.pipe(v.string(), v.metadata({ examples: ['20160203'] })),
      Notify: v.partial(
        v.object({
          How: v.pipe(v.picklist(['std', 'mail', 'sms']), v.metadata({ examples: ['sms'] })),
          MemberIds: v.array(
            v.pipe(v.string(), v.metadata({ examples: [['PJOFJAFJAOJ', 'PJFJAPJF']] })),
          ),
        }),
      ),
      Text: v.pipe(v.string(), v.metadata({ examples: ['<p> hello world </p>'] })),
    }),
  ),
})

export const getSpacesSpaceIdFoldersIdMessagesMessageIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
    messageId: v.pipe(v.string(), v.metadata({ examples: ['TJOFJAFA8Y'] })),
  }),
  response: v.intersect([
    MessageSchema,
    v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T45IHFA'] })) })),
    v.partial(
      v.object({
        ModificationDate: v.pipe(v.string(), v.metadata({ examples: ['20190325125042'] })),
      }),
    ),
  ]),
})

export const patchSpacesSpaceIdFoldersIdMessagesMessageIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
    messageId: v.pipe(v.string(), v.metadata({ examples: ['TJOFJAFA8Y'] })),
  }),
  json: v.partial(
    v.object({
      Level: v.pipe(
        v.picklist(['confidential', 'regular']),
        v.metadata({ examples: ['confidential'] }),
      ),
      MessageDate: v.pipe(v.string(), v.metadata({ examples: ['20160203'] })),
      Notify: v.partial(
        v.object({
          How: v.pipe(v.picklist(['std', 'mail', 'sms']), v.metadata({ examples: ['sms'] })),
          MemberIds: v.array(
            v.pipe(v.string(), v.metadata({ examples: [['PJOFJAFJAOJ', 'PJFJAPJF']] })),
          ),
        }),
      ),
      Text: v.pipe(v.string(), v.metadata({ examples: ['<p> hello world </p>'] })),
    }),
  ),
})

export const getSpacesSpaceIdFoldersIdNominativeSocialDeclarationsHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  query: v.partial(
    v.object({
      Date: v.pipe(v.string(), v.metadata({ examples: ['20160321, null'] })),
      Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
    }),
  ),
  response: v.array(
    v.intersect([
      PayrollSchema,
      v.partial(
        v.object({ PayrollId: v.pipe(v.string(), v.metadata({ examples: ['PJOFAP2089'] })) }),
      ),
    ]),
  ),
})

export const getSpacesSpaceIdFoldersIdOtherTaxesHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  query: v.partial(
    v.object({
      Date: v.pipe(v.string(), v.metadata({ examples: ['20160321, null'] })),
      Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
    }),
  ),
  response: v.array(OtherTaxSchema),
})

export const postSpacesSpaceIdFoldersIdOtherTaxesHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  form: v.partial(
    v.object({
      Accounting: v.partial(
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
      Amount: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        v.metadata({ examples: [132.63] }),
      ),
      Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
      Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
      Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
      Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
      DeclarationDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
      File: v.file(),
      Reference: v.pipe(v.string(), v.metadata({ examples: ['décla CFE'] })),
      Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
    }),
  ),
  json: v.union([
    v.partial(
      v.object({
        Amount: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.metadata({ examples: [132.63] }),
        ),
        DeclarationDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
        DocumentId: v.pipe(v.string(), v.metadata({ examples: ['PBUFBAUBF1531'] })),
        Reference: v.pipe(v.string(), v.metadata({ examples: ['décla CFE'] })),
      }),
    ),
    v.partial(
      v.object({
        Accounting: v.partial(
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
        Amount: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.metadata({ examples: [132.63] }),
        ),
        Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
        Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
        Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
        Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
        DeclarationDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
        File: v.partial(
          v.object({
            Content64Encoded: v.pipe(v.string(), v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] })),
            Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
          }),
        ),
        Reference: v.pipe(v.string(), v.metadata({ examples: ['décla CFE'] })),
        Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
      }),
    ),
  ]),
  response: v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })),
})

export const getSpacesSpaceIdFoldersIdPasswordsHandler = defineHandler({
  param: v.object({
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
    id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
  }),
  response: v.array(
    v.intersect([
      PasswordSchema,
      v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['TJVPJAJJAFA'] })) })),
    ]),
  ),
})

export const postSpacesSpaceIdFoldersIdPasswordsHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  json: v.partial(
    v.object({
      Comment: v.pipe(v.string(), v.metadata({ examples: ['mon compte google'] })),
      Designation: v.pipe(v.string(), v.metadata({ examples: ['compte google'] })),
      Ident: v.pipe(v.string(), v.metadata({ examples: ['test'] })),
      Link: v.pipe(v.string(), v.metadata({ examples: ['www.google.fr'] })),
      Password: v.pipe(v.string(), v.metadata({ examples: ['azerty'] })),
    }),
  ),
})

export const getSpacesSpaceIdFoldersIdPasswordsPasswordIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
    passwordId: v.pipe(v.string(), v.metadata({ examples: ['TJOFJAFA8Y'] })),
  }),
  response: v.intersect([
    PasswordSchema,
    v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T45IHFA'] })) })),
  ]),
})

export const deleteSpacesSpaceIdFoldersIdPasswordsPasswordIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
    passwordId: v.pipe(v.string(), v.metadata({ examples: ['TJOFJAFA8Y'] })),
  }),
})

export const patchSpacesSpaceIdFoldersIdPasswordsPasswordIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
    passwordId: v.pipe(v.string(), v.metadata({ examples: ['TJOFJAFA8Y'] })),
  }),
  json: v.partial(
    v.object({
      Comment: v.pipe(v.string(), v.metadata({ examples: ['mon compte google'] })),
      Designation: v.pipe(v.string(), v.metadata({ examples: ['compte google'] })),
      Ident: v.pipe(v.string(), v.metadata({ examples: ['test'] })),
      Link: v.pipe(v.string(), v.metadata({ examples: ['www.google.fr'] })),
      Password: v.pipe(v.string(), v.metadata({ examples: ['azerty'] })),
    }),
  ),
})

export const getSpacesSpaceIdFoldersIdPayrollsHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  query: v.partial(
    v.object({
      Date: v.pipe(v.string(), v.metadata({ examples: ['20160321, null'] })),
      Begin: v.pipe(v.string(), v.metadata({ examples: ['20160321,null'] })),
      End: v.pipe(v.string(), v.metadata({ examples: ['20160321,null'] })),
      Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
    }),
  ),
  response: v.array(PayrollSchema),
})

export const postSpacesSpaceIdFoldersIdPayrollsHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  form: v.partial(
    v.object({
      Accounting: v.partial(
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
      Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
      Begin: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
      Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
      Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
      Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
      EmployeeContributions: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        v.metadata({ examples: [1352.63] }),
      ),
      EmployerContributions: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        v.metadata({ examples: [132.63] }),
      ),
      End: v.pipe(v.string(), v.metadata({ examples: ['20160831'] })),
      File: v.file(),
      NetAmount: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        v.metadata({ examples: [1005.63] }),
      ),
      Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
      TotalGrossAmount: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        v.metadata({ examples: [1548.63] }),
      ),
    }),
  ),
  json: v.union([
    v.partial(
      v.object({
        Begin: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
        DocumentId: v.pipe(v.string(), v.metadata({ examples: ['PBUFBAUBF1531'] })),
        EmployeeContributions: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.metadata({ examples: [1352.63] }),
        ),
        EmployerContributions: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.metadata({ examples: [132.63] }),
        ),
        End: v.pipe(v.string(), v.metadata({ examples: ['20160831'] })),
        NetAmount: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.metadata({ examples: [1005.63] }),
        ),
        TotalGrossAmount: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.metadata({ examples: [1548.63] }),
        ),
      }),
    ),
    v.partial(
      v.object({
        Accounting: v.partial(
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
        Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
        Begin: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
        Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
        Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
        Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
        EmployeeContributions: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.metadata({ examples: [1352.63] }),
        ),
        EmployerContributions: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.metadata({ examples: [132.63] }),
        ),
        End: v.pipe(v.string(), v.metadata({ examples: ['20160831'] })),
        File: v.partial(
          v.object({
            Content64Encoded: v.pipe(v.string(), v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] })),
            Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
          }),
        ),
        NetAmount: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.metadata({ examples: [1005.63] }),
        ),
        Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
        TotalGrossAmount: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.metadata({ examples: [1548.63] }),
        ),
      }),
    ),
  ]),
  response: v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })),
})

export const postSpacesSpaceIdFoldersIdPayrollsPayrollIdNominativeSocialDeclarationHandler =
  defineHandler({
    param: v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
      spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      payrollId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
    }),
    form: v.partial(
      v.object({
        Accounting: v.partial(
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
        Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
        Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
        Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
        Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
        File: v.file(),
        Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
      }),
    ),
    json: v.union([
      v.partial(
        v.object({ DocumentId: v.pipe(v.string(), v.metadata({ examples: ['PBUFBAUBF1531'] })) }),
      ),
      v.partial(
        v.object({
          Accounting: v.partial(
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
          Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
          Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
          Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
          File: v.partial(
            v.object({
              Content64Encoded: v.pipe(
                v.string(),
                v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] }),
              ),
              Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
            }),
          ),
          Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
        }),
      ),
    ]),
    response: v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })),
  })

export const deleteSpacesSpaceIdFoldersIdPayrollsPayrollIdNominativeSocialDeclarationHandler =
  defineHandler({
    param: v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
      spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      payrollId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
    }),
  })

export const getSpacesSpaceIdFoldersIdPayslipsHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  query: v.partial(
    v.object({
      Date: v.pipe(v.string(), v.metadata({ examples: ['20160321, null'] })),
      Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
    }),
  ),
  response: v.array(PaySlipSchema),
})

export const postSpacesSpaceIdFoldersIdPayslipsHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  form: v.partial(
    v.object({
      Accounting: v.partial(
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
      Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
      Begin: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
      Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
      Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
      Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
      EmployeeContributions: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        v.metadata({ examples: [2000.5] }),
      ),
      EmployerContributions: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        v.metadata({ examples: [400.5] }),
      ),
      End: v.pipe(v.string(), v.metadata({ examples: ['20160831'] })),
      File: v.file(),
      FixedGrossAmount: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        v.metadata({ examples: [1352.63] }),
      ),
      NetAmount: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        v.metadata({ examples: [1005.63] }),
      ),
      Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
      TotalGrossAmount: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        v.metadata({ examples: [1548.63] }),
      ),
      Vacation: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        v.metadata({ examples: [20.5] }),
      ),
      VariableGrossAmount: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        v.metadata({ examples: [132.63] }),
      ),
    }),
  ),
  json: v.union([
    v.partial(
      v.object({
        Begin: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
        DocumentId: v.pipe(v.string(), v.metadata({ examples: ['PBUFBAUBF1531'] })),
        EmployeeContributions: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.metadata({ examples: [2000.5] }),
        ),
        EmployerContributions: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.metadata({ examples: [400.5] }),
        ),
        End: v.pipe(v.string(), v.metadata({ examples: ['20160831'] })),
        FixedGrossAmount: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.metadata({ examples: [1352.63] }),
        ),
        NetAmount: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.metadata({ examples: [1005.63] }),
        ),
        TotalGrossAmount: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.metadata({ examples: [1548.63] }),
        ),
        Vacation: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.metadata({ examples: [20.5] }),
        ),
        VariableGrossAmount: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.metadata({ examples: [132.63] }),
        ),
      }),
    ),
    v.partial(
      v.object({
        Accounting: v.partial(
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
        Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
        Begin: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
        Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
        Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
        Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
        EmployeeContributions: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.metadata({ examples: [2000.5] }),
        ),
        EmployerContributions: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.metadata({ examples: [400.5] }),
        ),
        End: v.pipe(v.string(), v.metadata({ examples: ['20160831'] })),
        File: v.partial(
          v.object({
            Content64Encoded: v.pipe(v.string(), v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] })),
            Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
          }),
        ),
        FixedGrossAmount: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.metadata({ examples: [1352.63] }),
        ),
        NetAmount: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.metadata({ examples: [1005.63] }),
        ),
        Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
        TotalGrossAmount: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.metadata({ examples: [1548.63] }),
        ),
        Vacation: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.metadata({ examples: [20.5] }),
        ),
        VariableGrossAmount: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.metadata({ examples: [132.63] }),
        ),
      }),
    ),
  ]),
  response: v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })),
})

export const deleteSpacesSpaceIdFoldersIdPortfolioPortfolioIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
    portfolioId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
})

export const deleteSpacesSpaceIdFoldersIdProfessionalVehicleHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
})

export const patchSpacesSpaceIdFoldersIdProfessionalVehicleHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  json: v.partial(
    v.object({
      About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
      Brand: v.pipe(v.string(), v.metadata({ examples: ['Renault'] })),
      Comment: v.pipe(v.string(), v.metadata({ examples: ['Peugeot Lyon'] })),
      CompanyTax: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      DateIn: v.pipe(v.string(), v.metadata({ examples: ['20201802'] })),
      DateOut: v.pipe(v.string(), v.metadata({ examples: ['20201802'] })),
      Designation: v.pipe(v.string(), v.metadata({ examples: ['peugeot siège'] })),
      Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
      Keywords: v.pipe(v.array(v.string()), v.metadata({ examples: [['paris', 'clio']] })),
      Level: v.pipe(
        v.picklist(['confidential', 'regular', 'public']),
        v.metadata({ examples: ['confidential'] }),
      ),
      Model: v.pipe(v.string(), v.metadata({ examples: ['Clio'] })),
      RegistrationDate: v.pipe(v.string(), v.metadata({ examples: ['20181231'] })),
      RegistrationNumber: v.pipe(v.string(), v.metadata({ examples: ['AA001AA'] })),
      Type: v.pipe(v.string(), v.metadata({ examples: ['car'] })),
      Value: v.pipe(v.number(), v.metadata({ examples: [1500.23] })),
    }),
  ),
})

export const getSpacesSpaceIdFoldersIdProviderHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  response: ProviderSchema,
})

export const deleteSpacesSpaceIdFoldersIdProviderHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
})

export const patchSpacesSpaceIdFoldersIdProviderHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  json: v.partial(
    v.object({
      About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
      Comment: v.pipe(v.string(), v.metadata({ examples: ['pieces company'] })),
      Designation: v.pipe(v.string(), v.metadata({ examples: ['client pièces détachées'] })),
      End: v.pipe(v.string(), v.metadata({ examples: ['20190101'] })),
      Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
      Keywords: v.pipe(v.array(v.string()), v.metadata({ examples: [['paris', 'comptabilité']] })),
      Level: v.pipe(
        v.picklist(['confidential', 'regular', 'public']),
        v.metadata({ examples: ['confidential'] }),
      ),
      ProviderNumber: v.pipe(v.string(), v.metadata({ examples: ['13587449420F'] })),
      Start: v.pipe(v.string(), v.metadata({ examples: ['20180630'] })),
    }),
  ),
})

export const getSpacesSpaceIdFoldersIdRequiredDocumentsHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  response: v.array(
    v.partial(
      v.object({
        Comment: v.pipe(v.string(), v.metadata({ examples: ['recto verso'] })),
        Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
        DocIds: v.array(
          v.pipe(v.string(), v.metadata({ examples: [['PIHFAHAF', 'PPJFAJHFHR94982']] })),
        ),
        Id: v.pipe(v.string(), v.metadata({ examples: ['TPKAZ9299'] })),
        Name: v.pipe(v.string(), v.metadata({ examples: ['passeport'] })),
        Status: v.picklist(['waiting', 'validated', 'ended']),
      }),
    ),
  ),
})

export const postSpacesSpaceIdFoldersIdRequiredDocumentsRequireddocumentidHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
    requireddocumentid: v.pipe(v.string(), v.metadata({ examples: ['T156HUFHA476'] })),
  }),
  form: v.partial(
    v.object({
      File: v.file(),
      Name: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
    }),
  ),
  json: v.partial(
    v.object({
      File: v.partial(
        v.object({
          Content64Encoded: v.pipe(v.string(), v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] })),
          Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
        }),
      ),
    }),
  ),
  response: v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P1234'] })) })),
})

export const patchSpacesSpaceIdFoldersIdRequiredDocumentsRequireddocumentidHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
    requireddocumentid: v.pipe(v.string(), v.metadata({ examples: ['T156HUFHA476'] })),
  }),
  json: v.partial(
    v.object({
      Status: v.pipe(
        v.picklist(['waiting', 'ended', 'validated']),
        v.metadata({ examples: ['waiting'] }),
      ),
    }),
  ),
})

export const deleteSpacesSpaceIdFoldersIdRequiredDocumentsRequireddocumentidDocumentsDocumentIdHandler =
  defineHandler({
    param: v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
      spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      requireddocumentid: v.pipe(v.string(), v.metadata({ examples: ['T156HUFHA476'] })),
      documentId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
    }),
  })

export const getSpacesSpaceIdFoldersIdSectionsHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  response: v.array(
    v.intersect([
      SectionSchema,
      v.partial(v.object({ Type: v.pipe(v.string(), v.metadata({ examples: ['About'] })) })),
    ]),
  ),
})

export const getSpacesSpaceIdFoldersIdSocialContractsHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  query: v.partial(
    v.object({
      Date: v.pipe(v.string(), v.metadata({ examples: ['20160321, null'] })),
      Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
    }),
  ),
  response: v.array(SocialContractSchema),
})

export const postSpacesSpaceIdFoldersIdSocialContractsHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  form: v.partial(
    v.object({
      Accounting: v.partial(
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
      Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
      Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
      Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
      ContractDate: v.pipe(v.string(), v.metadata({ examples: ['20190202'] })),
      ContractDuration: v.pipe(v.string(), v.metadata({ examples: ['6 mois'] })),
      ContractualChange: v.pipe(v.string(), v.metadata({ examples: ['augmentation'] })),
      Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
      File: v.file(),
      Position: v.pipe(v.string(), v.metadata({ examples: ['cadre'] })),
      Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
      WageDevelopments: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        v.metadata({ examples: [1548.63] }),
      ),
    }),
  ),
  json: v.union([
    v.partial(
      v.object({
        ContractDate: v.pipe(v.string(), v.metadata({ examples: ['20190202'] })),
        ContractDuration: v.pipe(v.string(), v.metadata({ examples: ['6 mois'] })),
        ContractualChange: v.pipe(v.string(), v.metadata({ examples: ['augmentation'] })),
        DocumentId: v.pipe(v.string(), v.metadata({ examples: ['PBUFBAUBF1531'] })),
        Position: v.pipe(v.string(), v.metadata({ examples: ['cadre'] })),
        WageDevelopments: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.metadata({ examples: [1548.63] }),
        ),
      }),
    ),
    v.partial(
      v.object({
        Accounting: v.partial(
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
        Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
        Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
        Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
        ContractDate: v.pipe(v.string(), v.metadata({ examples: ['20190202'] })),
        ContractDuration: v.pipe(v.string(), v.metadata({ examples: ['6 mois'] })),
        ContractualChange: v.pipe(v.string(), v.metadata({ examples: ['augmentation'] })),
        Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
        File: v.partial(
          v.object({
            Content64Encoded: v.pipe(v.string(), v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] })),
            Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
          }),
        ),
        Position: v.pipe(v.string(), v.metadata({ examples: ['cadre'] })),
        Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
        WageDevelopments: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.metadata({ examples: [1548.63] }),
        ),
      }),
    ),
  ]),
  response: v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })),
})

export const getSpacesSpaceIdFoldersIdSocialDeclarationsHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  query: v.partial(
    v.object({
      Date: v.pipe(v.string(), v.metadata({ examples: ['20160321, null'] })),
      Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
    }),
  ),
  response: v.array(SocialDeclarationSchema),
})

export const postSpacesSpaceIdFoldersIdSocialDeclarationsHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  form: v.partial(
    v.object({
      Accounting: v.partial(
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
      Amount: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        v.metadata({ examples: [132.63] }),
      ),
      Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
      Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
      Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
      Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
      DeclarationDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
      File: v.file(),
      Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
    }),
  ),
  json: v.union([
    v.partial(
      v.object({
        Amount: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.metadata({ examples: [132.63] }),
        ),
        DeclarationDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
        DocumentId: v.pipe(v.string(), v.metadata({ examples: ['PBUFBAUBF1531'] })),
      }),
    ),
    v.partial(
      v.object({
        Accounting: v.partial(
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
        Amount: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.metadata({ examples: [132.63] }),
        ),
        Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
        Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
        Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
        Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
        DeclarationDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
        File: v.partial(
          v.object({
            Content64Encoded: v.pipe(v.string(), v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] })),
            Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
          }),
        ),
        Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
      }),
    ),
  ]),
  response: v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })),
})

export const getSpacesSpaceIdFoldersIdSocialRegimesHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  response: SocialRegimeSchema,
})

export const deleteSpacesSpaceIdFoldersIdSocialRegimesHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
})

export const patchSpacesSpaceIdFoldersIdSocialRegimesHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  json: v.partial(
    v.object({
      About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
      Comment: v.pipe(v.string(), v.metadata({ examples: ['pieces company'] })),
      Designation: v.pipe(v.string(), v.metadata({ examples: ['client pièces détachées'] })),
      End: v.pipe(v.string(), v.metadata({ examples: ['20190101'] })),
      Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
      Keywords: v.pipe(v.array(v.string()), v.metadata({ examples: [['paris', 'comptabilité']] })),
      Level: v.pipe(
        v.picklist(['confidential', 'regular', 'public']),
        v.metadata({ examples: ['confidential'] }),
      ),
      Periodicity: v.pipe(
        v.picklist(['monthly', 'quarterly', 'half-yearly', 'annual', 'null']),
        v.metadata({ examples: ['monthly'] }),
      ),
      Start: v.pipe(v.string(), v.metadata({ examples: ['20180630'] })),
      Type: v.pipe(
        v.picklist(['mandatory', 'optional', 'null']),
        v.metadata({ examples: ['mandatory'] }),
      ),
    }),
  ),
})

export const getSpacesSpaceIdFoldersIdSumInvoicesHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  query: v.partial(
    v.object({
      Number: v.pipe(v.string(), v.metadata({ examples: [23585] })),
      InclVat: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: ['100.50,101.50'] }),
      ),
      BeforeVAT: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: ['102.50,101.50'] }),
      ),
      DueDate: v.pipe(v.string(), v.metadata({ examples: ['20201231'] })),
      PaymentDate: v.pipe(v.string(), v.metadata({ examples: ['20201201,null'] })),
      InvoiceDate: v.pipe(v.string(), v.metadata({ examples: ['20201201,null'] })),
    }),
  ),
  response: v.partial(
    v.object({
      BeforeVAT: v.pipe(v.number(), v.metadata({ examples: [1229.5] })),
      InclVAT: v.pipe(v.number(), v.metadata({ examples: [1329.5] })),
      VAT: v.pipe(v.number(), v.metadata({ examples: [29.5] })),
    }),
  ),
})

export const deleteSpacesSpaceIdFoldersIdTaxContractHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
})

export const patchSpacesSpaceIdFoldersIdTaxContractHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  json: v.partial(
    v.object({
      About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
      ArchivalDate: v.pipe(v.string(), v.metadata({ examples: ['20160203'] })),
      Comment: v.pipe(v.string(), v.metadata({ examples: ['pieces company'] })),
      Designation: v.pipe(v.string(), v.metadata({ examples: ['taxes foncières'] })),
      End: v.pipe(v.string(), v.metadata({ examples: ['20190101'] })),
      Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
      Keywords: v.pipe(v.array(v.string()), v.metadata({ examples: [['paris', 'comptabilité']] })),
      Level: v.pipe(
        v.picklist(['confidential', 'regular', 'public']),
        v.metadata({ examples: ['confidential'] }),
      ),
      Start: v.pipe(v.string(), v.metadata({ examples: ['20180630'] })),
    }),
  ),
})

export const getSpacesSpaceIdFoldersIdVatDeclarationsHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  query: v.partial(
    v.object({
      Date: v.pipe(v.string(), v.metadata({ examples: ['20160321, null'] })),
      Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
    }),
  ),
  response: v.array(VATDeclarationSchema),
})

export const postSpacesSpaceIdFoldersIdVatDeclarationsHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  form: v.partial(
    v.object({
      Accounting: v.partial(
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
      Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
      Begin: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
      Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
      CollectedVAT: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        v.metadata({ examples: [1548.63] }),
      ),
      Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
      CreditVAT: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        v.metadata({ examples: [400.5] }),
      ),
      Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
      DeductibleVAT: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        v.metadata({ examples: [20.5] }),
      ),
      End: v.pipe(v.string(), v.metadata({ examples: ['20160831'] })),
      ExemptTurnover: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        v.metadata({ examples: [132.63] }),
      ),
      File: v.file(),
      Number: v.pipe(v.string(), v.metadata({ examples: ['153126'] })),
      PayableVAT: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        v.metadata({ examples: [2000.5] }),
      ),
      TaxableTurnover: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        v.metadata({ examples: [1352.63] }),
      ),
      Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
    }),
  ),
  json: v.union([
    v.partial(
      v.object({
        Begin: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
        CollectedVAT: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.metadata({ examples: [1548.63] }),
        ),
        CreditVAT: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.metadata({ examples: [400.5] }),
        ),
        DeductibleVAT: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.metadata({ examples: [20.5] }),
        ),
        DocumentId: v.pipe(v.string(), v.metadata({ examples: ['PBUFBAUBF1531'] })),
        End: v.pipe(v.string(), v.metadata({ examples: ['20160831'] })),
        ExemptTurnover: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.metadata({ examples: [132.63] }),
        ),
        Number: v.pipe(v.string(), v.metadata({ examples: ['153126'] })),
        PayableVAT: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.metadata({ examples: [2000.5] }),
        ),
        TaxableTurnover: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.metadata({ examples: [1352.63] }),
        ),
      }),
    ),
    v.partial(
      v.object({
        Accounting: v.partial(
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
        Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
        Begin: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
        Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
        CollectedVAT: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.metadata({ examples: [1548.63] }),
        ),
        Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
        CreditVAT: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.metadata({ examples: [400.5] }),
        ),
        Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
        DeductibleVAT: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.metadata({ examples: [20.5] }),
        ),
        End: v.pipe(v.string(), v.metadata({ examples: ['20160831'] })),
        ExemptTurnover: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.metadata({ examples: [132.63] }),
        ),
        File: v.partial(
          v.object({
            Content64Encoded: v.pipe(v.string(), v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] })),
            Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
          }),
        ),
        Number: v.pipe(v.string(), v.metadata({ examples: ['153126'] })),
        PayableVAT: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.metadata({ examples: [2000.5] }),
        ),
        TaxableTurnover: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.metadata({ examples: [1352.63] }),
        ),
        Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
      }),
    ),
  ]),
  response: v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })),
})

export const getSpacesSpaceIdFoldersIdDocumentClassHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
    documentClass: v.pipe(v.string(), v.metadata({ examples: ['birthCertificate'] })),
  }),
  response: v.array(DocumentSchema),
})

export const postSpacesSpaceIdFoldersIdDocumentClassHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
    documentClass: v.pipe(v.string(), v.metadata({ examples: ['birthCertificate'] })),
  }),
  form: v.partial(
    v.object({
      Accounting: v.partial(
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
      Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
      Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
      Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
      Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
      File: v.file(),
      Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
    }),
  ),
  json: v.union([
    v.partial(
      v.object({ DocumentId: v.pipe(v.string(), v.metadata({ examples: ['PBUFBAUBF1531'] })) }),
    ),
    v.partial(
      v.object({
        Accounting: v.partial(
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
        Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
        Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
        Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
        Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
        File: v.partial(
          v.object({
            Content64Encoded: v.pipe(v.string(), v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] })),
            Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
          }),
        ),
        Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
      }),
    ),
  ]),
  response: v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P123'] })) })),
})

export const deleteSpacesSpaceIdFoldersIdDocumentClassHandler = defineHandler({
  param: v.object({
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
    id: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
    documentClass: v.pipe(v.string(), v.metadata({ examples: ['birthCertificate'] })),
  }),
})

export const getSpacesSpaceIdLegalEntitiesIdBanksHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  response: v.array(BankSchema),
})

export const postSpacesSpaceIdLegalEntitiesIdBanksHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T1987HGFA46'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  json: v.partial(
    v.object({
      About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
      Comment: v.pipe(v.string(), v.metadata({ examples: ['pieces company'] })),
      ContractReference: v.pipe(v.string(), v.metadata({ examples: ['13587449420F'] })),
      Designation: v.pipe(v.string(), v.metadata({ examples: ['client pièces détachées'] })),
      End: v.pipe(v.string(), v.metadata({ examples: ['20190101'] })),
      Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
      Keywords: v.pipe(v.array(v.string()), v.metadata({ examples: [['paris', 'comptabilité']] })),
      Level: v.pipe(
        v.picklist(['confidential', 'regular', 'public']),
        v.metadata({ examples: ['confidential'] }),
      ),
      Start: v.pipe(v.string(), v.metadata({ examples: ['20180630'] })),
    }),
  ),
  response: v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })),
})

export const getSpacesSpaceIdLegalEntitiesIdBanksAllHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  response: v.array(BankSchema),
})

export const getSpacesSpaceIdLegalEntitiesIdContractsHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  response: v.array(ContractSchema),
})

export const getSpacesSpaceIdLegalEntitiesIdContractualRelationshipsHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  response: v.array(ContractualRelationshipSchema),
})

export const getSpacesSpaceIdLegalEntitiesIdContractualRelationshipsAllHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  response: v.array(ContractualRelationshipSchema),
})

export const getSpacesSpaceIdLegalEntitiesIdCustomersHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  response: v.array(CustomerSchema),
})

export const postSpacesSpaceIdLegalEntitiesIdCustomersHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T1987HGFA46'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  json: v.partial(
    v.object({
      About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
      Comment: v.pipe(v.string(), v.metadata({ examples: ['pieces company'] })),
      CustomerNumber: v.pipe(v.string(), v.metadata({ examples: ['13587449420F'] })),
      Designation: v.pipe(v.string(), v.metadata({ examples: ['client pièces détachées'] })),
      End: v.pipe(v.string(), v.metadata({ examples: ['20190101'] })),
      Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
      Keywords: v.pipe(v.array(v.string()), v.metadata({ examples: [['paris', 'comptabilité']] })),
      Level: v.pipe(
        v.picklist(['confidential', 'regular', 'public']),
        v.metadata({ examples: ['confidential'] }),
      ),
      PortfolioId: v.pipe(v.string(), v.metadata({ examples: ['T1OJFOAZ7449420F'] })),
      Start: v.pipe(v.string(), v.metadata({ examples: ['20180630'] })),
    }),
  ),
  response: v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })),
})

export const getSpacesSpaceIdLegalEntitiesIdCustomersAllHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  response: v.array(CustomerSchema),
})

export const getSpacesSpaceIdLegalEntitiesIdInsurancesHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  response: v.array(InsuranceSchema),
})

export const postSpacesSpaceIdLegalEntitiesIdInsurancesHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T1987HGFA46'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  json: v.partial(
    v.object({
      About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
      Comment: v.pipe(v.string(), v.metadata({ examples: ['pieces company'] })),
      CustomerNumber: v.pipe(v.string(), v.metadata({ examples: ['13587449420F'] })),
      Designation: v.pipe(v.string(), v.metadata({ examples: ['client pièces détachées'] })),
      End: v.pipe(v.string(), v.metadata({ examples: ['20190101'] })),
      Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
      Keywords: v.pipe(v.array(v.string()), v.metadata({ examples: [['paris', 'comptabilité']] })),
      Level: v.pipe(
        v.picklist(['confidential', 'regular', 'public']),
        v.metadata({ examples: ['confidential'] }),
      ),
      PolicyNumber: v.pipe(v.string(), v.metadata({ examples: ['1358'] })),
      Start: v.pipe(v.string(), v.metadata({ examples: ['20180630'] })),
    }),
  ),
  response: v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })),
})

export const getSpacesSpaceIdLegalEntitiesIdInsurancesAllHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  response: v.array(InsuranceSchema),
})

export const getSpacesSpaceIdLegalEntitiesIdLoansHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  response: v.array(LoanSchema),
})

export const postSpacesSpaceIdLegalEntitiesIdLoansHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T1987HGFA46'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  json: v.partial(
    v.object({
      About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
      Amount: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [1000] }),
      ),
      Category: v.pipe(
        v.picklist([
          'debt spreading',
          'bank loan',
          'current account',
          'overdraft agreement',
          'leasing',
          'obligation',
        ]),
        v.metadata({ examples: ['debt spreading'] }),
      ),
      Comment: v.pipe(v.string(), v.metadata({ examples: ['pieces company'] })),
      Designation: v.pipe(v.string(), v.metadata({ examples: ['emprunt entreprise'] })),
      DueAmount: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [1000.6] }),
      ),
      End: v.pipe(v.string(), v.metadata({ examples: ['20190101'] })),
      Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
      Keywords: v.pipe(v.array(v.string()), v.metadata({ examples: [['paris', 'comptabilité']] })),
      Level: v.pipe(
        v.picklist(['confidential', 'regular', 'public']),
        v.metadata({ examples: ['confidential'] }),
      ),
      MonthsNumber: v.pipe(v.number(), v.metadata({ examples: [12] })),
      Rate: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [2.5] }),
      ),
      Start: v.pipe(v.string(), v.metadata({ examples: ['20180630'] })),
      TotalCost: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [10200] }),
      ),
    }),
  ),
  response: v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })),
})

export const getSpacesSpaceIdLegalEntitiesIdLoansAllHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  response: v.array(LoanSchema),
})

export const getSpacesSpaceIdLegalEntitiesIdProvidersHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  response: v.array(ProviderSchema),
})

export const postSpacesSpaceIdLegalEntitiesIdProvidersHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFA46'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  json: v.partial(
    v.object({
      About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
      Comment: v.pipe(v.string(), v.metadata({ examples: ['pieces company'] })),
      Designation: v.pipe(v.string(), v.metadata({ examples: ['client pièces détachées'] })),
      End: v.pipe(v.string(), v.metadata({ examples: ['20190101'] })),
      Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
      Keywords: v.pipe(v.array(v.string()), v.metadata({ examples: [['paris', 'comptabilité']] })),
      Level: v.pipe(
        v.picklist(['confidential', 'regular', 'public']),
        v.metadata({ examples: ['confidential'] }),
      ),
      ProviderNumber: v.pipe(v.string(), v.metadata({ examples: ['13587449420F'] })),
      Start: v.pipe(v.string(), v.metadata({ examples: ['20180630'] })),
    }),
  ),
  response: v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })),
})

export const getSpacesSpaceIdLegalEntitiesIdProvidersAllHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  response: v.array(ProviderSchema),
})

export const getSpacesSpaceIdLegalEntitiesIdSocialRegimesHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  response: v.array(SocialRegimeSchema),
})

export const postSpacesSpaceIdLegalEntitiesIdSocialRegimesHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFA46'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  json: v.partial(
    v.object({
      About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
      Comment: v.pipe(v.string(), v.metadata({ examples: ['pieces company'] })),
      Designation: v.pipe(v.string(), v.metadata({ examples: ['client pièces détachées'] })),
      End: v.pipe(v.string(), v.metadata({ examples: ['20190101'] })),
      Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
      Keywords: v.pipe(v.array(v.string()), v.metadata({ examples: [['paris', 'comptabilité']] })),
      Level: v.pipe(
        v.picklist(['confidential', 'regular', 'public']),
        v.metadata({ examples: ['confidential'] }),
      ),
      Periodicity: v.pipe(
        v.picklist(['monthly', 'quarterly', 'half-yearly', 'annual', 'null']),
        v.metadata({ examples: ['monthly'] }),
      ),
      Start: v.pipe(v.string(), v.metadata({ examples: ['20180630'] })),
      Type: v.pipe(
        v.picklist(['mandatory', 'optional', 'null']),
        v.metadata({ examples: ['mandatory'] }),
      ),
    }),
  ),
  response: v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })),
})

export const getSpacesSpaceIdLegalEntitiesIdSocialRegimesAllHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  response: v.array(SocialRegimeSchema),
})

export const getSpacesSpaceIdLoansHandler = defineHandler({
  param: v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
  response: v.array(LoanSchema),
})

export const getSpacesSpaceIdLoansAllHandler = defineHandler({
  param: v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
  response: v.array(LoanSchema),
})

export const postSpacesSpaceIdPersonsIdCallForDocumentHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P198NFNIAJFAA46'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  json: CallForDocumentSchema,
  response: v.partial(
    v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T12FJOAHJ34'] })) }),
  ),
})

export const patchSpacesSpaceIdPersonsIdCallForDocumentHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P198NFNIAJFAA46'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  json: ModifyCollectSchema,
})

export const getSpacesSpaceIdPersonsIdEmployeesHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P15HBGUFA76'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  response: v.array(EmployeeSchema),
})

export const postSpacesSpaceIdPersonsIdEmployeesHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P198JFUAFA46'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  json: v.partial(
    v.object({
      About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
      Comment: v.pipe(v.string(), v.metadata({ examples: ['pieces company'] })),
      ContractType: v.pipe(v.string(), v.metadata({ examples: ['01'] })),
      EmployeeNumber: v.pipe(v.string(), v.metadata({ examples: ['13587FAZCD420F'] })),
      End: v.pipe(v.string(), v.metadata({ examples: ['20190101'] })),
      Function: v.pipe(v.string(), v.metadata({ examples: ['commercial'] })),
      Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
      Keywords: v.pipe(v.array(v.string()), v.metadata({ examples: [['paris', 'comptabilité']] })),
      Level: v.pipe(
        v.picklist(['confidential', 'regular', 'public']),
        v.metadata({ examples: ['confidential'] }),
      ),
      PostalMail: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      SSNumber: v.pipe(v.string(), v.metadata({ examples: ['1542012365985215'] })),
      Start: v.pipe(v.string(), v.metadata({ examples: ['20180630'] })),
    }),
  ),
  response: v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })),
})

export const getSpacesSpaceIdPersonsIdEmployeesAllHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P15HBGUFA76'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  response: v.array(EmployeeSchema),
})

export const getSpacesSpaceIdPersonsIdExchangeHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  response: v.intersect([
    FolderSchema,
    v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T45IHFA'] })) })),
    v.partial(
      v.object({
        ModificationDate: v.pipe(v.string(), v.metadata({ examples: ['20190325125042'] })),
      }),
    ),
  ]),
})

export const getSpacesSpaceIdPersonsIdFollowUpsHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  response: FollowUpSchema,
})

export const postSpacesSpaceIdPersonsIdGuestInSpaceHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P198NFNIAJFAA46'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  json: GuestInSpaceSchema,
})

export const deleteSpacesSpaceIdPersonsIdGuestInSpaceHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P198NFNIAJFAA46'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
})

export const patchSpacesSpaceIdPersonsIdGuestInSpaceHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P198NFNIAJFAA46'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  json: ModifyInvitationSchema,
})

export const getSpacesSpaceIdPersonsIdInvitationHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P198NFNIAJFAA46'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
})

export const postSpacesSpaceIdPersonsIdInvitationHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P198NFNIAJFAA46'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  json: v.partial(
    v.object({
      ClientManagement: v.picklist(['no', 'manager', 'adn']),
      EmployeeAccess: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      Folders: v.array(
        v.partial(
          v.object({
            Id: v.pipe(v.string(), v.metadata({ examples: ['PK8481482'] })),
            Right: v.pipe(v.picklist(['read', 'write']), v.metadata({ examples: ['read'] })),
          }),
        ),
      ),
      GroupIds: v.array(v.pipe(v.string(), v.metadata({ examples: [['PJFIA84', 'PHAJHFJHA']] }))),
      IsAdmin: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      Player: v.pipe(
        v.picklist(['guest', 'owner', 'manager', 'assistant', 'collaborator']),
        v.metadata({ examples: ['guest'] }),
      ),
      PlayerEnd: v.pipe(v.string(), v.metadata({ examples: ['20190601'] })),
    }),
  ),
  response: v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })),
})

export const deleteSpacesSpaceIdPersonsIdInvitationHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P198NFNIAJFAA46'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
})

export const patchSpacesSpaceIdPersonsIdInvitationHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P198NFNIAJFAA46'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  json: v.partial(
    v.object({
      ClientManagement: v.picklist(['no', 'manager', 'adn']),
      EmployeeAccess: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      Folders: v.array(
        v.partial(
          v.object({
            Id: v.pipe(v.string(), v.metadata({ examples: ['PK8481482'] })),
            Right: v.pipe(v.picklist(['read', 'write']), v.metadata({ examples: ['read'] })),
          }),
        ),
      ),
      GroupIds: v.array(v.pipe(v.string(), v.metadata({ examples: [['PJFIA84', 'PHAJHFJHA']] }))),
      IsAdmin: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      Player: v.pipe(
        v.picklist(['guest', 'owner', 'manager', 'assistant', 'collaborator']),
        v.metadata({ examples: ['guest'] }),
      ),
      PlayerEnd: v.pipe(v.string(), v.metadata({ examples: ['20190601'] })),
    }),
  ),
})

export const postSpacesSpaceIdPersonsIdInvitationInvitationIdSendHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['P198NFNIAJFAA46'] })),
    invitationId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  json: v.partial(
    v.object({
      Contact: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
      Message: v.pipe(
        v.string(),
        v.metadata({ examples: ["<p> Bienvenue dans l'espace de l'envtreprise SOCIETE </p>"] }),
      ),
      Signature: v.pipe(v.string(), v.metadata({ examples: ['cordialement'] })),
      Subject: v.pipe(v.string(), v.metadata({ examples: ['invitation sur le coffre'] })),
    }),
  ),
  response: v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })),
})

export const getSpacesSpaceIdPersonsMemberIdFoldersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
    memberId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  response: v.intersect([AccessSchema, FolderSchema]),
})

export const patchSpacesSpaceIdPersonsMemberIdFoldersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
    spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
    memberId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
  }),
  json: v.intersect([
    v.partial(
      v.object({
        Right: v.pipe(v.picklist(['write', 'read', 'none']), v.metadata({ examples: ['write'] })),
      }),
    ),
    v.partial(
      v.object({
        About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
        Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
        Keywords: v.pipe(
          v.array(v.string()),
          v.metadata({ examples: [['paris', 'comptabilité']] }),
        ),
        Level: v.pipe(
          v.picklist(['confidential', 'regular', 'public']),
          v.metadata({ examples: ['confidential'] }),
        ),
      }),
    ),
  ]),
})

export const getSpacesSpaceIdProvidersHandler = defineHandler({
  param: v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
  query: v.partial(v.object({ WithContractingPartner: v.string() })),
  response: v.array(ProviderSchema),
})

export const getSpacesSpaceIdProvidersAllHandler = defineHandler({
  param: v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
  query: v.partial(v.object({ WithContractingPartner: v.string() })),
  response: v.array(ProviderSchema),
})

export const getSpacesSpaceIdSearchHandler = defineHandler({
  param: v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
  query: v.partial(
    v.object({
      Query: v.pipe(v.string(), v.metadata({ examples: ['durand'] })),
      Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
      QueryContext: v.partial(
        v.object({
          Class: v.pipe(
            v.picklist(['Folder', 'Document', 'Message']),
            v.metadata({ examples: ['Folder'] }),
          ),
          Filters: v.partial(
            v.object({
              DocumentClass: v.pipe(v.string(), v.metadata({ examples: ['payslip'] })),
              ExcludedFolders: v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
              IncludedFolders: v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.metadata({ examples: [['POJFA9492']] }))),
              ),
            }),
          ),
        }),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      Count: v.array(
        v.partial(
          v.object({
            Class: v.pipe(
              v.picklist(['Document', 'Message', 'Folder']),
              v.metadata({ examples: ['Folder'] }),
            ),
            Count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [3] })),
          }),
        ),
      ),
      Results: v.array(
        v.partial(
          v.object({
            Class: v.pipe(
              v.picklist(['Document', 'Message', 'Folder']),
              v.metadata({ examples: ['Folder'] }),
            ),
            Extract: v.partial(
              v.object({
                Text: v.pipe(v.string(), v.metadata({ examples: ['le dossier social'] })),
                Where: v.pipe(v.string(), v.metadata({ examples: ['Content'] })),
              }),
            ),
            Id: v.pipe(v.string(), v.metadata({ examples: ['P94901'] })),
            Label: v.pipe(v.string(), v.metadata({ examples: ['Document 1'] })),
            Location: v.array(v.pipe(v.string(), v.metadata({ examples: ['Document 1'] }))),
            Score: v.pipe(v.number(), v.metadata({ examples: [15.5656] })),
            Specific: v.partial(
              v.object({ Extension: v.pipe(v.string(), v.metadata({ examples: ['pdf'] })) }),
            ),
          }),
        ),
      ),
      TotalCount: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [3] })),
    }),
  ),
})

export const getSpacesSpaceIdSocialRegimesHandler = defineHandler({
  param: v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
  query: v.partial(v.object({ WithContractingPartner: v.string() })),
  response: v.array(SocialRegimeSchema),
})

export const getSpacesSpaceIdSocialRegimesAllHandler = defineHandler({
  param: v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
  query: v.partial(v.object({ WithContractingPartner: v.string() })),
  response: v.array(SocialRegimeSchema),
})

export const getSpacesSpaceIdSpacesInvoicingsHandler = defineHandler({
  param: v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
  query: v.partial(
    v.object({ Date: v.pipe(v.string(), v.metadata({ examples: ['20160321,null'] })) }),
  ),
  response: v.array(SpacesInvoicingSchema),
})
