import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const AccessSchema = z
  .object({
    Id: z
      .string()
      .meta({ examples: ['T45IHFA'] })
      .exactOptional(),
    Right: z
      .enum(['write', 'read', 'none'])
      .meta({ examples: ['write'] })
      .exactOptional(),
  })
  .meta({ ref: 'Access' })

export type Access = z.infer<typeof AccessSchema>

export const DocumentSchema = z
  .object({
    Author: z
      .string()
      .meta({ examples: ['Antoine Dupond'] })
      .exactOptional(),
    Class: z.array(z.string().meta({ examples: [['Contract', 'Invoice']] })).exactOptional(),
    Code: z
      .string()
      .meta({ examples: ['COD'] })
      .exactOptional(),
    Comment: z
      .string()
      .meta({ examples: ['my document'] })
      .exactOptional(),
    Date: z
      .string()
      .meta({ examples: ['20161203'] })
      .exactOptional(),
    Extension: z
      .string()
      .meta({ examples: ['pdf'] })
      .exactOptional(),
    FolderDate: z
      .string()
      .meta({ examples: ['20161203020506'] })
      .exactOptional(),
    Id: z
      .string()
      .meta({ examples: ['P45IHFA'] })
      .exactOptional(),
    Title: z
      .string()
      .meta({ examples: ['Facture décembre'] })
      .exactOptional(),
  })
  .meta({ ref: 'Document' })

export type Document = z.infer<typeof DocumentSchema>

export const AccountingSchema = z
  .intersection(
    DocumentSchema,
    z.object({
      Accounting: z
        .object({
          AccountedOn: z
            .string()
            .meta({ examples: ['20181202'] })
            .exactOptional(),
          Workbook: z
            .enum([
              'customer',
              'provider',
              'bank',
              'cashWoucher',
              'fiscal',
              'insurance',
              'social',
              'other',
              'permanent',
            ])
            .meta({ examples: ['fiscal'] })
            .exactOptional(),
          YearMonth: z
            .string()
            .meta({ examples: [201802] })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'Accounting' })

export type Accounting = z.infer<typeof AccountingSchema>

export const FolderSchema = z
  .object({
    About: z
      .string()
      .meta({ examples: ['<b> Mon premier dossier </b>'] })
      .exactOptional(),
    ArchivalDate: z
      .string()
      .meta({ examples: ['20160203'] })
      .exactOptional(),
    Class: z
      .string()
      .meta({ examples: ['social'] })
      .exactOptional(),
    Home: z
      .boolean()
      .meta({ examples: ['yes'] })
      .exactOptional(),
    Id: z
      .string()
      .meta({ examples: ['T45IHFA'] })
      .exactOptional(),
    Keywords: z
      .array(z.string())
      .meta({ examples: [['paris', 'comptabilité']] })
      .exactOptional(),
    Level: z
      .enum(['confidential', 'regular', 'public'])
      .meta({ examples: ['confidential'] })
      .exactOptional(),
    ModificationDate: z
      .string()
      .meta({ examples: ['20190325125042'] })
      .exactOptional(),
    Name: z
      .string()
      .meta({ examples: ['Dupond'] })
      .exactOptional(),
    Parent: z
      .string()
      .meta({ examples: ['TIOPHNA'] })
      .exactOptional(),
  })
  .meta({ ref: 'Folder' })

export type Folder = z.infer<typeof FolderSchema>

export const AccountingYearSchema = z
  .intersection(
    FolderSchema,
    z.object({
      Comment: z
        .string()
        .meta({ examples: ['ogm of the company'] })
        .exactOptional(),
      End: z
        .string()
        .meta({ examples: ['20181231'] })
        .exactOptional(),
      NetIncome: z
        .number()
        .meta({ examples: [52634.36] })
        .exactOptional(),
      NetPosition: z
        .number()
        .meta({ examples: [14580.36] })
        .exactOptional(),
      Start: z
        .string()
        .meta({ examples: ['20171231'] })
        .exactOptional(),
      Tax: z
        .number()
        .meta({ examples: [45698.36] })
        .exactOptional(),
      TaxableIncome: z
        .number()
        .meta({ examples: [869523.36] })
        .exactOptional(),
      Turnover: z
        .number()
        .meta({ examples: [1025.36] })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'AccountingYear' })

export type AccountingYear = z.infer<typeof AccountingYearSchema>

export const ContractSchema = z
  .intersection(
    FolderSchema,
    z.object({
      Comment: z
        .string()
        .meta({ examples: ['pieces company'] })
        .exactOptional(),
      End: z
        .string()
        .meta({ examples: ['20190101'] })
        .exactOptional(),
      Start: z
        .string()
        .meta({ examples: ['20180630'] })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'Contract' })

export type Contract = z.infer<typeof ContractSchema>

export const BankSchema = z
  .intersection(
    ContractSchema,
    z.object({
      ContractReference: z
        .string()
        .meta({ examples: ['13587449420F'] })
        .exactOptional(),
      Designation: z
        .string()
        .meta({ examples: ['banque prêt entreprise'] })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'Bank' })

export type Bank = z.infer<typeof BankSchema>

export const BankStatementSchema = z
  .intersection(
    DocumentSchema,
    z.object({
      AccountedOn: z
        .string()
        .meta({ examples: [20201231] })
        .exactOptional(),
      Balance: z
        .number()
        .meta({ examples: [1352.63] })
        .exactOptional(),
      Number: z
        .number()
        .meta({ examples: ['10015848'] })
        .exactOptional(),
      StatementDate: z
        .string()
        .meta({ examples: ['20160801'] })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'BankStatement' })

export type BankStatement = z.infer<typeof BankStatementSchema>

export const BusinessGroupSchema = z
  .object({
    Id: z
      .string()
      .meta({ examples: ['P45IHFA'] })
      .exactOptional(),
    ModificationDate: z
      .string()
      .meta({ examples: ['20190325125042'] })
      .exactOptional(),
    Name: z
      .string()
      .meta({ examples: ['Client Durand'] })
      .exactOptional(),
  })
  .meta({ ref: 'BusinessGroup' })

export type BusinessGroup = z.infer<typeof BusinessGroupSchema>

export const CallForDocumentSchema = z
  .object({
    Categories: z
      .array(z.string())
      .meta({ examples: [['ID', 'Invoices']] })
      .exactOptional(),
    ClientManagement: z.enum(['no', 'manager', 'adn']).exactOptional(),
    Comment: z
      .string()
      .meta({ examples: ['first invitation'] })
      .exactOptional(),
    Contact: z
      .string()
      .meta({ examples: ['Dupond'] })
      .exactOptional(),
    IsAdmin: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    Message: z
      .string()
      .meta({ examples: ["<p> Bienvenue dans l'espace de l'entreprise SOCIETE </p>"] })
      .exactOptional(),
    Player: z
      .enum(['guest', 'owner', 'manager', 'assistant', 'collaborator'])
      .meta({ examples: ['guest'] })
      .exactOptional(),
    PlayerEnd: z
      .string()
      .meta({ examples: ['20190601'] })
      .exactOptional(),
    Signature: z
      .string()
      .meta({ examples: ['cordialement'] })
      .exactOptional(),
    Subject: z
      .string()
      .meta({ examples: ['invitation sur le coffre'] })
      .exactOptional(),
  })
  .meta({ ref: 'CallForDocument' })

export type CallForDocument = z.infer<typeof CallForDocumentSchema>

export const CollectiveDecisionSchema = z
  .intersection(
    FolderSchema,
    z.object({
      Comment: z
        .string()
        .meta({ examples: ['ogm of the company'] })
        .exactOptional(),
      Date: z
        .string()
        .meta({ examples: ['20180202'] })
        .exactOptional(),
      DividendDistributions: z
        .number()
        .meta({ examples: [1025.36] })
        .exactOptional(),
      DividendDistributionsDate: z
        .string()
        .meta({ examples: ['20180203'] })
        .exactOptional(),
      Event: z
        .enum([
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
        ])
        .meta({ examples: ['EGM'] })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'CollectiveDecision' })

export type CollectiveDecision = z.infer<typeof CollectiveDecisionSchema>

export const LegalEntitySchema = z
  .object({
    ArchivalDate: z
      .string()
      .meta({ examples: ['20160203'] })
      .exactOptional(),
    Comment: z
      .string()
      .meta({ examples: ['my brother'] })
      .exactOptional(),
    Id: z
      .string()
      .meta({ examples: ['T45IHFA'] })
      .exactOptional(),
    ModificationDate: z
      .string()
      .meta({ examples: ['20190325125042'] })
      .exactOptional(),
    Name: z
      .string()
      .meta({ examples: ['Dupond'] })
      .exactOptional(),
  })
  .meta({ ref: 'LegalEntity' })

export type LegalEntity = z.infer<typeof LegalEntitySchema>

export const CompanyEntitySchema = z
  .intersection(
    LegalEntitySchema,
    z.object({
      ApeCode: z
        .string()
        .meta({ examples: ['420F'] })
        .exactOptional(),
      LegalName: z
        .string()
        .meta({ examples: ['Mon entreprise Dupond'] })
        .exactOptional(),
      LegalStatut: z
        .string()
        .meta({ examples: ['SAS'] })
        .exactOptional(),
      RegistrationNumber: z
        .string()
        .meta({ examples: ['236542158'] })
        .exactOptional(),
      Type: z
        .string()
        .meta({ examples: ['EPT'] })
        .exactOptional(),
      VatNumber: z
        .string()
        .meta({ examples: ['46546847864'] })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'CompanyEntity' })

export type CompanyEntity = z.infer<typeof CompanyEntitySchema>

export const ContractualRelationshipSchema = z
  .intersection(
    ContractSchema,
    z.object({
      ContractReference: z
        .string()
        .meta({ examples: ['13587449420F'] })
        .exactOptional(),
      Designation: z
        .string()
        .meta({ examples: ['autre contrat'] })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'Contractual-Relationship' })

export type ContractualRelationship = z.infer<typeof ContractualRelationshipSchema>

export const ContractualDocumentSchema = z
  .intersection(
    DocumentSchema,
    z.object({
      Amount: z
        .string()
        .meta({ examples: ['1001.36'] })
        .exactOptional(),
      Designation: z
        .string()
        .meta({ examples: ['contrat client'] })
        .exactOptional(),
      Reference: z
        .string()
        .meta({ examples: ['151465AFHIA'] })
        .exactOptional(),
      StartDate: z
        .string()
        .meta({ examples: ['20181128'] })
        .exactOptional(),
      Type: z
        .enum([
          'contract',
          'engagement-letter',
          'amendment',
          'purchase-order',
          'delivery-order',
          'quotation',
          'other',
        ])
        .meta({ examples: ['quotation'] })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'ContractualDocument' })

export type ContractualDocument = z.infer<typeof ContractualDocumentSchema>

export const CorporateTaxDeclarationSchema = z
  .intersection(
    DocumentSchema,
    z.object({
      Amount: z
        .float32()
        .meta({ examples: [132.63] })
        .exactOptional(),
      DeclarationDate: z
        .string()
        .meta({ examples: ['20160801'] })
        .exactOptional(),
      Order: z
        .enum(['1st advance', '2nd advance', '3rd advance', '4th advance', 'regularization'])
        .meta({ examples: ['1st advance'] })
        .exactOptional(),
      Rate: z
        .float32()
        .meta({ examples: [10.63] })
        .exactOptional(),
      TaxBase: z
        .float32()
        .meta({ examples: [123.36] })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'CorporateTaxDeclaration' })

export type CorporateTaxDeclaration = z.infer<typeof CorporateTaxDeclarationSchema>

export const CustomerSchema = z
  .intersection(
    ContractSchema,
    z.object({
      CustomerNumber: z
        .string()
        .meta({ examples: ['13587449420F'] })
        .exactOptional(),
      Designation: z
        .string()
        .meta({ examples: ['client pièces détachées'] })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'Customer' })

export type Customer = z.infer<typeof CustomerSchema>

export const EmployeeSchema = z
  .intersection(
    ContractSchema,
    z.object({
      ContractType: z
        .string()
        .meta({ examples: ['01'] })
        .exactOptional(),
      EmployeeNumber: z
        .string()
        .meta({ examples: ['13587FAZCD420F'] })
        .exactOptional(),
      Function: z
        .string()
        .meta({ examples: ['commercial'] })
        .exactOptional(),
      PostalMail: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
      SSNumber: z
        .string()
        .meta({ examples: ['1542012365985215'] })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'Employee' })

export type Employee = z.infer<typeof EmployeeSchema>

export const EmployerSchema = z
  .intersection(
    ContractSchema,
    z.object({
      EmployeeNumber: z
        .string()
        .meta({ examples: ['13587FAZCD420F'] })
        .exactOptional(),
      Function: z
        .string()
        .meta({ examples: ['commercial'] })
        .exactOptional(),
      SSNumber: z
        .string()
        .meta({ examples: ['1542012365985215'] })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'Employer' })

export type Employer = z.infer<typeof EmployerSchema>

export const ExchangeSchema = FolderSchema

export type Exchange = z.infer<typeof ExchangeSchema>

export const ExpenseProofSchema = z
  .intersection(
    DocumentSchema,
    z.object({
      Account: z
        .enum(['CAB', 'IKM', 'PRK', 'TXI', 'VOY', 'PTT', 'FHR', 'DIV', 'RES'])
        .meta({ examples: ['CAB'] })
        .exactOptional(),
      ArchivalDate: z
        .string()
        .meta({ examples: [20211231] })
        .exactOptional(),
      ExpenseDate: z
        .string()
        .meta({ examples: ['20200202'] })
        .exactOptional(),
      InclVAT: z
        .number()
        .meta({ examples: [1000] })
        .exactOptional(),
      Provider: z
        .string()
        .meta({ examples: ['G7'] })
        .exactOptional(),
      Reason: z
        .string()
        .meta({ examples: ['taxi'] })
        .exactOptional(),
      Status: z
        .enum(['R', 'V', 'W'])
        .meta({ examples: ['R'] })
        .exactOptional(),
      VAT: z
        .number()
        .meta({ examples: [19.5] })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'ExpenseProof' })

export type ExpenseProof = z.infer<typeof ExpenseProofSchema>

export const ExpenseReportSchema = z
  .intersection(
    DocumentSchema,
    z.object({
      BeforeVAT: z
        .number()
        .meta({ examples: [1000] })
        .exactOptional(),
      ExpenseDate: z
        .string()
        .meta({ examples: ['20200202'] })
        .exactOptional(),
      InclVAT: z
        .number()
        .meta({ examples: [1200] })
        .exactOptional(),
      ProcessingDate: z
        .string()
        .meta({ examples: ['20200203'] })
        .exactOptional(),
      VAT: z
        .number()
        .meta({ examples: [19.5] })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'ExpenseReport' })

export type ExpenseReport = z.infer<typeof ExpenseReportSchema>

export const FollowUpSchema = z
  .intersection(
    FolderSchema,
    z.object({
      ClientManagement: z.enum(['manager', 'adn', 'null']).exactOptional(),
      Invitation: z
        .object({
          Comment: z
            .string()
            .meta({ examples: ['salarié invité'] })
            .exactOptional(),
          PlayerEnd: z
            .string()
            .meta({ examples: ['20190203'] })
            .exactOptional(),
          Status: z
            .union([
              z.literal(null),
              z.literal('on'),
              z.literal('refused'),
              z.literal('accepted'),
              z.literal('finished'),
              z.literal('expired'),
              z.literal('waiting for validation'),
            ])
            .meta({ examples: ['accepted'] })
            .exactOptional(),
        })
        .exactOptional(),
      Player: z
        .enum(['guest', 'manager', 'collaborator', 'owner', 'assistant'])
        .meta({ examples: ['manager'] })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'FollowUp' })

export type FollowUp = z.infer<typeof FollowUpSchema>

export const GroupSchema = z
  .object({
    EndDate: z
      .string()
      .meta({ examples: ['20160203'] })
      .exactOptional(),
    Id: z
      .string()
      .meta({ examples: ['T45IHFA'] })
      .exactOptional(),
    Name: z
      .string()
      .meta({ examples: ['RH'] })
      .exactOptional(),
  })
  .meta({ ref: 'Group' })

export type Group = z.infer<typeof GroupSchema>

export const GuestInSpaceSchema = z
  .object({
    ClientManagement: z.enum(['no', 'manager', 'adn']).exactOptional(),
    Comment: z
      .string()
      .meta({ examples: ['first invitation'] })
      .exactOptional(),
    Contact: z
      .string()
      .meta({ examples: ['Dupond'] })
      .exactOptional(),
    Folders: z
      .array(
        z.object({
          Id: z
            .string()
            .meta({ examples: ['PK8481482'] })
            .exactOptional(),
          Right: z
            .enum(['read', 'write'])
            .meta({ examples: ['read'] })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    GroupIds: z.array(z.string().meta({ examples: [['PJFIA84', 'PHAJHFJHA']] })).exactOptional(),
    IsAdmin: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    MemberId: z
      .string()
      .meta({ examples: ['PAIHIHFA79TFA'] })
      .exactOptional(),
    Message: z
      .string()
      .meta({ examples: ["<p> Bienvenue dans l'espace de l'entreprise SOCIETE </p>"] })
      .exactOptional(),
    Player: z
      .enum(['guest', 'owner', 'manager', 'assistant', 'collaborator'])
      .meta({ examples: ['guest'] })
      .exactOptional(),
    PlayerEnd: z
      .string()
      .meta({ examples: ['20190601'] })
      .exactOptional(),
    Signature: z
      .string()
      .meta({ examples: ['cordialement'] })
      .exactOptional(),
    Subject: z
      .string()
      .meta({ examples: ['invitation sur le coffre'] })
      .exactOptional(),
  })
  .meta({ ref: 'GuestInSpace' })

export type GuestInSpace = z.infer<typeof GuestInSpaceSchema>

export const InsuranceSchema = z
  .intersection(
    ContractSchema,
    z.object({
      CustomerNumber: z
        .string()
        .meta({ examples: ['13587449420F'] })
        .exactOptional(),
      Designation: z
        .string()
        .meta({ examples: ['assurance civile'] })
        .exactOptional(),
      PolicyNumber: z
        .string()
        .meta({ examples: ['13587449420F'] })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'Insurance' })

export type Insurance = z.infer<typeof InsuranceSchema>

export const InvitationSchema = z
  .object({
    ClientManagement: z.enum(['no', 'manager', 'adn']).exactOptional(),
    CodeMethod: z
      .xor([
        z.object({
          Code: z
            .string()
            .meta({ examples: ['1234'] })
            .exactOptional(),
          Type: z.literal('manual').exactOptional(),
        }),
        z.object({ Month: z.string().exactOptional(), Type: z.literal('payslip').exactOptional() }),
        z.object({ Type: z.literal('SMS').exactOptional() }),
      ])
      .exactOptional(),
    EmployeeAccess: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    Folders: z
      .array(
        z.object({
          Id: z
            .string()
            .meta({ examples: ['PK8481482'] })
            .exactOptional(),
          Name: z
            .string()
            .meta({ examples: ['Social'] })
            .exactOptional(),
          Right: z
            .enum(['read', 'write'])
            .meta({ examples: ['read'] })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    GroupIds: z.array(z.string().meta({ examples: [['PJFIA84', 'PHAJHFJHA']] })).exactOptional(),
    Groups: z
      .array(
        z.object({
          EndDate: z
            .string()
            .meta({ examples: ['20230202'] })
            .exactOptional(),
          Id: z
            .string()
            .meta({ examples: ['PK8481482'] })
            .exactOptional(),
          Name: z
            .string()
            .meta({ examples: ['Mon Groupe'] })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    IsAdmin: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    LinkMethod: z
      .object({
        Type: z
          .enum(['Postal', 'Email'])
          .meta({ examples: ['Postal'] })
          .exactOptional(),
      })
      .exactOptional(),
    Player: z
      .enum(['guest', 'owner', 'manager', 'assistant', 'collaborator'])
      .meta({ examples: ['guest'] })
      .exactOptional(),
    PlayerEnd: z
      .string()
      .meta({ examples: ['20190601'] })
      .exactOptional(),
    Status: z
      .enum([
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
      ])
      .meta({ examples: ['accepted'] })
      .exactOptional(),
  })
  .meta({ ref: 'Invitation' })

export type Invitation = z.infer<typeof InvitationSchema>

export const InvitationPersonSchema = z
  .object({
    PersonId: z
      .string()
      .meta({ examples: ['PAIHIHFA79TFA'] })
      .exactOptional(),
  })
  .meta({ ref: 'InvitationPerson' })

export type InvitationPerson = z.infer<typeof InvitationPersonSchema>

export const InvoiceSchema = z
  .intersection(
    DocumentSchema,
    z.object({
      AccountedOn: z
        .string()
        .meta({ examples: [20201231] })
        .exactOptional(),
      BeforeVAT: z
        .number()
        .meta({ examples: [1000] })
        .exactOptional(),
      DueDate: z
        .string()
        .meta({ examples: [20190130] })
        .exactOptional(),
      InclVAT: z
        .number()
        .meta({ examples: [1200] })
        .exactOptional(),
      InvoiceDate: z
        .string()
        .meta({ examples: ['20200202'] })
        .exactOptional(),
      Number: z
        .string()
        .meta({ examples: ['036459879874'] })
        .exactOptional(),
      PaymentDate: z
        .string()
        .meta({ examples: [20190131] })
        .exactOptional(),
      Type: z
        .enum([
          'commercial-invoice',
          'credit-note',
          'amending-invoice',
          'self-billing',
          'credit-self-billing',
          'down-payment-invoice',
          'informations-invoice',
        ])
        .meta({ examples: ['commercial-invoice'] })
        .exactOptional(),
      VAT: z
        .number()
        .meta({ examples: [19.5] })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'Invoice' })

export type Invoice = z.infer<typeof InvoiceSchema>

export const LegalSchema = z
  .object({
    IdentificationNumber: z
      .string()
      .meta({ examples: ['548'] })
      .exactOptional(),
    RegistrationDate: z
      .string()
      .meta({ examples: ['20190325'] })
      .exactOptional(),
    RegistrationNumber: z
      .string()
      .meta({ examples: ['123456'] })
      .exactOptional(),
    VATNumber: z
      .string()
      .meta({ examples: ['123'] })
      .exactOptional(),
  })
  .meta({ ref: 'Legal' })

export type Legal = z.infer<typeof LegalSchema>

export const LoanSchema = z
  .intersection(
    ContractSchema,
    z.object({
      Amount: z
        .float32()
        .meta({ examples: [1000] })
        .exactOptional(),
      Category: z
        .enum([
          'debt spreading',
          'bank loan',
          'current account',
          'overdraft agreement',
          'leasing',
          'obligation',
        ])
        .meta({ examples: ['debt spreading'] })
        .exactOptional(),
      Designation: z
        .string()
        .meta({ examples: ['emprunt entreprise'] })
        .exactOptional(),
      DueAmount: z
        .float32()
        .meta({ examples: [1000.6] })
        .exactOptional(),
      MonthsNumber: z
        .number()
        .meta({ examples: [12] })
        .exactOptional(),
      Rate: z
        .float32()
        .meta({ examples: [2.5] })
        .exactOptional(),
      TotalCost: z
        .float32()
        .meta({ examples: [10200] })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'Loan' })

export type Loan = z.infer<typeof LoanSchema>

export const MessageSchema = z
  .object({
    Author: z
      .string()
      .meta({ examples: ['PKPOFJA7655TFA'] })
      .exactOptional(),
    Id: z
      .string()
      .meta({ examples: ['T45IHFA'] })
      .exactOptional(),
    Level: z
      .enum(['confidential', 'regular'])
      .meta({ examples: ['confidential'] })
      .exactOptional(),
    MessageDate: z
      .string()
      .meta({ examples: ['20160203'] })
      .exactOptional(),
    ModificationAuthor: z
      .string()
      .meta({ examples: ['P8Y80FAVUV24'] })
      .exactOptional(),
    ModificationDate: z
      .string()
      .meta({ examples: ['20190325125042'] })
      .exactOptional(),
    Text: z
      .string()
      .meta({ examples: ['<p> hello world </p>'] })
      .exactOptional(),
  })
  .meta({ ref: 'Message' })

export type Message = z.infer<typeof MessageSchema>

export const ModifyCollectSchema = z
  .object({
    Categories: z.array(z.string().meta({ examples: [['ID', 'Invoices']] })).exactOptional(),
    ClientManagement: z.enum(['no', 'manager', 'adn']).exactOptional(),
    IsAdmin: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    Player: z
      .enum(['guest', 'owner', 'manager', 'assistant', 'collaborator'])
      .meta({ examples: ['guest'] })
      .exactOptional(),
    PlayerEnd: z
      .string()
      .meta({ examples: ['20190601'] })
      .exactOptional(),
  })
  .meta({ ref: 'ModifyCollect' })

export type ModifyCollect = z.infer<typeof ModifyCollectSchema>

export const ModifyInvitationSchema = z
  .object({
    ClientManagement: z.enum(['no', 'manager', 'adn']).exactOptional(),
    Folders: z
      .array(
        z.object({
          Id: z
            .string()
            .meta({ examples: ['PK8481482'] })
            .exactOptional(),
          Right: z
            .enum(['read', 'write'])
            .meta({ examples: ['read'] })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    GroupIds: z.array(z.string().meta({ examples: [['PJFIA84', 'PHAJHFJHA']] })).exactOptional(),
    IsAdmin: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    Player: z
      .enum(['guest', 'owner', 'manager', 'assistant', 'collaborator'])
      .meta({ examples: ['guest'] })
      .exactOptional(),
    PlayerEnd: z
      .string()
      .meta({ examples: ['20190601'] })
      .exactOptional(),
  })
  .meta({ ref: 'ModifyInvitation' })

export type ModifyInvitation = z.infer<typeof ModifyInvitationSchema>

export const OtherTaxSchema = z
  .intersection(
    DocumentSchema,
    z.object({
      Amount: z
        .float32()
        .meta({ examples: [132.63] })
        .exactOptional(),
      DeclarationDate: z
        .string()
        .meta({ examples: ['20160801'] })
        .exactOptional(),
      Reference: z
        .string()
        .meta({ examples: ['décla CFE'] })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'OtherTax' })

export type OtherTax = z.infer<typeof OtherTaxSchema>

export const PasswordSchema = z
  .object({
    Comment: z
      .string()
      .meta({ examples: ['mon compte google'] })
      .exactOptional(),
    Designation: z
      .string()
      .meta({ examples: ['compte google'] })
      .exactOptional(),
    Ident: z
      .string()
      .meta({ examples: ['test'] })
      .exactOptional(),
    Link: z
      .string()
      .meta({ examples: ['https://www.google.fr'] })
      .exactOptional(),
    Password: z
      .string()
      .meta({ examples: ['azerty'] })
      .exactOptional(),
  })
  .meta({ ref: 'Password' })

export type Password = z.infer<typeof PasswordSchema>

export const PaySlipSchema = z
  .intersection(
    DocumentSchema,
    z.object({
      Begin: z
        .string()
        .meta({ examples: ['20160801'] })
        .exactOptional(),
      EmployeeContributions: z
        .float32()
        .meta({ examples: [2000.5] })
        .exactOptional(),
      EmployerContributions: z
        .float32()
        .meta({ examples: [400.5] })
        .exactOptional(),
      End: z
        .string()
        .meta({ examples: ['20160831'] })
        .exactOptional(),
      FixedGrossAmount: z
        .float32()
        .meta({ examples: [1352.63] })
        .exactOptional(),
      NetAmount: z
        .float32()
        .meta({ examples: [1005.63] })
        .exactOptional(),
      TotalGrossAmount: z
        .float32()
        .meta({ examples: [1548.63] })
        .exactOptional(),
      Vacation: z
        .float32()
        .meta({ examples: [20.5] })
        .exactOptional(),
      VariableGrossAmount: z
        .float32()
        .meta({ examples: [132.63] })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'PaySlip' })

export type PaySlip = z.infer<typeof PaySlipSchema>

export const PayrollSchema = z
  .intersection(
    DocumentSchema,
    z.object({
      Begin: z
        .string()
        .meta({ examples: ['20160801'] })
        .exactOptional(),
      EmployeeContributions: z
        .float32()
        .meta({ examples: [1352.63] })
        .exactOptional(),
      EmployerContributions: z
        .float32()
        .meta({ examples: [132.63] })
        .exactOptional(),
      End: z
        .string()
        .meta({ examples: ['20160831'] })
        .exactOptional(),
      NetAmount: z
        .float32()
        .meta({ examples: [1005.63] })
        .exactOptional(),
      TotalGrossAmount: z
        .float32()
        .meta({ examples: [1548.63] })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'Payroll' })

export type Payroll = z.infer<typeof PayrollSchema>

export const PersonSchema = z
  .intersection(
    LegalEntitySchema,
    z.object({
      Address: z
        .object({
          City: z
            .string()
            .meta({ examples: ['Paris'] })
            .exactOptional(),
          Complement: z
            .string()
            .meta({ examples: ['batiment A'] })
            .exactOptional(),
          Country: z
            .string()
            .meta({ examples: ['France'] })
            .exactOptional(),
          Street: z
            .string()
            .meta({ examples: ['2, rue du chateau'] })
            .exactOptional(),
          ZipCode: z
            .string()
            .meta({ examples: ['75001'] })
            .exactOptional(),
        })
        .exactOptional(),
      Birth: z
        .object({
          Date: z
            .int()
            .meta({ examples: [19671231] })
            .exactOptional(),
          Place: z
            .string()
            .meta({ examples: ['Lille'] })
            .exactOptional(),
        })
        .exactOptional(),
      Email: z
        .string()
        .meta({ examples: ['bertrand@monmail.com'] })
        .exactOptional(),
      FirstName: z
        .string()
        .meta({ examples: ['Bertrand'] })
        .exactOptional(),
      Function: z
        .array(z.string())
        .meta({ examples: [['employee', 'provider']] })
        .exactOptional(),
      MemberId: z
        .string()
        .meta({ examples: ['P1A6FD090A'] })
        .exactOptional(),
      Mobile: z
        .string()
        .meta({ examples: ['+33606060606'] })
        .exactOptional(),
      Sex: z
        .enum(['male', 'female'])
        .meta({ examples: ['male'] })
        .exactOptional(),
      Validated: z
        .enum(['true', 'false'])
        .meta({ examples: ['true'] })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'Person' })

export type Person = z.infer<typeof PersonSchema>

export const PortfolioSchema = z
  .intersection(
    FolderSchema,
    z.object({
      Designation: z
        .string()
        .meta({ examples: ['My Portfolio'] })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'Portfolio' })

export type Portfolio = z.infer<typeof PortfolioSchema>

export const ProfessionalPropertiesSchema = z
  .intersection(
    FolderSchema,
    z.object({
      Comment: z
        .string()
        .meta({ examples: ['Peugeot Lyon'] })
        .exactOptional(),
      DateIn: z
        .string()
        .meta({ examples: ['20201802'] })
        .exactOptional(),
      DateOut: z
        .string()
        .meta({ examples: ['20201802'] })
        .exactOptional(),
      Designation: z
        .string()
        .meta({ examples: ['peugeot siège'] })
        .exactOptional(),
      Value: z
        .number()
        .meta({ examples: [1500.23] })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'ProfessionalProperties' })

export type ProfessionalProperties = z.infer<typeof ProfessionalPropertiesSchema>

export const ProfessionalVehicleSchema = z
  .intersection(
    ProfessionalPropertiesSchema,
    z.object({
      Brand: z
        .string()
        .meta({ examples: ['Renault'] })
        .exactOptional(),
      CompanyTax: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
      Model: z
        .string()
        .meta({ examples: ['Clio'] })
        .exactOptional(),
      RegistrationDate: z
        .string()
        .meta({ examples: ['20181231'] })
        .exactOptional(),
      RegistrationNumber: z
        .string()
        .meta({ examples: ['AA001AA'] })
        .exactOptional(),
      Type: z
        .string()
        .meta({ examples: ['car'] })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'ProfessionalVehicle' })

export type ProfessionalVehicle = z.infer<typeof ProfessionalVehicleSchema>

export const ProviderSchema = z
  .intersection(
    ContractSchema,
    z.object({
      About: z
        .string()
        .meta({ examples: ['<b> Mon premier fournisseur </b>'] })
        .exactOptional(),
      Designation: z
        .string()
        .meta({ examples: ['fournisseur pièces détachées'] })
        .exactOptional(),
      ProviderNumber: z
        .string()
        .meta({ examples: ['13587449420F'] })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'Provider' })

export type Provider = z.infer<typeof ProviderSchema>

export const SectionSchema = z
  .object({
    Keywords: z.array(z.string().meta({ examples: [['paris', 'comptabilité']] })).exactOptional(),
    Name: z
      .string()
      .meta({ examples: ['Journal'] })
      .exactOptional(),
    State: z
      .enum(['folded', 'unfolded', 'hidden'])
      .meta({ examples: ['folded'] })
      .exactOptional(),
    Type: z
      .enum([
        'about',
        'notes',
        'documents',
        'tasks',
        'codes',
        'subfolders',
        'contacts',
        'any other specific type',
      ])
      .meta({ examples: ['notes'] })
      .exactOptional(),
  })
  .meta({ ref: 'Section' })

export type Section = z.infer<typeof SectionSchema>

export const SessionSchema = z
  .object({
    MemberId: z
      .string()
      .meta({ examples: ['PIFIAJHNFA972BUBF'] })
      .exactOptional(),
    Scope: z
      .string()
      .meta({ examples: ['collaborator'] })
      .exactOptional(),
  })
  .meta({ ref: 'Session' })

export type Session = z.infer<typeof SessionSchema>

export const SocialContractSchema = z
  .intersection(
    DocumentSchema,
    z.object({
      ContractDate: z
        .string()
        .meta({ examples: ['20190202'] })
        .exactOptional(),
      ContractDuration: z
        .string()
        .meta({ examples: ['6 mois'] })
        .exactOptional(),
      ContractualChange: z
        .string()
        .meta({ examples: ['augmentation'] })
        .exactOptional(),
      Position: z
        .string()
        .meta({ examples: ['cadre'] })
        .exactOptional(),
      WageDevelopments: z
        .float32()
        .meta({ examples: [1548.63] })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'SocialContract' })

export type SocialContract = z.infer<typeof SocialContractSchema>

export const SocialDeclarationSchema = z
  .intersection(
    DocumentSchema,
    z.object({
      Amount: z
        .float32()
        .meta({ examples: [132.63] })
        .exactOptional(),
      DeclarationDate: z
        .string()
        .meta({ examples: ['20160801'] })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'SocialDeclaration' })

export type SocialDeclaration = z.infer<typeof SocialDeclarationSchema>

export const SocialRegimeSchema = z
  .intersection(
    ContractSchema,
    z.object({
      About: z
        .string()
        .meta({ examples: ['<b> Mon premier fournisseur </b>'] })
        .exactOptional(),
      Designation: z
        .string()
        .meta({ examples: ['fournisseur pièces détachées'] })
        .exactOptional(),
      Periodicity: z
        .enum(['monthly', 'quarterly', 'half-yearly', 'annual', 'null'])
        .meta({ examples: ['monthly'] })
        .exactOptional(),
      Type: z
        .enum(['mandatory', 'optional', 'null'])
        .meta({ examples: ['mandatory'] })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'SocialRegime' })

export type SocialRegime = z.infer<typeof SocialRegimeSchema>

export const SpaceSchema = z
  .object({
    Id: z
      .string()
      .meta({ examples: ['P12345'] })
      .exactOptional(),
    Logo: z
      .object({
        Content64Encoded: z
          .string()
          .meta({ examples: ['PHNUOAFAFOPFAF'] })
          .exactOptional(),
        Extension: z
          .string()
          .meta({ examples: ['png'] })
          .exactOptional(),
      })
      .exactOptional(),
    ModificationDate: z
      .string()
      .meta({ examples: ['20190325125042'] })
      .exactOptional(),
    Name: z
      .string()
      .meta({ examples: ['Mon Entreprise'] })
      .exactOptional(),
    Type: z
      .enum(['private', 'enterprise', 'company', 'association'])
      .meta({ examples: ['company'] })
      .exactOptional(),
  })
  .meta({ ref: 'Space' })

export type Space = z.infer<typeof SpaceSchema>

export const SpacesInvoicingSchema = z
  .intersection(
    DocumentSchema,
    z.object({
      InvoiceNumber: z
        .string()
        .meta({ examples: ['A123'] })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'SpacesInvoicing' })

export type SpacesInvoicing = z.infer<typeof SpacesInvoicingSchema>

export const TaxContractSchema = z
  .intersection(
    FolderSchema,
    z.object({
      Comment: z
        .string()
        .meta({ examples: ['ogm of the company'] })
        .exactOptional(),
      Designation: z
        .string()
        .meta({ examples: ['année 2019'] })
        .exactOptional(),
      End: z
        .string()
        .meta({ examples: ['20181231'] })
        .exactOptional(),
      Start: z
        .string()
        .meta({ examples: ['20171231'] })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'TaxContract' })

export type TaxContract = z.infer<typeof TaxContractSchema>

export const TriggerSchema = z
  .object({
    Date: z.string().exactOptional(),
    Event: z.enum(['person', 'collect', 'document']).exactOptional(),
  })
  .meta({ ref: 'Trigger' })

export type Trigger = z.infer<typeof TriggerSchema>

export const VATDeclarationSchema = z
  .intersection(
    DocumentSchema,
    z.object({
      Begin: z
        .string()
        .meta({ examples: ['20160801'] })
        .exactOptional(),
      CollectedVAT: z
        .float32()
        .meta({ examples: [1548.63] })
        .exactOptional(),
      CreditVAT: z
        .float32()
        .meta({ examples: [400.5] })
        .exactOptional(),
      DeductibleVAT: z
        .float32()
        .meta({ examples: [20.5] })
        .exactOptional(),
      End: z
        .string()
        .meta({ examples: ['20160831'] })
        .exactOptional(),
      ExemptTurnover: z
        .float32()
        .meta({ examples: [132.63] })
        .exactOptional(),
      Number: z
        .string()
        .meta({ examples: ['153126'] })
        .exactOptional(),
      PayableVAT: z
        .float32()
        .meta({ examples: [2000.5] })
        .exactOptional(),
      TaxableTurnover: z
        .float32()
        .meta({ examples: [1352.63] })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'VATDeclaration' })

export type VATDeclaration = z.infer<typeof VATDeclarationSchema>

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
        z.object({
          About: z
            .string()
            .meta({ examples: ['<b> Mon premier dossier </b>'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['ogm of the company'] })
            .exactOptional(),
          End: z
            .string()
            .meta({ examples: ['20181231'] })
            .exactOptional(),
          Home: z
            .boolean()
            .meta({ examples: ['yes'] })
            .exactOptional(),
          Keywords: z
            .array(z.string())
            .meta({ examples: [['paris', 'comptabilité']] })
            .exactOptional(),
          Level: z
            .enum(['confidential', 'regular', 'public'])
            .meta({ examples: ['confidential'] })
            .exactOptional(),
          NetIncome: z
            .number()
            .meta({ examples: [52634.36] })
            .exactOptional(),
          NetPosition: z
            .number()
            .meta({ examples: [14580.36] })
            .exactOptional(),
          Start: z
            .string()
            .meta({ examples: ['20180101'] })
            .exactOptional(),
          Tax: z
            .number()
            .meta({ examples: [45698.36] })
            .exactOptional(),
          TaxableIncome: z
            .number()
            .meta({ examples: [869523.36] })
            .exactOptional(),
          Turnover: z
            .number()
            .meta({ examples: [1025.36] })
            .exactOptional(),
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
      schema: resolver(
        z.object({
          Logo: z
            .object({
              Content64Encoded: z
                .string()
                .meta({ examples: ['NIFHAZFA07GA='] })
                .exactOptional(),
              Name: z
                .string()
                .meta({ examples: ['toto.png'] })
                .exactOptional(),
            })
            .exactOptional(),
          Name: z
            .string()
            .meta({ examples: ['Mon Entreprise'] })
            .exactOptional(),
          TemplateSpaceId: z
            .string()
            .meta({ examples: ['PKOJOFOFKAOKF'] })
            .exactOptional(),
          Type: z
            .enum(['enterprise', 'company', 'association'])
            .meta({ examples: ['company'] })
            .exactOptional(),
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
      schema: resolver(
        z.object({
          About: z
            .string()
            .meta({ examples: ['<b> Mon premier dossier </b>'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['pieces company'] })
            .exactOptional(),
          ContractReference: z
            .string()
            .meta({ examples: ['13587449420F'] })
            .exactOptional(),
          Designation: z
            .string()
            .meta({ examples: ['client pièces détachées'] })
            .exactOptional(),
          End: z
            .string()
            .meta({ examples: ['20190101'] })
            .exactOptional(),
          Home: z
            .boolean()
            .meta({ examples: ['yes'] })
            .exactOptional(),
          Keywords: z
            .array(z.string())
            .meta({ examples: [['paris', 'comptabilité']] })
            .exactOptional(),
          Level: z
            .enum(['confidential', 'regular', 'public'])
            .meta({ examples: ['confidential'] })
            .exactOptional(),
          Start: z
            .string()
            .meta({ examples: ['20180630'] })
            .exactOptional(),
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
      schema: resolver(
        z.xor([
          z.object({
            Balance: z
              .number()
              .meta({ examples: [1352.63] })
              .exactOptional(),
            DocumentId: z
              .string()
              .meta({ examples: ['PBUFBAUBF1531'] })
              .exactOptional(),
            Number: z
              .number()
              .meta({ examples: ['10015848'] })
              .exactOptional(),
            StatementDate: z
              .string()
              .meta({ examples: ['20160801'] })
              .exactOptional(),
          }),
          z.object({
            Accounting: z
              .object({
                AccountedOn: z
                  .string()
                  .meta({ examples: ['20181202'] })
                  .exactOptional(),
                Workbook: z
                  .enum([
                    'customer',
                    'provider',
                    'bank',
                    'cashWoucher',
                    'fiscal',
                    'insurance',
                    'social',
                    'other',
                    'permanent',
                  ])
                  .meta({ examples: ['fiscal'] })
                  .exactOptional(),
                YearMonth: z
                  .string()
                  .meta({ examples: [201902] })
                  .exactOptional(),
              })
              .exactOptional(),
            Author: z
              .string()
              .meta({ examples: ['Antoine Dupond'] })
              .exactOptional(),
            Balance: z
              .number()
              .meta({ examples: [1352.63] })
              .exactOptional(),
            Code: z
              .string()
              .meta({ examples: ['COD'] })
              .exactOptional(),
            Comment: z
              .string()
              .meta({ examples: ['my document'] })
              .exactOptional(),
            Date: z
              .string()
              .meta({ examples: ['20161203'] })
              .exactOptional(),
            File: z
              .object({
                Content64Encoded: z
                  .string()
                  .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
                  .exactOptional(),
                Name: z
                  .string()
                  .meta({ examples: ['MonDocument.pdf'] })
                  .exactOptional(),
              })
              .exactOptional(),
            Number: z
              .number()
              .meta({ examples: ['10015848'] })
              .exactOptional(),
            StatementDate: z
              .string()
              .meta({ examples: ['20160801'] })
              .exactOptional(),
            Title: z
              .string()
              .meta({ examples: ['Facture décembre'] })
              .exactOptional(),
          }),
        ]),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        z.object({
          Accounting: z
            .object({
              AccountedOn: z
                .string()
                .meta({ examples: ['20181202'] })
                .exactOptional(),
              Workbook: z
                .enum([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ])
                .meta({ examples: ['fiscal'] })
                .exactOptional(),
              YearMonth: z
                .string()
                .meta({ examples: [201902] })
                .exactOptional(),
            })
            .exactOptional(),
          Author: z
            .string()
            .meta({ examples: ['Antoine Dupond'] })
            .exactOptional(),
          Balance: z
            .number()
            .meta({ examples: [1352.63] })
            .exactOptional(),
          Code: z
            .string()
            .meta({ examples: ['COD'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['my document'] })
            .exactOptional(),
          Date: z
            .string()
            .meta({ examples: ['20161203'] })
            .exactOptional(),
          File: z.file().exactOptional(),
          Number: z
            .number()
            .meta({ examples: ['10015848'] })
            .exactOptional(),
          StatementDate: z
            .string()
            .meta({ examples: ['20160801'] })
            .exactOptional(),
          Title: z
            .string()
            .meta({ examples: ['Facture décembre'] })
            .exactOptional(),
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
      schema: resolver(
        z.object({
          Name: z
            .string()
            .meta({ examples: ['Client Durand'] })
            .exactOptional(),
        }),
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
        z.object({
          About: z
            .string()
            .meta({ examples: ['<b> Mon premier dossier </b>'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['ogm of the company'] })
            .exactOptional(),
          Date: z
            .string()
            .meta({ examples: ['20180202'] })
            .exactOptional(),
          DividendDistributions: z
            .number()
            .meta({ examples: [1025.36] })
            .exactOptional(),
          DividendDistributionsDate: z
            .string()
            .meta({ examples: ['20180203'] })
            .exactOptional(),
          Event: z
            .enum([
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
            ])
            .meta({
              description:
                "for space type 'company' enums allowed are  'EGM','CGM','OGM','ConstituentAssembly','SolePartner','OtherEvent','Office','ExecutiveCommittee','Consulting','Board','PartnersMeeting' and for space type 'association' enums allowed are 'EGM','CGM','OGM','Other','Office','ExecutiveCommittee'",
              examples: ['EGM'],
            })
            .exactOptional(),
          Home: z
            .boolean()
            .meta({ examples: ['yes'] })
            .exactOptional(),
          Keywords: z
            .array(z.string())
            .meta({ examples: [['paris', 'comptabilité']] })
            .exactOptional(),
          Level: z
            .enum(['confidential', 'regular', 'public'])
            .meta({ examples: ['confidential'] })
            .exactOptional(),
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
      schema: resolver(
        z.object({
          About: z
            .string()
            .meta({ examples: ['<b> Mon premier dossier </b>'] })
            .exactOptional(),
          ArchivalDate: z
            .string()
            .meta({ examples: ['20160203'] })
            .exactOptional(),
          Home: z
            .boolean()
            .meta({ examples: ['yes'] })
            .exactOptional(),
          Keywords: z
            .array(z.string())
            .meta({ examples: [['paris', 'comptabilité']] })
            .exactOptional(),
          Level: z
            .enum(['confidential', 'regular', 'public'])
            .meta({ examples: ['confidential'] })
            .exactOptional(),
          Name: z
            .string()
            .meta({ examples: ['Dupond'] })
            .exactOptional(),
          Rights: z
            .boolean()
            .meta({ examples: [true] })
            .exactOptional(),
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
      schema: resolver(
        z.object({
          ApeCode: z
            .string()
            .meta({ examples: ['420F'] })
            .exactOptional(),
          ArchivalDate: z
            .string()
            .meta({ examples: ['20160203'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['my brother'] })
            .exactOptional(),
          LegalName: z
            .string()
            .meta({ examples: ['Mon entreprise Dupond'] })
            .exactOptional(),
          LegalStatut: z
            .string()
            .meta({ examples: ['SAS'] })
            .exactOptional(),
          Name: z
            .string()
            .meta({ examples: ['Dupond'] })
            .exactOptional(),
          RegistrationNumber: z
            .string()
            .meta({ examples: ['236542158'] })
            .exactOptional(),
          Type: z
            .string()
            .meta({ examples: ['EPT'] })
            .exactOptional(),
          VatNumber: z
            .string()
            .meta({ examples: ['46546847864'] })
            .exactOptional(),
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
      schema: resolver(
        z.xor([
          z.object({
            Amount: z
              .string()
              .meta({ examples: ['1001.36'] })
              .exactOptional(),
            Designation: z
              .string()
              .meta({ examples: ['contrat client'] })
              .exactOptional(),
            DocumentId: z
              .string()
              .meta({ examples: ['PBUFBAUBF1531'] })
              .exactOptional(),
            Reference: z
              .string()
              .meta({ examples: ['151465AFHIA'] })
              .exactOptional(),
            StartDate: z
              .string()
              .meta({ examples: ['20181128'] })
              .exactOptional(),
            Type: z
              .enum([
                'contract',
                'engagement-letter',
                'amendment',
                'purchase-order',
                'delivery-order',
                'quotation',
                'other',
              ])
              .meta({ examples: ['quotation'] })
              .exactOptional(),
          }),
          z.object({
            Accounting: z
              .object({
                AccountedOn: z
                  .string()
                  .meta({ examples: ['20181202'] })
                  .exactOptional(),
                Workbook: z
                  .enum([
                    'customer',
                    'provider',
                    'bank',
                    'cashWoucher',
                    'fiscal',
                    'insurance',
                    'social',
                    'other',
                    'permanent',
                  ])
                  .meta({ examples: ['fiscal'] })
                  .exactOptional(),
                YearMonth: z
                  .string()
                  .meta({ examples: [201902] })
                  .exactOptional(),
              })
              .exactOptional(),
            Amount: z
              .string()
              .meta({ examples: ['1001.36'] })
              .exactOptional(),
            Author: z
              .string()
              .meta({ examples: ['Antoine Dupond'] })
              .exactOptional(),
            Code: z
              .string()
              .meta({ examples: ['COD'] })
              .exactOptional(),
            Comment: z
              .string()
              .meta({ examples: ['my document'] })
              .exactOptional(),
            Date: z
              .string()
              .meta({ examples: ['20161203'] })
              .exactOptional(),
            Designation: z
              .string()
              .meta({ examples: ['contrat client'] })
              .exactOptional(),
            File: z
              .object({
                Content64Encoded: z
                  .string()
                  .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
                  .exactOptional(),
                Name: z
                  .string()
                  .meta({ examples: ['MonDocument.pdf'] })
                  .exactOptional(),
              })
              .exactOptional(),
            Reference: z
              .string()
              .meta({ examples: ['151465AFHIA'] })
              .exactOptional(),
            StartDate: z
              .string()
              .meta({ examples: ['20181128'] })
              .exactOptional(),
            Title: z
              .string()
              .meta({ examples: ['Facture décembre'] })
              .exactOptional(),
            Type: z
              .enum([
                'contract',
                'engagement-letter',
                'amendment',
                'purchase-order',
                'delivery-order',
                'quotation',
                'other',
              ])
              .meta({ examples: ['quotation'] })
              .exactOptional(),
          }),
        ]),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        z.object({
          Accounting: z
            .object({
              AccountedOn: z
                .string()
                .meta({ examples: ['20181202'] })
                .exactOptional(),
              Workbook: z
                .enum([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ])
                .meta({ examples: ['fiscal'] })
                .exactOptional(),
              YearMonth: z
                .string()
                .meta({ examples: [201902] })
                .exactOptional(),
            })
            .exactOptional(),
          Amount: z
            .string()
            .meta({ examples: ['1001.36'] })
            .exactOptional(),
          Author: z
            .string()
            .meta({ examples: ['Antoine Dupond'] })
            .exactOptional(),
          Code: z
            .string()
            .meta({ examples: ['COD'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['my document'] })
            .exactOptional(),
          Date: z
            .string()
            .meta({ examples: ['20161203'] })
            .exactOptional(),
          Designation: z
            .string()
            .meta({ examples: ['contrat client'] })
            .exactOptional(),
          File: z.file().exactOptional(),
          Reference: z
            .string()
            .meta({ examples: ['151465AFHIA'] })
            .exactOptional(),
          StartDate: z
            .string()
            .meta({ examples: ['20181128'] })
            .exactOptional(),
          Title: z
            .string()
            .meta({ examples: ['Facture décembre'] })
            .exactOptional(),
          Type: z
            .enum([
              'contract',
              'engagement-letter',
              'amendment',
              'purchase-order',
              'delivery-order',
              'quotation',
              'other',
            ])
            .meta({ examples: ['quotation'] })
            .exactOptional(),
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
      schema: resolver(
        z.xor([
          z.object({
            Amount: z
              .float32()
              .meta({ examples: [132.63] })
              .exactOptional(),
            DeclarationDate: z
              .string()
              .meta({ examples: ['20160801'] })
              .exactOptional(),
            DocumentId: z
              .string()
              .meta({ examples: ['PBUFBAUBF1531'] })
              .exactOptional(),
            Order: z
              .enum(['1st advance', '2nd advance', '3rd advance', '4th advance', 'regularization'])
              .meta({ examples: ['1st advance'] })
              .exactOptional(),
            Rate: z
              .float32()
              .meta({ examples: [10.63] })
              .exactOptional(),
            TaxBase: z
              .float32()
              .meta({ examples: [123.36] })
              .exactOptional(),
          }),
          z.object({
            Accounting: z
              .object({
                AccountedOn: z
                  .string()
                  .meta({ examples: ['20181202'] })
                  .exactOptional(),
                Workbook: z
                  .enum([
                    'customer',
                    'provider',
                    'bank',
                    'cashWoucher',
                    'fiscal',
                    'insurance',
                    'social',
                    'other',
                    'permanent',
                  ])
                  .meta({ examples: ['fiscal'] })
                  .exactOptional(),
                YearMonth: z
                  .string()
                  .meta({ examples: [201902] })
                  .exactOptional(),
              })
              .exactOptional(),
            Amount: z
              .float32()
              .meta({ examples: [132.63] })
              .exactOptional(),
            Author: z
              .string()
              .meta({ examples: ['Antoine Dupond'] })
              .exactOptional(),
            Code: z
              .string()
              .meta({ examples: ['COD'] })
              .exactOptional(),
            Comment: z
              .string()
              .meta({ examples: ['my document'] })
              .exactOptional(),
            Date: z
              .string()
              .meta({ examples: ['20161203'] })
              .exactOptional(),
            DeclarationDate: z
              .string()
              .meta({ examples: ['20160801'] })
              .exactOptional(),
            File: z
              .object({
                Content64Encoded: z
                  .string()
                  .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
                  .exactOptional(),
                Name: z
                  .string()
                  .meta({ examples: ['MonDocument.pdf'] })
                  .exactOptional(),
              })
              .exactOptional(),
            Order: z
              .enum(['1st advance', '2nd advance', '3rd advance', '4th advance', 'regularization'])
              .meta({ examples: ['1st advance'] })
              .exactOptional(),
            Rate: z
              .float32()
              .meta({ examples: [10.63] })
              .exactOptional(),
            TaxBase: z
              .float32()
              .meta({ examples: [123.36] })
              .exactOptional(),
            Title: z
              .string()
              .meta({ examples: ['Facture décembre'] })
              .exactOptional(),
          }),
        ]),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        z.object({
          Accounting: z
            .object({
              AccountedOn: z
                .string()
                .meta({ examples: ['20181202'] })
                .exactOptional(),
              Workbook: z
                .enum([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ])
                .meta({ examples: ['fiscal'] })
                .exactOptional(),
              YearMonth: z
                .string()
                .meta({ examples: [201902] })
                .exactOptional(),
            })
            .exactOptional(),
          Amount: z
            .float32()
            .meta({ examples: [132.63] })
            .exactOptional(),
          Author: z
            .string()
            .meta({ examples: ['Antoine Dupond'] })
            .exactOptional(),
          Code: z
            .string()
            .meta({ examples: ['COD'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['my document'] })
            .exactOptional(),
          Date: z
            .string()
            .meta({ examples: ['20161203'] })
            .exactOptional(),
          DeclarationDate: z
            .string()
            .meta({ examples: ['20160801'] })
            .exactOptional(),
          File: z.file().exactOptional(),
          Order: z
            .enum(['1st advance', '2nd advance', '3rd advance', '4th advance', 'regularization'])
            .meta({ examples: ['1st advance'] })
            .exactOptional(),
          Rate: z
            .float32()
            .meta({ examples: [10.63] })
            .exactOptional(),
          TaxBase: z
            .float32()
            .meta({ examples: [123.36] })
            .exactOptional(),
          Title: z
            .string()
            .meta({ examples: ['Facture décembre'] })
            .exactOptional(),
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
      schema: resolver(
        z.object({
          ClientManagement: z.enum(['no', 'manager', 'adn']).exactOptional(),
          EmployeeAccess: z
            .boolean()
            .meta({ examples: [true] })
            .exactOptional(),
          Folders: z
            .array(
              z.object({
                Id: z
                  .string()
                  .meta({ examples: ['PK8481482'] })
                  .exactOptional(),
                Right: z
                  .enum(['read', 'write'])
                  .meta({ examples: ['read'] })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
          GroupIds: z
            .array(z.string().meta({ examples: [['PJFIA84', 'PHAJHFJHA']] }))
            .exactOptional(),
          IsAdmin: z
            .boolean()
            .meta({ examples: [true] })
            .exactOptional(),
          Player: z
            .enum(['guest', 'owner', 'manager', 'assistant', 'collaborator'])
            .meta({ examples: ['guest'] })
            .exactOptional(),
          PlayerEnd: z
            .string()
            .meta({ examples: ['20190601'] })
            .exactOptional(),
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
      schema: resolver(
        z.object({
          About: z
            .string()
            .meta({ examples: ['<b> Mon premier dossier </b>'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['pieces company'] })
            .exactOptional(),
          CustomerNumber: z
            .string()
            .meta({ examples: ['13587449420F'] })
            .exactOptional(),
          Designation: z
            .string()
            .meta({ examples: ['client pièces détachées'] })
            .exactOptional(),
          End: z
            .string()
            .meta({ examples: ['20190101'] })
            .exactOptional(),
          Home: z
            .boolean()
            .meta({ examples: ['yes'] })
            .exactOptional(),
          Keywords: z
            .array(z.string())
            .meta({ examples: [['paris', 'comptabilité']] })
            .exactOptional(),
          Level: z
            .enum(['confidential', 'regular', 'public'])
            .meta({ examples: ['confidential'] })
            .exactOptional(),
          PortfolioId: z
            .string()
            .meta({ examples: ['T1OJFOAZ7449420F'] })
            .exactOptional(),
          Start: z
            .string()
            .meta({ examples: ['20180630'] })
            .exactOptional(),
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
      schema: resolver(
        z.object({
          Address: z
            .object({
              City: z
                .string()
                .meta({ examples: ['Paris'] })
                .exactOptional(),
              Complement: z
                .string()
                .meta({ examples: ['batiment A'] })
                .exactOptional(),
              Country: z
                .string()
                .meta({ examples: ['France'] })
                .exactOptional(),
              Street: z
                .string()
                .meta({ examples: ['2, rue du chateau'] })
                .exactOptional(),
              ZipCode: z
                .string()
                .meta({ examples: ['75001'] })
                .exactOptional(),
            })
            .exactOptional(),
          Designation: z
            .string()
            .meta({ examples: ['Office'] })
            .exactOptional(),
          Email: z.array(z.string().meta({ examples: [['bertrand@monmail.com']] })).exactOptional(),
          Phone: z.array(z.string().meta({ examples: [['+33606060606']] })).exactOptional(),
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
      schema: resolver(
        z.xor([
          z.object({
            DocumentId: z
              .string()
              .meta({ examples: ['PBUFBAUBF1531'] })
              .exactOptional(),
          }),
          z.object({
            Accounting: z
              .object({
                AccountedOn: z
                  .string()
                  .meta({ examples: ['20181202'] })
                  .exactOptional(),
                Workbook: z
                  .enum([
                    'customer',
                    'provider',
                    'bank',
                    'cashWoucher',
                    'fiscal',
                    'insurance',
                    'social',
                    'other',
                    'permanent',
                  ])
                  .meta({ examples: ['fiscal'] })
                  .exactOptional(),
                YearMonth: z
                  .string()
                  .meta({ examples: [201902] })
                  .exactOptional(),
              })
              .exactOptional(),
            Author: z
              .string()
              .meta({ examples: ['Antoine Dupond'] })
              .exactOptional(),
            Code: z
              .string()
              .meta({ examples: ['COD'] })
              .exactOptional(),
            Comment: z
              .string()
              .meta({ examples: ['my document'] })
              .exactOptional(),
            Date: z
              .string()
              .meta({ examples: ['20161203'] })
              .exactOptional(),
            File: z
              .object({
                Content64Encoded: z
                  .string()
                  .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
                  .exactOptional(),
                Name: z
                  .string()
                  .meta({ examples: ['MonDocument.pdf'] })
                  .exactOptional(),
              })
              .exactOptional(),
            Title: z
              .string()
              .meta({ examples: ['Facture décembre'] })
              .exactOptional(),
          }),
        ]),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        z.object({
          Accounting: z
            .object({
              AccountedOn: z
                .string()
                .meta({ examples: ['20181202'] })
                .exactOptional(),
              Workbook: z
                .enum([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ])
                .meta({ examples: ['fiscal'] })
                .exactOptional(),
              YearMonth: z
                .string()
                .meta({ examples: [201902] })
                .exactOptional(),
            })
            .exactOptional(),
          Author: z
            .string()
            .meta({ examples: ['Antoine Dupond'] })
            .exactOptional(),
          Code: z
            .string()
            .meta({ examples: ['COD'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['my document'] })
            .exactOptional(),
          Date: z
            .string()
            .meta({ examples: ['20161203'] })
            .exactOptional(),
          File: z.file().exactOptional(),
          Title: z
            .string()
            .meta({ examples: ['Facture décembre'] })
            .exactOptional(),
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
      schema: resolver(
        z.object({
          Accounting: z
            .object({
              AccountedOn: z
                .string()
                .meta({ examples: ['20181202'] })
                .exactOptional(),
              Workbook: z
                .enum([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ])
                .meta({ examples: ['fiscal'] })
                .exactOptional(),
              YearMonth: z
                .string()
                .meta({ examples: [201902] })
                .exactOptional(),
            })
            .exactOptional(),
          Author: z
            .string()
            .meta({ examples: ['Antoine Dupond'] })
            .exactOptional(),
          Code: z
            .string()
            .meta({ examples: ['COD'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['my document'] })
            .exactOptional(),
          Date: z
            .string()
            .meta({ examples: ['20161203'] })
            .exactOptional(),
          File: z.object({
            Content64Encoded: z
              .string()
              .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
              .exactOptional(),
            Name: z
              .string()
              .meta({ examples: ['Mon Document'] })
              .exactOptional(),
          }),
          Title: z.string().meta({ examples: ['Facture décembre'] }),
        }),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        z.object({
          Accounting: z
            .object({
              AccountedOn: z
                .string()
                .meta({ examples: ['20181202'] })
                .exactOptional(),
              Workbook: z
                .enum([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ])
                .meta({ examples: ['fiscal'] })
                .exactOptional(),
              YearMonth: z
                .string()
                .meta({ examples: [201902] })
                .exactOptional(),
            })
            .exactOptional(),
          Author: z
            .string()
            .meta({ examples: ['Antoine Dupond'] })
            .exactOptional(),
          Code: z
            .string()
            .meta({ examples: ['COD'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['my document'] })
            .exactOptional(),
          Date: z
            .string()
            .meta({ examples: ['20161203'] })
            .exactOptional(),
          File: z.file(),
          Title: z.string().meta({ examples: ['Facture décembre'] }),
        }),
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
        z.object({
          About: z
            .string()
            .meta({ examples: ['<b> Mon premier dossier </b>'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['pieces company'] })
            .exactOptional(),
          ContractType: z
            .string()
            .meta({ examples: ['01'] })
            .exactOptional(),
          EmployeeNumber: z
            .string()
            .meta({ examples: ['13587FAZCD420F'] })
            .exactOptional(),
          End: z
            .string()
            .meta({ examples: ['20190101'] })
            .exactOptional(),
          Function: z
            .string()
            .meta({ examples: ['commercial'] })
            .exactOptional(),
          Home: z
            .boolean()
            .meta({ examples: ['yes'] })
            .exactOptional(),
          Keywords: z
            .array(z.string())
            .meta({ examples: [['paris', 'comptabilité']] })
            .exactOptional(),
          Level: z
            .enum(['confidential', 'regular', 'public'])
            .meta({ examples: ['confidential'] })
            .exactOptional(),
          PostalMail: z
            .boolean()
            .meta({ examples: [true] })
            .exactOptional(),
          SSNumber: z
            .string()
            .meta({ examples: ['1542012365985215'] })
            .exactOptional(),
          Start: z
            .string()
            .meta({ examples: ['20180630'] })
            .exactOptional(),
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
      schema: resolver(
        z.xor([
          z.object({
            Account: z
              .enum(['CAB', 'IKM', 'PRK', 'TXI', 'VOY', 'PTT', 'FHR', 'DIV', 'RES'])
              .meta({ examples: ['CAB'] })
              .exactOptional(),
            ArchivalDate: z
              .string()
              .meta({ examples: [20211231] })
              .exactOptional(),
            BeforeVAT: z
              .number()
              .meta({ examples: [1000] })
              .exactOptional(),
            DocumentId: z
              .string()
              .meta({ examples: ['PBUFBAUBF1531'] })
              .exactOptional(),
            ExpenseDate: z
              .string()
              .meta({ examples: ['20200202'] })
              .exactOptional(),
            ExpenseReportId: z
              .string()
              .meta({ examples: ['PFOIAHF874984'] })
              .exactOptional(),
            Provider: z
              .string()
              .meta({ examples: ['G7'] })
              .exactOptional(),
            Reason: z
              .string()
              .meta({ examples: ['taxi'] })
              .exactOptional(),
            Status: z
              .enum(['R', 'V', 'W'])
              .meta({ examples: ['R'] })
              .exactOptional(),
            VAT: z
              .number()
              .meta({ examples: [19.5] })
              .exactOptional(),
          }),
          z.object({
            Account: z
              .enum(['CAB', 'IKM', 'PRK', 'TXI', 'VOY', 'PTT', 'FHR', 'DIV', 'RES'])
              .meta({ examples: ['CAB'] })
              .exactOptional(),
            Accounting: z
              .object({
                AccountedOn: z
                  .string()
                  .meta({ examples: ['20181202'] })
                  .exactOptional(),
                Workbook: z
                  .enum([
                    'customer',
                    'provider',
                    'bank',
                    'cashWoucher',
                    'fiscal',
                    'insurance',
                    'social',
                    'other',
                    'permanent',
                  ])
                  .meta({ examples: ['fiscal'] })
                  .exactOptional(),
                YearMonth: z
                  .string()
                  .meta({ examples: [201902] })
                  .exactOptional(),
              })
              .exactOptional(),
            ArchivalDate: z
              .string()
              .meta({ examples: [20211231] })
              .exactOptional(),
            Author: z
              .string()
              .meta({ examples: ['Antoine Dupond'] })
              .exactOptional(),
            BeforeVAT: z
              .number()
              .meta({ examples: [1000] })
              .exactOptional(),
            Code: z
              .string()
              .meta({ examples: ['COD'] })
              .exactOptional(),
            Comment: z
              .string()
              .meta({ examples: ['my document'] })
              .exactOptional(),
            Date: z
              .string()
              .meta({ examples: ['20161203'] })
              .exactOptional(),
            ExpenseDate: z
              .string()
              .meta({ examples: ['20200202'] })
              .exactOptional(),
            ExpenseReportId: z
              .string()
              .meta({ examples: ['PFOIAHF874984'] })
              .exactOptional(),
            File: z
              .object({
                Content64Encoded: z
                  .string()
                  .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
                  .exactOptional(),
                Name: z
                  .string()
                  .meta({ examples: ['MonDocument.pdf'] })
                  .exactOptional(),
              })
              .exactOptional(),
            Provider: z
              .string()
              .meta({ examples: ['G7'] })
              .exactOptional(),
            Reason: z
              .string()
              .meta({ examples: ['taxi'] })
              .exactOptional(),
            Status: z
              .enum(['R', 'V', 'W'])
              .meta({ examples: ['R'] })
              .exactOptional(),
            Title: z
              .string()
              .meta({ examples: ['Facture décembre'] })
              .exactOptional(),
            VAT: z
              .number()
              .meta({ examples: [19.5] })
              .exactOptional(),
          }),
        ]),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        z.object({
          Account: z
            .enum(['CAB', 'IKM', 'PRK', 'TXI', 'VOY', 'PTT', 'FHR', 'DIV', 'RES'])
            .meta({ examples: ['CAB'] })
            .exactOptional(),
          Accounting: z
            .object({
              AccountedOn: z
                .string()
                .meta({ examples: ['20181202'] })
                .exactOptional(),
              Workbook: z
                .enum([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ])
                .meta({ examples: ['fiscal'] })
                .exactOptional(),
              YearMonth: z
                .string()
                .meta({ examples: [201902] })
                .exactOptional(),
            })
            .exactOptional(),
          ArchivalDate: z
            .string()
            .meta({ examples: [20211231] })
            .exactOptional(),
          Author: z
            .string()
            .meta({ examples: ['Antoine Dupond'] })
            .exactOptional(),
          BeforeVAT: z
            .number()
            .meta({ examples: [1000] })
            .exactOptional(),
          Code: z
            .string()
            .meta({ examples: ['COD'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['my document'] })
            .exactOptional(),
          Date: z
            .string()
            .meta({ examples: ['20161203'] })
            .exactOptional(),
          ExpenseDate: z
            .string()
            .meta({ examples: ['20200202'] })
            .exactOptional(),
          ExpenseReportId: z
            .string()
            .meta({ examples: ['PFOIAHF874984'] })
            .exactOptional(),
          File: z.file().exactOptional(),
          Provider: z
            .string()
            .meta({ examples: ['G7'] })
            .exactOptional(),
          Reason: z
            .string()
            .meta({ examples: ['taxi'] })
            .exactOptional(),
          Status: z
            .enum(['R', 'V', 'W'])
            .meta({ examples: ['R'] })
            .exactOptional(),
          Title: z
            .string()
            .meta({ examples: ['Facture décembre'] })
            .exactOptional(),
          VAT: z
            .number()
            .meta({ examples: [19.5] })
            .exactOptional(),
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
      schema: resolver(
        z.xor([
          z.object({
            BeforeVAT: z
              .number()
              .meta({ examples: [1000] })
              .exactOptional(),
            Date: z
              .string()
              .meta({ examples: ['20161203'] })
              .exactOptional(),
            DocumentId: z
              .string()
              .meta({ examples: ['PBUFBAUBF1531'] })
              .exactOptional(),
            ExpenseDate: z
              .string()
              .meta({ examples: ['20200202'] })
              .exactOptional(),
            InclVAT: z
              .number()
              .meta({ examples: [1200] })
              .exactOptional(),
            ProcessingDate: z
              .string()
              .meta({ examples: ['20200203'] })
              .exactOptional(),
            VAT: z
              .number()
              .meta({ examples: [19.5] })
              .exactOptional(),
          }),
          z.object({
            Accounting: z
              .object({
                AccountedOn: z
                  .string()
                  .meta({ examples: ['20181202'] })
                  .exactOptional(),
                Workbook: z
                  .enum([
                    'customer',
                    'provider',
                    'bank',
                    'cashWoucher',
                    'fiscal',
                    'insurance',
                    'social',
                    'other',
                    'permanent',
                  ])
                  .meta({ examples: ['fiscal'] })
                  .exactOptional(),
                YearMonth: z
                  .string()
                  .meta({ examples: [201902] })
                  .exactOptional(),
              })
              .exactOptional(),
            Author: z
              .string()
              .meta({ examples: ['Antoine Dupond'] })
              .exactOptional(),
            BeforeVAT: z
              .number()
              .meta({ examples: [1000] })
              .exactOptional(),
            Code: z
              .string()
              .meta({ examples: ['COD'] })
              .exactOptional(),
            Comment: z
              .string()
              .meta({ examples: ['my document'] })
              .exactOptional(),
            Date: z
              .string()
              .meta({ examples: ['20161203'] })
              .exactOptional(),
            ExpenseDate: z
              .string()
              .meta({ examples: ['20200202'] })
              .exactOptional(),
            File: z
              .object({
                Content64Encoded: z
                  .string()
                  .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
                  .exactOptional(),
                Name: z
                  .string()
                  .meta({ examples: ['MonDocument.pdf'] })
                  .exactOptional(),
              })
              .exactOptional(),
            InclVAT: z
              .number()
              .meta({ examples: [1200] })
              .exactOptional(),
            ProcessingDate: z
              .string()
              .meta({ examples: ['20200203'] })
              .exactOptional(),
            Title: z
              .string()
              .meta({ examples: ['Facture décembre'] })
              .exactOptional(),
            VAT: z
              .number()
              .meta({ examples: [19.5] })
              .exactOptional(),
          }),
        ]),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        z.object({
          Accounting: z
            .object({
              AccountedOn: z
                .string()
                .meta({ examples: ['20181202'] })
                .exactOptional(),
              Workbook: z
                .enum([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ])
                .meta({ examples: ['fiscal'] })
                .exactOptional(),
              YearMonth: z
                .string()
                .meta({ examples: [201902] })
                .exactOptional(),
            })
            .exactOptional(),
          Author: z
            .string()
            .meta({ examples: ['Antoine Dupond'] })
            .exactOptional(),
          BeforeVAT: z
            .number()
            .meta({ examples: [1000] })
            .exactOptional(),
          Code: z
            .string()
            .meta({ examples: ['COD'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['my document'] })
            .exactOptional(),
          Date: z
            .string()
            .meta({ examples: ['20161203'] })
            .exactOptional(),
          ExpenseDate: z
            .string()
            .meta({ examples: ['20200202'] })
            .exactOptional(),
          File: z.file().exactOptional(),
          InclVAT: z
            .number()
            .meta({ examples: [1200] })
            .exactOptional(),
          ProcessingDate: z
            .string()
            .meta({ examples: ['20200203'] })
            .exactOptional(),
          Title: z
            .string()
            .meta({ examples: ['Facture décembre'] })
            .exactOptional(),
          VAT: z
            .number()
            .meta({ examples: [19.5] })
            .exactOptional(),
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
      schema: resolver(
        z.object({
          About: z
            .string()
            .meta({ examples: ['<b> Mon premier dossier </b>'] })
            .exactOptional(),
          ArchivalDate: z
            .string()
            .meta({ examples: ['20160203'] })
            .exactOptional(),
          Home: z
            .boolean()
            .meta({ examples: ['yes'] })
            .exactOptional(),
          Keywords: z
            .array(z.string())
            .meta({ examples: [['paris', 'comptabilité']] })
            .exactOptional(),
          Level: z
            .enum(['confidential', 'regular', 'public'])
            .meta({ examples: ['confidential'] })
            .exactOptional(),
          Name: z
            .string()
            .meta({ examples: ['Dupond'] })
            .exactOptional(),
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
      schema: resolver(
        z.object({
          EndDate: z
            .string()
            .meta({ examples: ['20160203'] })
            .exactOptional(),
          Name: z
            .string()
            .meta({ examples: ['RH'] })
            .exactOptional(),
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
      schema: resolver(
        z.object({
          Accounting: z
            .object({
              AccountedOn: z
                .string()
                .meta({ examples: ['20181202'] })
                .exactOptional(),
              Workbook: z
                .enum([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ])
                .meta({ examples: ['fiscal'] })
                .exactOptional(),
              YearMonth: z
                .string()
                .meta({ examples: [201902] })
                .exactOptional(),
            })
            .exactOptional(),
          AddContractAllowed: z
            .boolean()
            .meta({ examples: [true] })
            .exactOptional(),
          Author: z
            .string()
            .meta({ examples: ['Antoine Dupond'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['my document'] })
            .exactOptional(),
          Date: z
            .string()
            .meta({ examples: ['20161203'] })
            .exactOptional(),
          File: z.object({
            Content64Encoded: z
              .string()
              .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
              .exactOptional(),
            Name: z
              .string()
              .meta({ examples: ['Mon Document'] })
              .exactOptional(),
          }),
          Title: z.string().meta({ examples: ['Facture décembre'] }),
        }),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        z.object({
          Accounting: z
            .object({
              AccountedOn: z
                .string()
                .meta({ examples: ['20181202'] })
                .exactOptional(),
              Workbook: z
                .enum([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ])
                .meta({ examples: ['fiscal'] })
                .exactOptional(),
              YearMonth: z
                .string()
                .meta({ examples: [201902] })
                .exactOptional(),
            })
            .exactOptional(),
          Author: z
            .string()
            .meta({ examples: ['Antoine Dupond'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['my document'] })
            .exactOptional(),
          Date: z
            .string()
            .meta({ examples: ['20161203'] })
            .exactOptional(),
          File: z.file(),
          Title: z.string().meta({ examples: ['Facture décembre'] }),
        }),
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
        z.object({
          About: z
            .string()
            .meta({ examples: ['<b> Mon premier dossier </b>'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['pieces company'] })
            .exactOptional(),
          CustomerNumber: z
            .string()
            .meta({ examples: ['13587449420F'] })
            .exactOptional(),
          Designation: z
            .string()
            .meta({ examples: ['client pièces détachées'] })
            .exactOptional(),
          End: z
            .string()
            .meta({ examples: ['20190101'] })
            .exactOptional(),
          Home: z
            .boolean()
            .meta({ examples: ['yes'] })
            .exactOptional(),
          Keywords: z
            .array(z.string())
            .meta({ examples: [['paris', 'comptabilité']] })
            .exactOptional(),
          Level: z
            .enum(['confidential', 'regular', 'public'])
            .meta({ examples: ['confidential'] })
            .exactOptional(),
          PolicyNumber: z
            .string()
            .meta({ examples: ['1358'] })
            .exactOptional(),
          Start: z
            .string()
            .meta({ examples: ['20180630'] })
            .exactOptional(),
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
      schema: resolver(
        z.xor([
          z.object({
            BeforeVAT: z
              .number()
              .meta({ examples: [1000] })
              .exactOptional(),
            Date: z
              .string()
              .meta({ examples: ['20161203'] })
              .exactOptional(),
            DocumentId: z
              .string()
              .meta({ examples: ['PBUFBAUBF1531'] })
              .exactOptional(),
            DueDate: z
              .string()
              .meta({ examples: [20190130] })
              .exactOptional(),
            InclVAT: z
              .number()
              .meta({ examples: [1200] })
              .exactOptional(),
            InvoiceDate: z
              .string()
              .meta({ examples: ['20200202'] })
              .exactOptional(),
            Number: z
              .string()
              .meta({ examples: ['036459879874'] })
              .exactOptional(),
            PaymentDate: z
              .string()
              .meta({ examples: [20190131] })
              .exactOptional(),
            Type: z
              .enum([
                'commercial-invoice',
                'credit-note',
                'amending-invoice',
                'self-billing',
                'credit-self-billing',
                'down-payment-invoice',
                'informations-invoice',
              ])
              .meta({ examples: ['commercial-invoice'] })
              .exactOptional(),
            VAT: z
              .number()
              .meta({ examples: [19.5] })
              .exactOptional(),
          }),
          z.object({
            Accounting: z
              .object({
                AccountedOn: z
                  .string()
                  .meta({ examples: ['20181202'] })
                  .exactOptional(),
                Workbook: z
                  .enum([
                    'customer',
                    'provider',
                    'bank',
                    'cashWoucher',
                    'fiscal',
                    'insurance',
                    'social',
                    'other',
                    'permanent',
                  ])
                  .meta({ examples: ['fiscal'] })
                  .exactOptional(),
                YearMonth: z
                  .string()
                  .meta({ examples: [201902] })
                  .exactOptional(),
              })
              .exactOptional(),
            Author: z
              .string()
              .meta({ examples: ['Antoine Dupond'] })
              .exactOptional(),
            BeforeVAT: z
              .number()
              .meta({ examples: [1000] })
              .exactOptional(),
            Code: z
              .string()
              .meta({ examples: ['COD'] })
              .exactOptional(),
            Comment: z
              .string()
              .meta({ examples: ['my document'] })
              .exactOptional(),
            Date: z
              .string()
              .meta({ examples: ['20161203'] })
              .exactOptional(),
            DueDate: z
              .string()
              .meta({ examples: [20190130] })
              .exactOptional(),
            File: z
              .object({
                Content64Encoded: z
                  .string()
                  .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
                  .exactOptional(),
                Name: z
                  .string()
                  .meta({ examples: ['MonDocument.pdf'] })
                  .exactOptional(),
              })
              .exactOptional(),
            InclVAT: z
              .number()
              .meta({ examples: [1200] })
              .exactOptional(),
            InvoiceDate: z
              .string()
              .meta({ examples: ['20200202'] })
              .exactOptional(),
            Number: z
              .string()
              .meta({ examples: ['036459879874'] })
              .exactOptional(),
            PaymentDate: z
              .string()
              .meta({ examples: [20190131] })
              .exactOptional(),
            Title: z
              .string()
              .meta({ examples: ['Facture décembre'] })
              .exactOptional(),
            Type: z
              .enum([
                'commercial-invoice',
                'credit-note',
                'amending-invoice',
                'self-billing',
                'credit-self-billing',
                'down-payment-invoice',
                'informations-invoice',
              ])
              .meta({ examples: ['commercial-invoice'] })
              .exactOptional(),
            VAT: z
              .number()
              .meta({ examples: [19.5] })
              .exactOptional(),
          }),
        ]),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        z.object({
          Accounting: z
            .object({
              AccountedOn: z
                .string()
                .meta({ examples: ['20181202'] })
                .exactOptional(),
              Workbook: z
                .enum([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ])
                .meta({ examples: ['fiscal'] })
                .exactOptional(),
              YearMonth: z
                .string()
                .meta({ examples: [201902] })
                .exactOptional(),
            })
            .exactOptional(),
          Author: z
            .string()
            .meta({ examples: ['Antoine Dupond'] })
            .exactOptional(),
          BeforeVAT: z
            .number()
            .meta({ examples: [1000] })
            .exactOptional(),
          Code: z
            .string()
            .meta({ examples: ['COD'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['my document'] })
            .exactOptional(),
          Date: z
            .string()
            .meta({ examples: ['20161203'] })
            .exactOptional(),
          DueDate: z
            .string()
            .meta({ examples: [20190130] })
            .exactOptional(),
          File: z.file().exactOptional(),
          InclVAT: z
            .number()
            .meta({ examples: [1200] })
            .exactOptional(),
          InvoiceDate: z
            .string()
            .meta({ examples: ['20200202'] })
            .exactOptional(),
          Number: z
            .string()
            .meta({ examples: ['036459879874'] })
            .exactOptional(),
          PaymentDate: z
            .string()
            .meta({ examples: [20190131] })
            .exactOptional(),
          Title: z
            .string()
            .meta({ examples: ['Facture décembre'] })
            .exactOptional(),
          Type: z
            .enum([
              'commercial-invoice',
              'credit-note',
              'amending-invoice',
              'self-billing',
              'credit-self-billing',
              'down-payment-invoice',
              'informations-invoice',
            ])
            .meta({ examples: ['commercial-invoice'] })
            .exactOptional(),
          VAT: z
            .number()
            .meta({ examples: [19.5] })
            .exactOptional(),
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
      schema: resolver(
        z.object({
          About: z
            .string()
            .meta({ examples: ['<b> Mon premier dossier </b>'] })
            .exactOptional(),
          Amount: z
            .float32()
            .meta({ examples: [1000] })
            .exactOptional(),
          Category: z
            .enum([
              'debt spreading',
              'bank loan',
              'current account',
              'overdraft agreement',
              'leasing',
              'obligation',
            ])
            .meta({ examples: ['debt spreading'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['pieces company'] })
            .exactOptional(),
          Designation: z
            .string()
            .meta({ examples: ['emprunt entreprise'] })
            .exactOptional(),
          DueAmount: z
            .float32()
            .meta({ examples: [1000.6] })
            .exactOptional(),
          End: z
            .string()
            .meta({ examples: ['20190101'] })
            .exactOptional(),
          Home: z
            .boolean()
            .meta({ examples: ['yes'] })
            .exactOptional(),
          Keywords: z
            .array(z.string())
            .meta({ examples: [['paris', 'comptabilité']] })
            .exactOptional(),
          Level: z
            .enum(['confidential', 'regular', 'public'])
            .meta({ examples: ['confidential'] })
            .exactOptional(),
          MonthsNumber: z
            .number()
            .meta({ examples: [12] })
            .exactOptional(),
          Rate: z
            .float32()
            .meta({ examples: [2.5] })
            .exactOptional(),
          Start: z
            .string()
            .meta({ examples: ['20180630'] })
            .exactOptional(),
          TotalCost: z
            .float32()
            .meta({ examples: [10200] })
            .exactOptional(),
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
      schema: resolver(
        z.object({
          Enabled: z
            .boolean()
            .meta({ examples: [true] })
            .exactOptional(),
        }),
      ),
    },
  },
  description: 'State of activation of the logs',
}
export const MailingDocumentRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          Address: z
            .object({
              City: z
                .string()
                .meta({ examples: ['Paris'] })
                .exactOptional(),
              Complement: z
                .string()
                .meta({ examples: ['batiment A'] })
                .exactOptional(),
              Country: z
                .string()
                .meta({ examples: ['France'] })
                .exactOptional(),
              Street: z
                .string()
                .meta({ examples: ['2, rue du chateau'] })
                .exactOptional(),
              ZipCode: z
                .string()
                .meta({ examples: ['75001'] })
                .exactOptional(),
            })
            .exactOptional(),
          Name: z
            .string()
            .meta({ examples: ['Société Dupond'] })
            .exactOptional(),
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
      schema: resolver(
        z.object({
          Author: z
            .string()
            .meta({ examples: ['Antoine Dupond'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['my document'] })
            .exactOptional(),
          Date: z
            .string()
            .meta({ examples: ['20161203'] })
            .exactOptional(),
          File: z.object({
            Content64Encoded: z
              .string()
              .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
              .exactOptional(),
            Name: z
              .string()
              .meta({ examples: ['Mon Document'] })
              .exactOptional(),
          }),
          Title: z.string().meta({ examples: ['Facture décembre'] }),
        }),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        z.object({
          Author: z
            .string()
            .meta({ examples: ['Antoine Dupond'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['my document'] })
            .exactOptional(),
          Date: z
            .string()
            .meta({ examples: ['20161203'] })
            .exactOptional(),
          File: z.file(),
          Title: z.string().meta({ examples: ['Facture décembre'] }),
        }),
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
        z.object({
          Level: z
            .enum(['confidential', 'regular'])
            .meta({ examples: ['confidential'] })
            .exactOptional(),
          MessageDate: z
            .string()
            .meta({ examples: ['20160203'] })
            .exactOptional(),
          Notify: z
            .object({
              How: z
                .enum(['std', 'mail', 'sms'])
                .meta({ examples: ['sms'] })
                .exactOptional(),
              MemberIds: z
                .array(z.string().meta({ examples: [['PJOFJAFJAOJ', 'PJFJAPJF']] }))
                .exactOptional(),
            })
            .exactOptional(),
          Text: z
            .string()
            .meta({ examples: ['<p> hello world </p>'] })
            .exactOptional(),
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
      schema: resolver(
        z.intersection(
          z.object({
            Right: z
              .enum(['write', 'read', 'none'])
              .meta({ examples: ['write'] })
              .exactOptional(),
          }),
          z.object({
            About: z
              .string()
              .meta({ examples: ['<b> Mon premier dossier </b>'] })
              .exactOptional(),
            Home: z
              .boolean()
              .meta({ examples: ['yes'] })
              .exactOptional(),
            Keywords: z
              .array(z.string())
              .meta({ examples: [['paris', 'comptabilité']] })
              .exactOptional(),
            Level: z
              .enum(['confidential', 'regular', 'public'])
              .meta({ examples: ['confidential'] })
              .exactOptional(),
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
        z.object({
          About: z
            .string()
            .meta({ examples: ['<b> Mon premier dossier </b>'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['ogm of the company'] })
            .exactOptional(),
          End: z
            .string()
            .meta({ examples: ['20181231'] })
            .exactOptional(),
          Home: z
            .boolean()
            .meta({ examples: ['yes'] })
            .exactOptional(),
          Keywords: z
            .array(z.string())
            .meta({ examples: [['paris', 'comptabilité']] })
            .exactOptional(),
          Level: z
            .enum(['confidential', 'regular', 'public'])
            .meta({ examples: ['confidential'] })
            .exactOptional(),
          NetIncome: z
            .number()
            .meta({ examples: [52634.36] })
            .exactOptional(),
          NetPosition: z
            .number()
            .meta({ examples: [14580.36] })
            .exactOptional(),
          Start: z
            .string()
            .meta({ examples: ['20180101'] })
            .exactOptional(),
          Tax: z
            .number()
            .meta({ examples: [45698.36] })
            .exactOptional(),
          TaxableIncome: z
            .number()
            .meta({ examples: [869523.36] })
            .exactOptional(),
          Turnover: z
            .number()
            .meta({ examples: [1025.36] })
            .exactOptional(),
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
      schema: resolver(
        z.object({
          About: z
            .string()
            .meta({ examples: ['<b> Mon premier dossier </b>'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['pieces company'] })
            .exactOptional(),
          ContractReference: z
            .string()
            .meta({ examples: ['13587449420F'] })
            .exactOptional(),
          Designation: z
            .string()
            .meta({ examples: ['client pièces détachées'] })
            .exactOptional(),
          End: z
            .string()
            .meta({ examples: ['20190101'] })
            .exactOptional(),
          Home: z
            .boolean()
            .meta({ examples: ['yes'] })
            .exactOptional(),
          Keywords: z
            .array(z.string())
            .meta({ examples: [['paris', 'comptabilité']] })
            .exactOptional(),
          Level: z
            .enum(['confidential', 'regular', 'public'])
            .meta({ examples: ['confidential'] })
            .exactOptional(),
          Start: z
            .string()
            .meta({ examples: ['20180630'] })
            .exactOptional(),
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
      schema: resolver(
        z.object({
          Balance: z
            .number()
            .meta({ examples: [1352.63] })
            .exactOptional(),
          Number: z
            .number()
            .meta({ examples: ['10015848'] })
            .exactOptional(),
          StatementDate: z
            .string()
            .meta({ examples: ['20160801'] })
            .exactOptional(),
        }),
      ),
    },
  },
  description: 'A bank statement to modify',
}
export const ModifyBusinessGroupRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          Name: z
            .string()
            .meta({ examples: ['Client Durand'] })
            .exactOptional(),
        }),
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
        z.object({
          About: z
            .string()
            .meta({ examples: ['<b> Mon premier dossier </b>'] })
            .exactOptional(),
          ArchivalDate: z
            .string()
            .meta({ examples: ['20160203'] })
            .exactOptional(),
          Home: z
            .boolean()
            .meta({ examples: ['yes'] })
            .exactOptional(),
          Keywords: z
            .array(z.string())
            .meta({ examples: [['paris', 'comptabilité']] })
            .exactOptional(),
          Level: z
            .enum(['confidential', 'regular', 'public'])
            .meta({ examples: ['confidential'] })
            .exactOptional(),
          Name: z
            .string()
            .meta({ examples: ['Dupond'] })
            .exactOptional(),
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
      schema: resolver(
        z.object({
          About: z
            .string()
            .meta({ examples: ['<b> Mon premier dossier </b>'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['ogm of the company'] })
            .exactOptional(),
          Date: z
            .string()
            .meta({ examples: ['20180202'] })
            .exactOptional(),
          DividendDistributions: z
            .number()
            .meta({ examples: [1025.36] })
            .exactOptional(),
          DividendDistributionsDate: z
            .string()
            .meta({ examples: ['20180203'] })
            .exactOptional(),
          Event: z
            .enum([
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
            ])
            .meta({
              description:
                "for space type 'company' enums allowed are  'EGM','CGM','OGM','ConstituentAssembly','SolePartner','OtherEvent','Office','ExecutiveCommittee','Consulting','Board','PartnersMeeting' and for space type 'association' enums allowed are 'EGM','CGM','OGM','Other','Office','ExecutiveCommittee'",
              examples: ['EGM'],
            })
            .exactOptional(),
          Home: z
            .boolean()
            .meta({ examples: ['yes'] })
            .exactOptional(),
          Keywords: z
            .array(z.string())
            .meta({ examples: [['paris', 'comptabilité']] })
            .exactOptional(),
          Level: z
            .enum(['confidential', 'regular', 'public'])
            .meta({ examples: ['confidential'] })
            .exactOptional(),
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
      schema: resolver(
        z.object({
          ApeCode: z
            .string()
            .meta({ examples: ['420F'] })
            .exactOptional(),
          ArchivalDate: z
            .string()
            .meta({ examples: ['20160203'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['my brother'] })
            .exactOptional(),
          LegalName: z
            .string()
            .meta({ examples: ['Mon entreprise Dupond'] })
            .exactOptional(),
          LegalStatut: z
            .string()
            .meta({ examples: ['SAS'] })
            .exactOptional(),
          Name: z
            .string()
            .meta({ examples: ['Dupond'] })
            .exactOptional(),
          RegistrationNumber: z
            .string()
            .meta({ examples: ['236542158'] })
            .exactOptional(),
          Type: z
            .string()
            .meta({ examples: ['EPT'] })
            .exactOptional(),
          VatNumber: z
            .string()
            .meta({ examples: ['46546847864'] })
            .exactOptional(),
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
      schema: resolver(
        z.object({
          Amount: z
            .string()
            .meta({ examples: ['1001.36'] })
            .exactOptional(),
          Designation: z
            .string()
            .meta({ examples: ['contrat client'] })
            .exactOptional(),
          Reference: z
            .string()
            .meta({ examples: ['151465AFHIA'] })
            .exactOptional(),
          StartDate: z
            .string()
            .meta({ examples: ['20181128'] })
            .exactOptional(),
          Type: z
            .enum([
              'contract',
              'engagement-letter',
              'amendment',
              'purchase-order',
              'delivery-order',
              'quotation',
              'other',
            ])
            .meta({ examples: ['quotation'] })
            .exactOptional(),
        }),
      ),
    },
  },
  description: 'A contractual document to modify',
}
export const ModifyCorporateTaxDeclarationRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          Amount: z
            .float32()
            .meta({ examples: [132.63] })
            .exactOptional(),
          DeclarationDate: z
            .string()
            .meta({ examples: ['20160801'] })
            .exactOptional(),
          Order: z
            .enum(['1st advance', '2nd advance', '3rd advance', '4th advance', 'regularization'])
            .meta({ examples: ['1st advance'] })
            .exactOptional(),
          Rate: z
            .float32()
            .meta({ examples: [10.63] })
            .exactOptional(),
          TaxBase: z
            .float32()
            .meta({ examples: [123.36] })
            .exactOptional(),
        }),
      ),
    },
  },
  description: 'A Corporate Tax Declaration to modify',
}
export const ModifyCustomerRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          About: z
            .string()
            .meta({ examples: ['<b> Mon premier dossier </b>'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['pieces company'] })
            .exactOptional(),
          CustomerNumber: z
            .string()
            .meta({ examples: ['13587449420F'] })
            .exactOptional(),
          Designation: z
            .string()
            .meta({ examples: ['client pièces détachées'] })
            .exactOptional(),
          End: z
            .string()
            .meta({ examples: ['20190101'] })
            .exactOptional(),
          Home: z
            .boolean()
            .meta({ examples: ['yes'] })
            .exactOptional(),
          KeepOld: z
            .boolean()
            .meta({ examples: [true] })
            .exactOptional(),
          Keywords: z
            .array(z.string())
            .meta({ examples: [['paris', 'comptabilité']] })
            .exactOptional(),
          Level: z
            .enum(['confidential', 'regular', 'public'])
            .meta({ examples: ['confidential'] })
            .exactOptional(),
          PortfolioId: z
            .string()
            .meta({ examples: ['T1OJFOAZ7449420F'] })
            .exactOptional(),
          SecondaryPortfolioId: z
            .string()
            .meta({ examples: ['T1OJFOAZ7449420F'] })
            .exactOptional(),
          Start: z
            .string()
            .meta({ examples: ['20180630'] })
            .exactOptional(),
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
      schema: resolver(
        z.object({
          Groups: z
            .union([
              z.literal('tax'),
              z.literal('wealth management'),
              z.literal('social'),
              z.literal('social manager'),
              z.literal('purchases'),
              z.literal('sales'),
              z.literal('legal'),
              z.literal('accounting'),
            ])
            .meta({ examples: [['social', 'legal']] })
            .exactOptional(),
          IsAdmin: z
            .boolean()
            .meta({ examples: [false] })
            .exactOptional(),
          Role: z
            .enum(['collaborator', 'assistant', 'empty'])
            .meta({ examples: ['collaborator'] })
            .exactOptional(),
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
      schema: resolver(
        z.object({
          Accounting: z
            .object({
              AccountedOn: z
                .string()
                .meta({ examples: ['20181202'] })
                .exactOptional(),
              Workbook: z
                .enum([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ])
                .meta({ examples: ['fiscal'] })
                .exactOptional(),
              YearMonth: z
                .string()
                .meta({ examples: [201802] })
                .exactOptional(),
            })
            .exactOptional(),
          Author: z
            .string()
            .meta({ examples: ['Antoine Dupond'] })
            .exactOptional(),
          Code: z
            .string()
            .meta({ examples: ['COD'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['my document'] })
            .exactOptional(),
          Date: z
            .string()
            .meta({ examples: ['20161203'] })
            .exactOptional(),
          Title: z
            .string()
            .meta({ examples: ['Facture décembre'] })
            .exactOptional(),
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
      schema: resolver(
        z.xor([
          z.object({
            Email: z
              .string()
              .meta({ examples: ['paule@durand.fr'] })
              .exactOptional(),
          }),
          z.object({
            Email: z
              .string()
              .meta({ examples: ['paule@durand.fr'] })
              .exactOptional(),
            EmailCode: z
              .string()
              .meta({ examples: ['1256'] })
              .exactOptional(),
            SMSCode: z
              .string()
              .meta({ examples: ['FAHF'] })
              .exactOptional(),
          }),
        ]),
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
        z.object({
          About: z
            .string()
            .meta({ examples: ['<b> Mon premier dossier </b>'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['pieces company'] })
            .exactOptional(),
          ContractType: z
            .string()
            .meta({ examples: ['01'] })
            .exactOptional(),
          EmployeeNumber: z
            .string()
            .meta({ examples: ['13587FAZCD420F'] })
            .exactOptional(),
          End: z
            .string()
            .meta({ examples: ['20190101'] })
            .exactOptional(),
          Function: z
            .string()
            .meta({ examples: ['commercial'] })
            .exactOptional(),
          Home: z
            .boolean()
            .meta({ examples: ['yes'] })
            .exactOptional(),
          Keywords: z
            .array(z.string())
            .meta({ examples: [['paris', 'comptabilité']] })
            .exactOptional(),
          Level: z
            .enum(['confidential', 'regular', 'public'])
            .meta({ examples: ['confidential'] })
            .exactOptional(),
          PostalMail: z
            .boolean()
            .meta({ examples: [true] })
            .exactOptional(),
          SSNumber: z
            .string()
            .meta({ examples: ['1542012365985215'] })
            .exactOptional(),
          Start: z
            .string()
            .meta({ examples: ['20180630'] })
            .exactOptional(),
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
      schema: resolver(
        z.object({
          Account: z
            .enum(['CAB', 'IKM', 'PRK', 'TXI', 'VOY', 'PTT', 'FHR', 'DIV', 'RES'])
            .meta({ examples: ['CAB'] })
            .exactOptional(),
          ArchivalDate: z
            .string()
            .meta({ examples: [20211231] })
            .exactOptional(),
          BeforeVAT: z
            .number()
            .meta({ examples: [1000] })
            .exactOptional(),
          ExpenseDate: z
            .string()
            .meta({ examples: ['20200202'] })
            .exactOptional(),
          ExpenseReportId: z
            .string()
            .meta({ examples: ['PFOIAHF874984'] })
            .exactOptional(),
          Provider: z
            .string()
            .meta({ examples: ['G7'] })
            .exactOptional(),
          Reason: z
            .string()
            .meta({ examples: ['taxi'] })
            .exactOptional(),
          Status: z
            .enum(['R', 'V', 'W'])
            .meta({ examples: ['R'] })
            .exactOptional(),
          VAT: z
            .number()
            .meta({ examples: [19.5] })
            .exactOptional(),
        }),
      ),
    },
  },
  description: 'An expense proof to modify',
}
export const ModifyExpenseReportRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          BeforeVAT: z
            .number()
            .meta({ examples: [1000] })
            .exactOptional(),
          ExpenseDate: z
            .string()
            .meta({ examples: ['20200202'] })
            .exactOptional(),
          InclVAT: z
            .number()
            .meta({ examples: [1200] })
            .exactOptional(),
          ProcessingDate: z
            .string()
            .meta({ examples: ['20200203'] })
            .exactOptional(),
          VAT: z
            .number()
            .meta({ examples: [19.5] })
            .exactOptional(),
        }),
      ),
    },
  },
  description: 'An expense report to modify',
}
export const ModifyFolderRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          About: z
            .string()
            .meta({ examples: ['<b> Mon premier dossier </b>'] })
            .exactOptional(),
          Home: z
            .boolean()
            .meta({ examples: ['yes'] })
            .exactOptional(),
          Keywords: z
            .array(z.string())
            .meta({ examples: [['paris', 'comptabilité']] })
            .exactOptional(),
          Level: z
            .enum(['confidential', 'regular', 'public'])
            .meta({ examples: ['confidential'] })
            .exactOptional(),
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
      schema: resolver(
        z.object({
          Right: z
            .enum(['read', 'write'])
            .meta({ examples: ['read'] })
            .exactOptional(),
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
      schema: resolver(
        z.object({
          EndDate: z
            .string()
            .meta({ examples: ['20160203'] })
            .exactOptional(),
          Name: z
            .string()
            .meta({ examples: ['RH'] })
            .exactOptional(),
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
      schema: resolver(
        z.object({
          About: z
            .string()
            .meta({ examples: ['<b> Mon premier dossier </b>'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['pieces company'] })
            .exactOptional(),
          CustomerNumber: z
            .string()
            .meta({ examples: ['13587449420F'] })
            .exactOptional(),
          Designation: z
            .string()
            .meta({ examples: ['client pièces détachées'] })
            .exactOptional(),
          End: z
            .string()
            .meta({ examples: ['20190101'] })
            .exactOptional(),
          Home: z
            .boolean()
            .meta({ examples: ['yes'] })
            .exactOptional(),
          Keywords: z
            .array(z.string())
            .meta({ examples: [['paris', 'comptabilité']] })
            .exactOptional(),
          Level: z
            .enum(['confidential', 'regular', 'public'])
            .meta({ examples: ['confidential'] })
            .exactOptional(),
          PolicyNumber: z
            .string()
            .meta({ examples: ['1358'] })
            .exactOptional(),
          Start: z
            .string()
            .meta({ examples: ['20180630'] })
            .exactOptional(),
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
      schema: resolver(
        z.object({
          BeforeVAT: z
            .number()
            .meta({ examples: [1000] })
            .exactOptional(),
          DueDate: z
            .string()
            .meta({ examples: [20190130] })
            .exactOptional(),
          InclVAT: z
            .number()
            .meta({ examples: [1200] })
            .exactOptional(),
          InvoiceDate: z
            .string()
            .meta({ examples: ['20200202'] })
            .exactOptional(),
          Number: z
            .string()
            .meta({ examples: ['036459879874'] })
            .exactOptional(),
          PaymentDate: z
            .string()
            .meta({ examples: [20190131] })
            .exactOptional(),
          Type: z
            .enum([
              'commercial-invoice',
              'credit-note',
              'amending-invoice',
              'self-billing',
              'credit-self-billing',
              'down-payment-invoice',
              'informations-invoice',
            ])
            .meta({ examples: ['commercial-invoice'] })
            .exactOptional(),
          VAT: z
            .number()
            .meta({ examples: [19.5] })
            .exactOptional(),
        }),
      ),
    },
  },
  description: 'A invoice to modify',
}
export const ModifyLegalRequestBody = {
  content: { 'application/json': { schema: resolver(LegalSchema) } },
  description: 'Legal information to modify',
  required: true,
}
export const ModifyLoanRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          About: z
            .string()
            .meta({ examples: ['<b> Mon premier dossier </b>'] })
            .exactOptional(),
          Amount: z
            .float32()
            .meta({ examples: [1000] })
            .exactOptional(),
          Category: z
            .enum([
              'debt spreading',
              'bank loan',
              'current account',
              'overdraft agreement',
              'leasing',
              'obligation',
            ])
            .meta({ examples: ['debt spreading'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['pieces company'] })
            .exactOptional(),
          Designation: z
            .string()
            .meta({ examples: ['emprunt entreprise'] })
            .exactOptional(),
          DueAmount: z
            .float32()
            .meta({ examples: [1000.6] })
            .exactOptional(),
          End: z
            .string()
            .meta({ examples: ['20190101'] })
            .exactOptional(),
          Home: z
            .boolean()
            .meta({ examples: ['yes'] })
            .exactOptional(),
          Keywords: z
            .array(z.string())
            .meta({ examples: [['paris', 'comptabilité']] })
            .exactOptional(),
          Level: z
            .enum(['confidential', 'regular', 'public'])
            .meta({ examples: ['confidential'] })
            .exactOptional(),
          MonthsNumber: z
            .number()
            .meta({ examples: [12] })
            .exactOptional(),
          Rate: z
            .float32()
            .meta({ examples: [2.5] })
            .exactOptional(),
          Start: z
            .string()
            .meta({ examples: ['20180630'] })
            .exactOptional(),
          TotalCost: z
            .float32()
            .meta({ examples: [10200] })
            .exactOptional(),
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
      schema: resolver(
        z.object({
          Level: z
            .enum(['confidential', 'regular'])
            .meta({ examples: ['confidential'] })
            .exactOptional(),
          MessageDate: z
            .string()
            .meta({ examples: ['20160203'] })
            .exactOptional(),
          Notify: z
            .object({
              How: z
                .enum(['std', 'mail', 'sms'])
                .meta({ examples: ['sms'] })
                .exactOptional(),
              MemberIds: z
                .array(z.string().meta({ examples: [['PJOFJAFJAOJ', 'PJFJAPJF']] }))
                .exactOptional(),
            })
            .exactOptional(),
          Text: z
            .string()
            .meta({ examples: ['<p> hello world </p>'] })
            .exactOptional(),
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
      schema: resolver(
        z.xor([
          z.object({
            Mobile: z
              .string()
              .meta({ examples: [33606060606] })
              .exactOptional(),
          }),
          z.object({
            Mobile: z
              .string()
              .meta({ examples: [33606060606] })
              .exactOptional(),
            Password: z
              .string()
              .meta({ examples: ['azerty'] })
              .exactOptional(),
            SMSCode: z
              .string()
              .meta({ examples: ['FAHF'] })
              .exactOptional(),
          }),
        ]),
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
        z.object({
          Amount: z
            .float32()
            .meta({ examples: [132.63] })
            .exactOptional(),
          DeclarationDate: z
            .string()
            .meta({ examples: ['20160801'] })
            .exactOptional(),
          Reference: z
            .string()
            .meta({ examples: ['décla CFE'] })
            .exactOptional(),
        }),
      ),
    },
  },
  description: 'A  Tax Declaration to modify',
}
export const ModifyPasswordRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          Comment: z
            .string()
            .meta({ examples: ['mon compte google'] })
            .exactOptional(),
          Designation: z
            .string()
            .meta({ examples: ['compte google'] })
            .exactOptional(),
          Ident: z
            .string()
            .meta({ examples: ['test'] })
            .exactOptional(),
          Link: z
            .string()
            .meta({ examples: ['www.google.fr'] })
            .exactOptional(),
          Password: z
            .string()
            .meta({ examples: ['azerty'] })
            .exactOptional(),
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
      schema: resolver(
        z.object({
          Begin: z
            .string()
            .meta({ examples: ['20160801'] })
            .exactOptional(),
          EmployeeContributions: z
            .float32()
            .meta({ examples: [1352.63] })
            .exactOptional(),
          EmployerContributions: z
            .float32()
            .meta({ examples: [132.63] })
            .exactOptional(),
          End: z
            .string()
            .meta({ examples: ['20160831'] })
            .exactOptional(),
          NetAmount: z
            .float32()
            .meta({ examples: [1005.63] })
            .exactOptional(),
          TotalGrossAmount: z
            .float32()
            .meta({ examples: [1548.63] })
            .exactOptional(),
        }),
      ),
    },
  },
  description: 'A payroll to modify',
}
export const ModifyPayslipRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          Begin: z
            .string()
            .meta({ examples: ['20160801'] })
            .exactOptional(),
          EmployeeContributions: z
            .float32()
            .meta({ examples: [2000.5] })
            .exactOptional(),
          EmployerContributions: z
            .float32()
            .meta({ examples: [400.5] })
            .exactOptional(),
          End: z
            .string()
            .meta({ examples: ['20160831'] })
            .exactOptional(),
          FixedGrossAmount: z
            .float32()
            .meta({ examples: [1352.63] })
            .exactOptional(),
          NetAmount: z
            .float32()
            .meta({ examples: [1005.63] })
            .exactOptional(),
          TotalGrossAmount: z
            .float32()
            .meta({ examples: [1548.63] })
            .exactOptional(),
          Vacation: z
            .float32()
            .meta({ examples: [20.5] })
            .exactOptional(),
          VariableGrossAmount: z
            .float32()
            .meta({ examples: [132.63] })
            .exactOptional(),
        }),
      ),
    },
  },
  description: 'A payslip to modify',
}
export const ModifyPersonRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          Address: z
            .object({
              City: z
                .string()
                .meta({ examples: ['Paris'] })
                .exactOptional(),
              Complement: z
                .string()
                .meta({ examples: ['batiment A'] })
                .exactOptional(),
              Country: z
                .string()
                .meta({ examples: ['France'] })
                .exactOptional(),
              Street: z
                .string()
                .meta({ examples: ['2, rue du chateau'] })
                .exactOptional(),
              ZipCode: z
                .string()
                .meta({ examples: ['75001'] })
                .exactOptional(),
            })
            .exactOptional(),
          ArchivalDate: z
            .string()
            .meta({ examples: ['20160203'] })
            .exactOptional(),
          Birth: z
            .object({
              Date: z
                .int()
                .meta({ examples: [19671231] })
                .exactOptional(),
              Place: z
                .string()
                .meta({ examples: ['Lille'] })
                .exactOptional(),
            })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['my brother'] })
            .exactOptional(),
          Email: z
            .string()
            .meta({ examples: ['bertrand@monmail.com'] })
            .exactOptional(),
          FirstName: z
            .string()
            .meta({ examples: ['Bertrand'] })
            .exactOptional(),
          Mobile: z
            .string()
            .meta({ examples: ['+33606060606'] })
            .exactOptional(),
          Name: z
            .string()
            .meta({ examples: ['Dupond'] })
            .exactOptional(),
          Sex: z
            .enum(['male', 'female'])
            .meta({ examples: ['male'] })
            .exactOptional(),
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
      schema: resolver(
        z.object({
          ClientManagement: z.enum(['no', 'manager', 'adn']).exactOptional(),
          IsAdmin: z
            .boolean()
            .meta({ examples: [true] })
            .exactOptional(),
          Player: z
            .enum(['guest', 'owner', 'manager', 'assistant', 'collaborator'])
            .meta({ examples: ['guest'] }),
          PlayerEnd: z
            .string()
            .meta({ examples: ['20210203'] })
            .exactOptional(),
        }),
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
        z.object({
          Apply: z
            .boolean()
            .meta({ examples: [true] })
            .exactOptional(),
          Groups: z
            .union([
              z.literal('tax'),
              z.literal('wealth management'),
              z.literal('social'),
              z.literal('social manager'),
              z.literal('purchases'),
              z.literal('sales'),
              z.literal('legal'),
              z.literal('accounting'),
            ])
            .meta({ examples: [['social', 'legal']] })
            .exactOptional(),
          IsAdmin: z
            .boolean()
            .meta({ examples: [false] })
            .exactOptional(),
          Role: z
            .enum(['collaborator', 'assistant', 'empty'])
            .meta({ examples: ['collaborator'] })
            .exactOptional(),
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
      schema: resolver(
        z.object({
          About: z
            .string()
            .meta({ examples: ['<b> Mon premier dossier </b>'] })
            .exactOptional(),
          Brand: z
            .string()
            .meta({ examples: ['Renault'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['Peugeot Lyon'] })
            .exactOptional(),
          CompanyTax: z
            .boolean()
            .meta({ examples: [true] })
            .exactOptional(),
          DateIn: z
            .string()
            .meta({ examples: ['20201802'] })
            .exactOptional(),
          DateOut: z
            .string()
            .meta({ examples: ['20201802'] })
            .exactOptional(),
          Designation: z
            .string()
            .meta({ examples: ['peugeot siège'] })
            .exactOptional(),
          Home: z
            .boolean()
            .meta({ examples: ['yes'] })
            .exactOptional(),
          Keywords: z
            .array(z.string())
            .meta({ examples: [['paris', 'clio']] })
            .exactOptional(),
          Level: z
            .enum(['confidential', 'regular', 'public'])
            .meta({ examples: ['confidential'] })
            .exactOptional(),
          Model: z
            .string()
            .meta({ examples: ['Clio'] })
            .exactOptional(),
          RegistrationDate: z
            .string()
            .meta({ examples: ['20181231'] })
            .exactOptional(),
          RegistrationNumber: z
            .string()
            .meta({ examples: ['AA001AA'] })
            .exactOptional(),
          Type: z
            .string()
            .meta({ examples: ['car'] })
            .exactOptional(),
          Value: z
            .number()
            .meta({ examples: [1500.23] })
            .exactOptional(),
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
      schema: resolver(
        z.object({
          Birth: z
            .object({
              City: z
                .string()
                .meta({ examples: ['Créteil'] })
                .exactOptional(),
              Country: z
                .string()
                .meta({ examples: ['FR'] })
                .exactOptional(),
              Date: z
                .string()
                .meta({ examples: ['19800101'] })
                .exactOptional(),
              ZipCode: z
                .string()
                .meta({ examples: ['94000'] })
                .exactOptional(),
            })
            .exactOptional(),
          BirthName: z
            .string()
            .meta({ examples: ['Dupond'] })
            .exactOptional(),
          Email: z
            .string()
            .meta({ examples: ['paule@durand.fr'] })
            .exactOptional(),
          FirstName: z
            .string()
            .meta({ examples: ['Paule'] })
            .exactOptional(),
          IDFile: z
            .object({
              Content64Encoded: z
                .string()
                .meta({ examples: ['PIHFPAH20FBIA='] })
                .exactOptional(),
              Name: z
                .string()
                .meta({ examples: ['id.png'] })
                .exactOptional(),
            })
            .exactOptional(),
          Name: z
            .string()
            .meta({ examples: ['Durand'] })
            .exactOptional(),
          Sex: z.enum(['male', 'female']).exactOptional(),
        }),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        z.object({
          Birth: z
            .object({
              City: z
                .string()
                .meta({ examples: ['Créteil'] })
                .exactOptional(),
              Country: z
                .string()
                .meta({ examples: ['France'] })
                .exactOptional(),
              Date: z
                .string()
                .meta({ examples: ['19800101'] })
                .exactOptional(),
              ZipCode: z
                .string()
                .meta({ examples: ['94000'] })
                .exactOptional(),
            })
            .exactOptional(),
          BirthName: z
            .string()
            .meta({ examples: ['Dupond'] })
            .exactOptional(),
          Email: z
            .string()
            .meta({ examples: ['paule@durand.fr'] })
            .exactOptional(),
          FirstName: z
            .string()
            .meta({ examples: ['Paule'] })
            .exactOptional(),
          IDFile: z.file().exactOptional(),
          Name: z
            .string()
            .meta({ examples: ['Durand'] })
            .exactOptional(),
          Sex: z.enum(['male', 'female']).exactOptional(),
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
      schema: resolver(
        z.object({
          About: z
            .string()
            .meta({ examples: ['<b> Mon premier dossier </b>'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['pieces company'] })
            .exactOptional(),
          Designation: z
            .string()
            .meta({ examples: ['client pièces détachées'] })
            .exactOptional(),
          End: z
            .string()
            .meta({ examples: ['20190101'] })
            .exactOptional(),
          Home: z
            .boolean()
            .meta({ examples: ['yes'] })
            .exactOptional(),
          Keywords: z
            .array(z.string())
            .meta({ examples: [['paris', 'comptabilité']] })
            .exactOptional(),
          Level: z
            .enum(['confidential', 'regular', 'public'])
            .meta({ examples: ['confidential'] })
            .exactOptional(),
          ProviderNumber: z
            .string()
            .meta({ examples: ['13587449420F'] })
            .exactOptional(),
          Start: z
            .string()
            .meta({ examples: ['20180630'] })
            .exactOptional(),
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
      schema: resolver(
        z.object({
          Status: z
            .enum(['waiting', 'ended', 'validated'])
            .meta({ examples: ['waiting'] })
            .exactOptional(),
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
      schema: resolver(
        z.object({
          ContractDate: z
            .string()
            .meta({ examples: ['20190202'] })
            .exactOptional(),
          ContractDuration: z
            .string()
            .meta({ examples: ['6 mois'] })
            .exactOptional(),
          ContractualChange: z
            .string()
            .meta({ examples: ['augmentation'] })
            .exactOptional(),
          Position: z
            .string()
            .meta({ examples: ['cadre'] })
            .exactOptional(),
          WageDevelopments: z
            .float32()
            .meta({ examples: [1548.63] })
            .exactOptional(),
        }),
      ),
    },
  },
  description: 'A social contract to modify',
}
export const ModifySocialDeclarationRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          Amount: z
            .float32()
            .meta({ examples: [132.63] })
            .exactOptional(),
          DeclarationDate: z
            .string()
            .meta({ examples: ['20160801'] })
            .exactOptional(),
        }),
      ),
    },
  },
  description: 'A  Social Declaration to modify',
}
export const ModifySocialRegimeRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          About: z
            .string()
            .meta({ examples: ['<b> Mon premier dossier </b>'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['pieces company'] })
            .exactOptional(),
          Designation: z
            .string()
            .meta({ examples: ['client pièces détachées'] })
            .exactOptional(),
          End: z
            .string()
            .meta({ examples: ['20190101'] })
            .exactOptional(),
          Home: z
            .boolean()
            .meta({ examples: ['yes'] })
            .exactOptional(),
          Keywords: z
            .array(z.string())
            .meta({ examples: [['paris', 'comptabilité']] })
            .exactOptional(),
          Level: z
            .enum(['confidential', 'regular', 'public'])
            .meta({ examples: ['confidential'] })
            .exactOptional(),
          Periodicity: z
            .enum(['monthly', 'quarterly', 'half-yearly', 'annual', 'null'])
            .meta({ examples: ['monthly'] })
            .exactOptional(),
          Start: z
            .string()
            .meta({ examples: ['20180630'] })
            .exactOptional(),
          Type: z
            .enum(['mandatory', 'optional', 'null'])
            .meta({ examples: ['mandatory'] })
            .exactOptional(),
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
      schema: resolver(
        z.object({
          Logo: z
            .object({
              Content64Encoded: z
                .string()
                .meta({ examples: ['NIFHAZFA07GA='] })
                .exactOptional(),
              Name: z
                .string()
                .meta({ examples: ['toto.png'] })
                .exactOptional(),
            })
            .exactOptional(),
          Name: z
            .string()
            .meta({ examples: ['Mon Entreprise'] })
            .exactOptional(),
          TemplateSpaceId: z
            .string()
            .meta({ examples: ['PHAOH8486'] })
            .exactOptional(),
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
      schema: resolver(
        z.object({
          About: z
            .string()
            .meta({ examples: ['<b> Mon premier dossier </b>'] })
            .exactOptional(),
          ArchivalDate: z
            .string()
            .meta({ examples: ['20160203'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['pieces company'] })
            .exactOptional(),
          Designation: z
            .string()
            .meta({ examples: ['taxes foncières'] })
            .exactOptional(),
          End: z
            .string()
            .meta({ examples: ['20190101'] })
            .exactOptional(),
          Home: z
            .boolean()
            .meta({ examples: ['yes'] })
            .exactOptional(),
          Keywords: z
            .array(z.string())
            .meta({ examples: [['paris', 'comptabilité']] })
            .exactOptional(),
          Level: z
            .enum(['confidential', 'regular', 'public'])
            .meta({ examples: ['confidential'] })
            .exactOptional(),
          Start: z
            .string()
            .meta({ examples: ['20180630'] })
            .exactOptional(),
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
      schema: resolver(
        z.object({
          Begin: z
            .string()
            .meta({ examples: ['20160801'] })
            .exactOptional(),
          CollectedVAT: z
            .float32()
            .meta({ examples: [1548.63] })
            .exactOptional(),
          CreditVAT: z
            .float32()
            .meta({ examples: [400.5] })
            .exactOptional(),
          DeductibleVAT: z
            .float32()
            .meta({ examples: [20.5] })
            .exactOptional(),
          End: z
            .string()
            .meta({ examples: ['20160831'] })
            .exactOptional(),
          ExemptTurnover: z
            .float32()
            .meta({ examples: [132.63] })
            .exactOptional(),
          Number: z
            .string()
            .meta({ examples: ['153126'] })
            .exactOptional(),
          PayableVAT: z
            .float32()
            .meta({ examples: [2000.5] })
            .exactOptional(),
          TaxableTurnover: z
            .float32()
            .meta({ examples: [1352.63] })
            .exactOptional(),
        }),
      ),
    },
  },
  description: 'A VAT Declaration to modify',
}
export const OtherTaxRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        z.xor([
          z.object({
            Amount: z
              .float32()
              .meta({ examples: [132.63] })
              .exactOptional(),
            DeclarationDate: z
              .string()
              .meta({ examples: ['20160801'] })
              .exactOptional(),
            DocumentId: z
              .string()
              .meta({ examples: ['PBUFBAUBF1531'] })
              .exactOptional(),
            Reference: z
              .string()
              .meta({ examples: ['décla CFE'] })
              .exactOptional(),
          }),
          z.object({
            Accounting: z
              .object({
                AccountedOn: z
                  .string()
                  .meta({ examples: ['20181202'] })
                  .exactOptional(),
                Workbook: z
                  .enum([
                    'customer',
                    'provider',
                    'bank',
                    'cashWoucher',
                    'fiscal',
                    'insurance',
                    'social',
                    'other',
                    'permanent',
                  ])
                  .meta({ examples: ['fiscal'] })
                  .exactOptional(),
                YearMonth: z
                  .string()
                  .meta({ examples: [201902] })
                  .exactOptional(),
              })
              .exactOptional(),
            Amount: z
              .float32()
              .meta({ examples: [132.63] })
              .exactOptional(),
            Author: z
              .string()
              .meta({ examples: ['Antoine Dupond'] })
              .exactOptional(),
            Code: z
              .string()
              .meta({ examples: ['COD'] })
              .exactOptional(),
            Comment: z
              .string()
              .meta({ examples: ['my document'] })
              .exactOptional(),
            Date: z
              .string()
              .meta({ examples: ['20161203'] })
              .exactOptional(),
            DeclarationDate: z
              .string()
              .meta({ examples: ['20160801'] })
              .exactOptional(),
            File: z
              .object({
                Content64Encoded: z
                  .string()
                  .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
                  .exactOptional(),
                Name: z
                  .string()
                  .meta({ examples: ['MonDocument.pdf'] })
                  .exactOptional(),
              })
              .exactOptional(),
            Reference: z
              .string()
              .meta({ examples: ['décla CFE'] })
              .exactOptional(),
            Title: z
              .string()
              .meta({ examples: ['Facture décembre'] })
              .exactOptional(),
          }),
        ]),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        z.object({
          Accounting: z
            .object({
              AccountedOn: z
                .string()
                .meta({ examples: ['20181202'] })
                .exactOptional(),
              Workbook: z
                .enum([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ])
                .meta({ examples: ['fiscal'] })
                .exactOptional(),
              YearMonth: z
                .string()
                .meta({ examples: [201902] })
                .exactOptional(),
            })
            .exactOptional(),
          Amount: z
            .float32()
            .meta({ examples: [132.63] })
            .exactOptional(),
          Author: z
            .string()
            .meta({ examples: ['Antoine Dupond'] })
            .exactOptional(),
          Code: z
            .string()
            .meta({ examples: ['COD'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['my document'] })
            .exactOptional(),
          Date: z
            .string()
            .meta({ examples: ['20161203'] })
            .exactOptional(),
          DeclarationDate: z
            .string()
            .meta({ examples: ['20160801'] })
            .exactOptional(),
          File: z.file().exactOptional(),
          Reference: z
            .string()
            .meta({ examples: ['décla CFE'] })
            .exactOptional(),
          Title: z
            .string()
            .meta({ examples: ['Facture décembre'] })
            .exactOptional(),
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
      schema: resolver(
        z.object({
          Groups: z
            .union([z.literal('tax'), z.literal('wealth management'), z.literal('legal')])
            .meta({ examples: [['tax', 'legal']] })
            .exactOptional(),
          Role: z
            .enum(['collaborator', 'manager'])
            .meta({ examples: ['collaborator'] })
            .exactOptional(),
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
      schema: resolver(
        z.object({
          Comment: z
            .string()
            .meta({ examples: ['mon compte google'] })
            .exactOptional(),
          Designation: z
            .string()
            .meta({ examples: ['compte google'] })
            .exactOptional(),
          Ident: z
            .string()
            .meta({ examples: ['test'] })
            .exactOptional(),
          Link: z
            .string()
            .meta({ examples: ['www.google.fr'] })
            .exactOptional(),
          Password: z
            .string()
            .meta({ examples: ['azerty'] })
            .exactOptional(),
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
      schema: resolver(
        z.xor([
          z.object({
            Begin: z
              .string()
              .meta({ examples: ['20160801'] })
              .exactOptional(),
            DocumentId: z
              .string()
              .meta({ examples: ['PBUFBAUBF1531'] })
              .exactOptional(),
            EmployeeContributions: z
              .float32()
              .meta({ examples: [2000.5] })
              .exactOptional(),
            EmployerContributions: z
              .float32()
              .meta({ examples: [400.5] })
              .exactOptional(),
            End: z
              .string()
              .meta({ examples: ['20160831'] })
              .exactOptional(),
            FixedGrossAmount: z
              .float32()
              .meta({ examples: [1352.63] })
              .exactOptional(),
            NetAmount: z
              .float32()
              .meta({ examples: [1005.63] })
              .exactOptional(),
            TotalGrossAmount: z
              .float32()
              .meta({ examples: [1548.63] })
              .exactOptional(),
            Vacation: z
              .float32()
              .meta({ examples: [20.5] })
              .exactOptional(),
            VariableGrossAmount: z
              .float32()
              .meta({ examples: [132.63] })
              .exactOptional(),
          }),
          z.object({
            Accounting: z
              .object({
                AccountedOn: z
                  .string()
                  .meta({ examples: ['20181202'] })
                  .exactOptional(),
                Workbook: z
                  .enum([
                    'customer',
                    'provider',
                    'bank',
                    'cashWoucher',
                    'fiscal',
                    'insurance',
                    'social',
                    'other',
                    'permanent',
                  ])
                  .meta({ examples: ['fiscal'] })
                  .exactOptional(),
                YearMonth: z
                  .string()
                  .meta({ examples: [201902] })
                  .exactOptional(),
              })
              .exactOptional(),
            Author: z
              .string()
              .meta({ examples: ['Antoine Dupond'] })
              .exactOptional(),
            Begin: z
              .string()
              .meta({ examples: ['20160801'] })
              .exactOptional(),
            Code: z
              .string()
              .meta({ examples: ['COD'] })
              .exactOptional(),
            Comment: z
              .string()
              .meta({ examples: ['my document'] })
              .exactOptional(),
            Date: z
              .string()
              .meta({ examples: ['20161203'] })
              .exactOptional(),
            EmployeeContributions: z
              .float32()
              .meta({ examples: [2000.5] })
              .exactOptional(),
            EmployerContributions: z
              .float32()
              .meta({ examples: [400.5] })
              .exactOptional(),
            End: z
              .string()
              .meta({ examples: ['20160831'] })
              .exactOptional(),
            File: z
              .object({
                Content64Encoded: z
                  .string()
                  .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
                  .exactOptional(),
                Name: z
                  .string()
                  .meta({ examples: ['MonDocument.pdf'] })
                  .exactOptional(),
              })
              .exactOptional(),
            FixedGrossAmount: z
              .float32()
              .meta({ examples: [1352.63] })
              .exactOptional(),
            NetAmount: z
              .float32()
              .meta({ examples: [1005.63] })
              .exactOptional(),
            Title: z
              .string()
              .meta({ examples: ['Facture décembre'] })
              .exactOptional(),
            TotalGrossAmount: z
              .float32()
              .meta({ examples: [1548.63] })
              .exactOptional(),
            Vacation: z
              .float32()
              .meta({ examples: [20.5] })
              .exactOptional(),
            VariableGrossAmount: z
              .float32()
              .meta({ examples: [132.63] })
              .exactOptional(),
          }),
        ]),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        z.object({
          Accounting: z
            .object({
              AccountedOn: z
                .string()
                .meta({ examples: ['20181202'] })
                .exactOptional(),
              Workbook: z
                .enum([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ])
                .meta({ examples: ['fiscal'] })
                .exactOptional(),
              YearMonth: z
                .string()
                .meta({ examples: [201902] })
                .exactOptional(),
            })
            .exactOptional(),
          Author: z
            .string()
            .meta({ examples: ['Antoine Dupond'] })
            .exactOptional(),
          Begin: z
            .string()
            .meta({ examples: ['20160801'] })
            .exactOptional(),
          Code: z
            .string()
            .meta({ examples: ['COD'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['my document'] })
            .exactOptional(),
          Date: z
            .string()
            .meta({ examples: ['20161203'] })
            .exactOptional(),
          EmployeeContributions: z
            .float32()
            .meta({ examples: [2000.5] })
            .exactOptional(),
          EmployerContributions: z
            .float32()
            .meta({ examples: [400.5] })
            .exactOptional(),
          End: z
            .string()
            .meta({ examples: ['20160831'] })
            .exactOptional(),
          File: z.file().exactOptional(),
          FixedGrossAmount: z
            .float32()
            .meta({ examples: [1352.63] })
            .exactOptional(),
          NetAmount: z
            .float32()
            .meta({ examples: [1005.63] })
            .exactOptional(),
          Title: z
            .string()
            .meta({ examples: ['Facture décembre'] })
            .exactOptional(),
          TotalGrossAmount: z
            .float32()
            .meta({ examples: [1548.63] })
            .exactOptional(),
          Vacation: z
            .float32()
            .meta({ examples: [20.5] })
            .exactOptional(),
          VariableGrossAmount: z
            .float32()
            .meta({ examples: [132.63] })
            .exactOptional(),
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
      schema: resolver(
        z.array(
          z.intersection(
            PaySlipSchema,
            z.object({
              File: z
                .object({
                  Content64Encoded: z
                    .string()
                    .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
                    .exactOptional(),
                  Name: z
                    .string()
                    .meta({ examples: ['Ma fiche de salaire'] })
                    .exactOptional(),
                })
                .exactOptional(),
            }),
          ),
        ),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        z.array(z.intersection(PaySlipSchema, z.object({ File: z.file().exactOptional() }))),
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
        z.xor([
          z.object({
            Begin: z
              .string()
              .meta({ examples: ['20160801'] })
              .exactOptional(),
            DocumentId: z
              .string()
              .meta({ examples: ['PBUFBAUBF1531'] })
              .exactOptional(),
            EmployeeContributions: z
              .float32()
              .meta({ examples: [1352.63] })
              .exactOptional(),
            EmployerContributions: z
              .float32()
              .meta({ examples: [132.63] })
              .exactOptional(),
            End: z
              .string()
              .meta({ examples: ['20160831'] })
              .exactOptional(),
            NetAmount: z
              .float32()
              .meta({ examples: [1005.63] })
              .exactOptional(),
            TotalGrossAmount: z
              .float32()
              .meta({ examples: [1548.63] })
              .exactOptional(),
          }),
          z.object({
            Accounting: z
              .object({
                AccountedOn: z
                  .string()
                  .meta({ examples: ['20181202'] })
                  .exactOptional(),
                Workbook: z
                  .enum([
                    'customer',
                    'provider',
                    'bank',
                    'cashWoucher',
                    'fiscal',
                    'insurance',
                    'social',
                    'other',
                    'permanent',
                  ])
                  .meta({ examples: ['fiscal'] })
                  .exactOptional(),
                YearMonth: z
                  .string()
                  .meta({ examples: [201902] })
                  .exactOptional(),
              })
              .exactOptional(),
            Author: z
              .string()
              .meta({ examples: ['Antoine Dupond'] })
              .exactOptional(),
            Begin: z
              .string()
              .meta({ examples: ['20160801'] })
              .exactOptional(),
            Code: z
              .string()
              .meta({ examples: ['COD'] })
              .exactOptional(),
            Comment: z
              .string()
              .meta({ examples: ['my document'] })
              .exactOptional(),
            Date: z
              .string()
              .meta({ examples: ['20161203'] })
              .exactOptional(),
            EmployeeContributions: z
              .float32()
              .meta({ examples: [1352.63] })
              .exactOptional(),
            EmployerContributions: z
              .float32()
              .meta({ examples: [132.63] })
              .exactOptional(),
            End: z
              .string()
              .meta({ examples: ['20160831'] })
              .exactOptional(),
            File: z
              .object({
                Content64Encoded: z
                  .string()
                  .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
                  .exactOptional(),
                Name: z
                  .string()
                  .meta({ examples: ['MonDocument.pdf'] })
                  .exactOptional(),
              })
              .exactOptional(),
            NetAmount: z
              .float32()
              .meta({ examples: [1005.63] })
              .exactOptional(),
            Title: z
              .string()
              .meta({ examples: ['Facture décembre'] })
              .exactOptional(),
            TotalGrossAmount: z
              .float32()
              .meta({ examples: [1548.63] })
              .exactOptional(),
          }),
        ]),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        z.object({
          Accounting: z
            .object({
              AccountedOn: z
                .string()
                .meta({ examples: ['20181202'] })
                .exactOptional(),
              Workbook: z
                .enum([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ])
                .meta({ examples: ['fiscal'] })
                .exactOptional(),
              YearMonth: z
                .string()
                .meta({ examples: [201902] })
                .exactOptional(),
            })
            .exactOptional(),
          Author: z
            .string()
            .meta({ examples: ['Antoine Dupond'] })
            .exactOptional(),
          Begin: z
            .string()
            .meta({ examples: ['20160801'] })
            .exactOptional(),
          Code: z
            .string()
            .meta({ examples: ['COD'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['my document'] })
            .exactOptional(),
          Date: z
            .string()
            .meta({ examples: ['20161203'] })
            .exactOptional(),
          EmployeeContributions: z
            .float32()
            .meta({ examples: [1352.63] })
            .exactOptional(),
          EmployerContributions: z
            .float32()
            .meta({ examples: [132.63] })
            .exactOptional(),
          End: z
            .string()
            .meta({ examples: ['20160831'] })
            .exactOptional(),
          File: z.file().exactOptional(),
          NetAmount: z
            .float32()
            .meta({ examples: [1005.63] })
            .exactOptional(),
          Title: z
            .string()
            .meta({ examples: ['Facture décembre'] })
            .exactOptional(),
          TotalGrossAmount: z
            .float32()
            .meta({ examples: [1548.63] })
            .exactOptional(),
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
      schema: resolver(
        z.object({
          Address: z
            .object({
              City: z
                .string()
                .meta({ examples: ['Paris'] })
                .exactOptional(),
              Complement: z
                .string()
                .meta({ examples: ['batiment A'] })
                .exactOptional(),
              Country: z
                .string()
                .meta({ examples: ['France'] })
                .exactOptional(),
              Street: z
                .string()
                .meta({ examples: ['2, rue du chateau'] })
                .exactOptional(),
              ZipCode: z
                .string()
                .meta({ examples: ['75001'] })
                .exactOptional(),
            })
            .exactOptional(),
          ArchivalDate: z
            .string()
            .meta({ examples: ['20160203'] })
            .exactOptional(),
          Birth: z
            .object({
              Date: z
                .int()
                .meta({ examples: [19671231] })
                .exactOptional(),
              Place: z
                .string()
                .meta({ examples: ['Lille'] })
                .exactOptional(),
            })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['my brother'] })
            .exactOptional(),
          Email: z
            .string()
            .meta({ examples: ['bertrand@monmail.com'] })
            .exactOptional(),
          FirstName: z
            .string()
            .meta({ examples: ['Bertrand'] })
            .exactOptional(),
          Mobile: z
            .string()
            .meta({ examples: ['+33606060606'] })
            .exactOptional(),
          Name: z
            .string()
            .meta({ examples: ['Dupond'] })
            .exactOptional(),
          Sex: z
            .enum(['male', 'female'])
            .meta({ examples: ['male'] })
            .exactOptional(),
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
      schema: resolver(
        z.object({
          About: z
            .string()
            .meta({ examples: ['<b> Mon premier dossier </b>'] })
            .exactOptional(),
          ArchivalDate: z
            .string()
            .meta({ examples: ['20160203'] })
            .exactOptional(),
          Designation: z
            .string()
            .meta({ examples: ['My Portfolio'] })
            .exactOptional(),
          Home: z
            .boolean()
            .meta({ examples: ['yes'] })
            .exactOptional(),
          Keywords: z
            .array(z.string())
            .meta({ examples: [['paris', 'comptabilité']] })
            .exactOptional(),
          Level: z
            .enum(['confidential', 'regular', 'public'])
            .meta({ examples: ['confidential'] })
            .exactOptional(),
          Name: z
            .string()
            .meta({ examples: ['Dupond'] })
            .exactOptional(),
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
      schema: resolver(
        z.object({
          About: z
            .string()
            .meta({ examples: ['<b> Mon premier dossier </b>'] })
            .exactOptional(),
          Brand: z
            .string()
            .meta({ examples: ['Renault'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['Peugeot Lyon'] })
            .exactOptional(),
          CompanyTax: z
            .boolean()
            .meta({ examples: [true] })
            .exactOptional(),
          DateIn: z
            .string()
            .meta({ examples: ['20201802'] })
            .exactOptional(),
          DateOut: z
            .string()
            .meta({ examples: ['20201802'] })
            .exactOptional(),
          Designation: z
            .string()
            .meta({ examples: ['peugeot siège'] })
            .exactOptional(),
          Home: z
            .boolean()
            .meta({ examples: ['yes'] })
            .exactOptional(),
          Keywords: z
            .array(z.string())
            .meta({ examples: [['paris', 'clio']] })
            .exactOptional(),
          Level: z
            .enum(['confidential', 'regular', 'public'])
            .meta({ examples: ['confidential'] })
            .exactOptional(),
          Model: z
            .string()
            .meta({ examples: ['Clio'] })
            .exactOptional(),
          RegistrationDate: z
            .string()
            .meta({ examples: ['20181231'] })
            .exactOptional(),
          RegistrationNumber: z
            .string()
            .meta({ examples: ['AA001AA'] })
            .exactOptional(),
          Type: z
            .string()
            .meta({ examples: ['car'] })
            .exactOptional(),
          Value: z
            .number()
            .meta({ examples: [1500.23] })
            .exactOptional(),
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
      schema: resolver(
        z.object({
          Birth: z
            .object({
              City: z
                .string()
                .meta({ examples: ['Créteil'] })
                .exactOptional(),
              Country: z
                .string()
                .meta({ examples: ['FR'] })
                .exactOptional(),
              Date: z
                .string()
                .meta({ examples: ['19800101'] })
                .exactOptional(),
              ZipCode: z
                .string()
                .meta({ examples: ['94000'] })
                .exactOptional(),
            })
            .exactOptional(),
          BirthName: z
            .string()
            .meta({ examples: ['Dupond'] })
            .exactOptional(),
          Email: z
            .string()
            .meta({ examples: ['paule@durand.fr'] })
            .exactOptional(),
          FirstName: z
            .string()
            .meta({ examples: ['Paule'] })
            .exactOptional(),
          IDFile: z
            .object({
              Content64Encoded: z
                .string()
                .meta({ examples: ['PIHFPAH20FBIA='] })
                .exactOptional(),
              Name: z
                .string()
                .meta({ examples: ['id.png'] })
                .exactOptional(),
            })
            .exactOptional(),
          Name: z
            .string()
            .meta({ examples: ['Durand'] })
            .exactOptional(),
          Sex: z.enum(['male', 'female']).exactOptional(),
        }),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        z.object({
          Birth: z
            .object({
              City: z
                .string()
                .meta({ examples: ['Créteil'] })
                .exactOptional(),
              Country: z
                .string()
                .meta({ examples: ['France'] })
                .exactOptional(),
              Date: z
                .string()
                .meta({ examples: ['19800101'] })
                .exactOptional(),
              ZipCode: z
                .string()
                .meta({ examples: ['94000'] })
                .exactOptional(),
            })
            .exactOptional(),
          BirthName: z
            .string()
            .meta({ examples: ['Dupond'] })
            .exactOptional(),
          Email: z
            .string()
            .meta({ examples: ['paule@durand.fr'] })
            .exactOptional(),
          FirstName: z
            .string()
            .meta({ examples: ['Paule'] })
            .exactOptional(),
          IDFile: z.file().exactOptional(),
          Name: z
            .string()
            .meta({ examples: ['Durand'] })
            .exactOptional(),
          Sex: z.enum(['male', 'female']).exactOptional(),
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
      schema: resolver(
        z.object({
          About: z
            .string()
            .meta({ examples: ['<b> Mon premier dossier </b>'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['pieces company'] })
            .exactOptional(),
          Designation: z
            .string()
            .meta({ examples: ['client pièces détachées'] })
            .exactOptional(),
          End: z
            .string()
            .meta({ examples: ['20190101'] })
            .exactOptional(),
          Home: z
            .boolean()
            .meta({ examples: ['yes'] })
            .exactOptional(),
          Keywords: z
            .array(z.string())
            .meta({ examples: [['paris', 'comptabilité']] })
            .exactOptional(),
          Level: z
            .enum(['confidential', 'regular', 'public'])
            .meta({ examples: ['confidential'] })
            .exactOptional(),
          ProviderNumber: z
            .string()
            .meta({ examples: ['13587449420F'] })
            .exactOptional(),
          Start: z
            .string()
            .meta({ examples: ['20180630'] })
            .exactOptional(),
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
      schema: resolver(
        z.object({
          Code: z
            .string()
            .meta({ examples: ['OJFOA'] })
            .exactOptional(),
          Secret: z
            .string()
            .meta({ examples: [123456] })
            .exactOptional(),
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
      schema: resolver(
        z.object({
          File: z
            .object({
              Content64Encoded: z
                .string()
                .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
                .exactOptional(),
              Name: z
                .string()
                .meta({ examples: ['MonDocument.pdf'] })
                .exactOptional(),
            })
            .exactOptional(),
        }),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        z.object({
          File: z.file().exactOptional(),
          Name: z
            .string()
            .meta({ examples: ['Facture décembre'] })
            .exactOptional(),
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
      schema: resolver(
        z.object({
          Contact: z
            .string()
            .meta({ examples: ['Dupond'] })
            .exactOptional(),
          Message: z
            .string()
            .meta({ examples: ["<p> Bienvenue dans l'espace de l'envtreprise SOCIETE </p>"] })
            .exactOptional(),
          Signature: z
            .string()
            .meta({ examples: ['cordialement'] })
            .exactOptional(),
          Subject: z
            .string()
            .meta({ examples: ['invitation sur le coffre'] })
            .exactOptional(),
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
      schema: resolver(
        z.xor([
          z.object({
            ContractDate: z
              .string()
              .meta({ examples: ['20190202'] })
              .exactOptional(),
            ContractDuration: z
              .string()
              .meta({ examples: ['6 mois'] })
              .exactOptional(),
            ContractualChange: z
              .string()
              .meta({ examples: ['augmentation'] })
              .exactOptional(),
            DocumentId: z
              .string()
              .meta({ examples: ['PBUFBAUBF1531'] })
              .exactOptional(),
            Position: z
              .string()
              .meta({ examples: ['cadre'] })
              .exactOptional(),
            WageDevelopments: z
              .float32()
              .meta({ examples: [1548.63] })
              .exactOptional(),
          }),
          z.object({
            Accounting: z
              .object({
                AccountedOn: z
                  .string()
                  .meta({ examples: ['20181202'] })
                  .exactOptional(),
                Workbook: z
                  .enum([
                    'customer',
                    'provider',
                    'bank',
                    'cashWoucher',
                    'fiscal',
                    'insurance',
                    'social',
                    'other',
                    'permanent',
                  ])
                  .meta({ examples: ['fiscal'] })
                  .exactOptional(),
                YearMonth: z
                  .string()
                  .meta({ examples: [201902] })
                  .exactOptional(),
              })
              .exactOptional(),
            Author: z
              .string()
              .meta({ examples: ['Antoine Dupond'] })
              .exactOptional(),
            Code: z
              .string()
              .meta({ examples: ['COD'] })
              .exactOptional(),
            Comment: z
              .string()
              .meta({ examples: ['my document'] })
              .exactOptional(),
            ContractDate: z
              .string()
              .meta({ examples: ['20190202'] })
              .exactOptional(),
            ContractDuration: z
              .string()
              .meta({ examples: ['6 mois'] })
              .exactOptional(),
            ContractualChange: z
              .string()
              .meta({ examples: ['augmentation'] })
              .exactOptional(),
            Date: z
              .string()
              .meta({ examples: ['20161203'] })
              .exactOptional(),
            File: z
              .object({
                Content64Encoded: z
                  .string()
                  .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
                  .exactOptional(),
                Name: z
                  .string()
                  .meta({ examples: ['MonDocument.pdf'] })
                  .exactOptional(),
              })
              .exactOptional(),
            Position: z
              .string()
              .meta({ examples: ['cadre'] })
              .exactOptional(),
            Title: z
              .string()
              .meta({ examples: ['Facture décembre'] })
              .exactOptional(),
            WageDevelopments: z
              .float32()
              .meta({ examples: [1548.63] })
              .exactOptional(),
          }),
        ]),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        z.object({
          Accounting: z
            .object({
              AccountedOn: z
                .string()
                .meta({ examples: ['20181202'] })
                .exactOptional(),
              Workbook: z
                .enum([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ])
                .meta({ examples: ['fiscal'] })
                .exactOptional(),
              YearMonth: z
                .string()
                .meta({ examples: [201902] })
                .exactOptional(),
            })
            .exactOptional(),
          Author: z
            .string()
            .meta({ examples: ['Antoine Dupond'] })
            .exactOptional(),
          Code: z
            .string()
            .meta({ examples: ['COD'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['my document'] })
            .exactOptional(),
          ContractDate: z
            .string()
            .meta({ examples: ['20190202'] })
            .exactOptional(),
          ContractDuration: z
            .string()
            .meta({ examples: ['6 mois'] })
            .exactOptional(),
          ContractualChange: z
            .string()
            .meta({ examples: ['augmentation'] })
            .exactOptional(),
          Date: z
            .string()
            .meta({ examples: ['20161203'] })
            .exactOptional(),
          File: z.file().exactOptional(),
          Position: z
            .string()
            .meta({ examples: ['cadre'] })
            .exactOptional(),
          Title: z
            .string()
            .meta({ examples: ['Facture décembre'] })
            .exactOptional(),
          WageDevelopments: z
            .float32()
            .meta({ examples: [1548.63] })
            .exactOptional(),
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
      schema: resolver(
        z.xor([
          z.object({
            Amount: z
              .float32()
              .meta({ examples: [132.63] })
              .exactOptional(),
            DeclarationDate: z
              .string()
              .meta({ examples: ['20160801'] })
              .exactOptional(),
            DocumentId: z
              .string()
              .meta({ examples: ['PBUFBAUBF1531'] })
              .exactOptional(),
          }),
          z.object({
            Accounting: z
              .object({
                AccountedOn: z
                  .string()
                  .meta({ examples: ['20181202'] })
                  .exactOptional(),
                Workbook: z
                  .enum([
                    'customer',
                    'provider',
                    'bank',
                    'cashWoucher',
                    'fiscal',
                    'insurance',
                    'social',
                    'other',
                    'permanent',
                  ])
                  .meta({ examples: ['fiscal'] })
                  .exactOptional(),
                YearMonth: z
                  .string()
                  .meta({ examples: [201902] })
                  .exactOptional(),
              })
              .exactOptional(),
            Amount: z
              .float32()
              .meta({ examples: [132.63] })
              .exactOptional(),
            Author: z
              .string()
              .meta({ examples: ['Antoine Dupond'] })
              .exactOptional(),
            Code: z
              .string()
              .meta({ examples: ['COD'] })
              .exactOptional(),
            Comment: z
              .string()
              .meta({ examples: ['my document'] })
              .exactOptional(),
            Date: z
              .string()
              .meta({ examples: ['20161203'] })
              .exactOptional(),
            DeclarationDate: z
              .string()
              .meta({ examples: ['20160801'] })
              .exactOptional(),
            File: z
              .object({
                Content64Encoded: z
                  .string()
                  .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
                  .exactOptional(),
                Name: z
                  .string()
                  .meta({ examples: ['MonDocument.pdf'] })
                  .exactOptional(),
              })
              .exactOptional(),
            Title: z
              .string()
              .meta({ examples: ['Facture décembre'] })
              .exactOptional(),
          }),
        ]),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        z.object({
          Accounting: z
            .object({
              AccountedOn: z
                .string()
                .meta({ examples: ['20181202'] })
                .exactOptional(),
              Workbook: z
                .enum([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ])
                .meta({ examples: ['fiscal'] })
                .exactOptional(),
              YearMonth: z
                .string()
                .meta({ examples: [201902] })
                .exactOptional(),
            })
            .exactOptional(),
          Amount: z
            .float32()
            .meta({ examples: [132.63] })
            .exactOptional(),
          Author: z
            .string()
            .meta({ examples: ['Antoine Dupond'] })
            .exactOptional(),
          Code: z
            .string()
            .meta({ examples: ['COD'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['my document'] })
            .exactOptional(),
          Date: z
            .string()
            .meta({ examples: ['20161203'] })
            .exactOptional(),
          DeclarationDate: z
            .string()
            .meta({ examples: ['20160801'] })
            .exactOptional(),
          File: z.file().exactOptional(),
          Title: z
            .string()
            .meta({ examples: ['Facture décembre'] })
            .exactOptional(),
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
      schema: resolver(
        z.object({
          About: z
            .string()
            .meta({ examples: ['<b> Mon premier dossier </b>'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['pieces company'] })
            .exactOptional(),
          Designation: z
            .string()
            .meta({ examples: ['client pièces détachées'] })
            .exactOptional(),
          End: z
            .string()
            .meta({ examples: ['20190101'] })
            .exactOptional(),
          Home: z
            .boolean()
            .meta({ examples: ['yes'] })
            .exactOptional(),
          Keywords: z
            .array(z.string())
            .meta({ examples: [['paris', 'comptabilité']] })
            .exactOptional(),
          Level: z
            .enum(['confidential', 'regular', 'public'])
            .meta({ examples: ['confidential'] })
            .exactOptional(),
          Periodicity: z
            .enum(['monthly', 'quarterly', 'half-yearly', 'annual', 'null'])
            .meta({ examples: ['monthly'] })
            .exactOptional(),
          Start: z
            .string()
            .meta({ examples: ['20180630'] })
            .exactOptional(),
          Type: z
            .enum(['mandatory', 'optional', 'null'])
            .meta({ examples: ['mandatory'] })
            .exactOptional(),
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
      schema: resolver(
        z.object({
          LegalStatut: z
            .string()
            .meta({ examples: ['SA'] })
            .exactOptional(),
          Logo: z
            .object({
              Content64Encoded: z
                .string()
                .meta({ examples: ['NIFHAZFA07GA='] })
                .exactOptional(),
              Name: z
                .string()
                .meta({ examples: ['toto.png'] })
                .exactOptional(),
            })
            .exactOptional(),
          Name: z
            .string()
            .meta({ examples: ['Mon Entreprise'] })
            .exactOptional(),
          RegistrationNumber: z
            .string()
            .meta({ examples: [5146486846] })
            .exactOptional(),
          TemplateSpaceId: z
            .string()
            .meta({ examples: ['PKOJOFOFKAOKF'] })
            .exactOptional(),
          Type: z
            .enum(['enterprise', 'company', 'association'])
            .meta({ examples: ['company'] })
            .exactOptional(),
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
      schema: resolver(
        z.object({
          Code: z
            .string()
            .meta({ examples: ['COD'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['my first code'] })
            .exactOptional(),
          Label: z
            .string()
            .meta({ examples: ['code 1'] })
            .exactOptional(),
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
      schema: resolver(
        z.object({
          About: z
            .string()
            .meta({ examples: ['<b> Mon premier dossier </b>'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['ogm of the company'] })
            .exactOptional(),
          Designation: z
            .string()
            .meta({ examples: ['année 2019'] })
            .exactOptional(),
          End: z
            .string()
            .meta({ examples: ['20181231'] })
            .exactOptional(),
          Home: z
            .boolean()
            .meta({ examples: ['yes'] })
            .exactOptional(),
          Keywords: z
            .array(z.string())
            .meta({ examples: [['paris', 'comptabilité']] })
            .exactOptional(),
          Level: z
            .enum(['confidential', 'regular', 'public'])
            .meta({ examples: ['confidential'] })
            .exactOptional(),
          Start: z
            .string()
            .meta({ examples: ['20180101'] })
            .exactOptional(),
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
      schema: resolver(
        z.xor([
          z.object({
            Begin: z
              .string()
              .meta({ examples: ['20160801'] })
              .exactOptional(),
            CollectedVAT: z
              .float32()
              .meta({ examples: [1548.63] })
              .exactOptional(),
            CreditVAT: z
              .float32()
              .meta({ examples: [400.5] })
              .exactOptional(),
            DeductibleVAT: z
              .float32()
              .meta({ examples: [20.5] })
              .exactOptional(),
            DocumentId: z
              .string()
              .meta({ examples: ['PBUFBAUBF1531'] })
              .exactOptional(),
            End: z
              .string()
              .meta({ examples: ['20160831'] })
              .exactOptional(),
            ExemptTurnover: z
              .float32()
              .meta({ examples: [132.63] })
              .exactOptional(),
            Number: z
              .string()
              .meta({ examples: ['153126'] })
              .exactOptional(),
            PayableVAT: z
              .float32()
              .meta({ examples: [2000.5] })
              .exactOptional(),
            TaxableTurnover: z
              .float32()
              .meta({ examples: [1352.63] })
              .exactOptional(),
          }),
          z.object({
            Accounting: z
              .object({
                AccountedOn: z
                  .string()
                  .meta({ examples: ['20181202'] })
                  .exactOptional(),
                Workbook: z
                  .enum([
                    'customer',
                    'provider',
                    'bank',
                    'cashWoucher',
                    'fiscal',
                    'insurance',
                    'social',
                    'other',
                    'permanent',
                  ])
                  .meta({ examples: ['fiscal'] })
                  .exactOptional(),
                YearMonth: z
                  .string()
                  .meta({ examples: [201902] })
                  .exactOptional(),
              })
              .exactOptional(),
            Author: z
              .string()
              .meta({ examples: ['Antoine Dupond'] })
              .exactOptional(),
            Begin: z
              .string()
              .meta({ examples: ['20160801'] })
              .exactOptional(),
            Code: z
              .string()
              .meta({ examples: ['COD'] })
              .exactOptional(),
            CollectedVAT: z
              .float32()
              .meta({ examples: [1548.63] })
              .exactOptional(),
            Comment: z
              .string()
              .meta({ examples: ['my document'] })
              .exactOptional(),
            CreditVAT: z
              .float32()
              .meta({ examples: [400.5] })
              .exactOptional(),
            Date: z
              .string()
              .meta({ examples: ['20161203'] })
              .exactOptional(),
            DeductibleVAT: z
              .float32()
              .meta({ examples: [20.5] })
              .exactOptional(),
            End: z
              .string()
              .meta({ examples: ['20160831'] })
              .exactOptional(),
            ExemptTurnover: z
              .float32()
              .meta({ examples: [132.63] })
              .exactOptional(),
            File: z
              .object({
                Content64Encoded: z
                  .string()
                  .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
                  .exactOptional(),
                Name: z
                  .string()
                  .meta({ examples: ['MonDocument.pdf'] })
                  .exactOptional(),
              })
              .exactOptional(),
            Number: z
              .string()
              .meta({ examples: ['153126'] })
              .exactOptional(),
            PayableVAT: z
              .float32()
              .meta({ examples: [2000.5] })
              .exactOptional(),
            TaxableTurnover: z
              .float32()
              .meta({ examples: [1352.63] })
              .exactOptional(),
            Title: z
              .string()
              .meta({ examples: ['Facture décembre'] })
              .exactOptional(),
          }),
        ]),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        z.object({
          Accounting: z
            .object({
              AccountedOn: z
                .string()
                .meta({ examples: ['20181202'] })
                .exactOptional(),
              Workbook: z
                .enum([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ])
                .meta({ examples: ['fiscal'] })
                .exactOptional(),
              YearMonth: z
                .string()
                .meta({ examples: [201902] })
                .exactOptional(),
            })
            .exactOptional(),
          Author: z
            .string()
            .meta({ examples: ['Antoine Dupond'] })
            .exactOptional(),
          Begin: z
            .string()
            .meta({ examples: ['20160801'] })
            .exactOptional(),
          Code: z
            .string()
            .meta({ examples: ['COD'] })
            .exactOptional(),
          CollectedVAT: z
            .float32()
            .meta({ examples: [1548.63] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['my document'] })
            .exactOptional(),
          CreditVAT: z
            .float32()
            .meta({ examples: [400.5] })
            .exactOptional(),
          Date: z
            .string()
            .meta({ examples: ['20161203'] })
            .exactOptional(),
          DeductibleVAT: z
            .float32()
            .meta({ examples: [20.5] })
            .exactOptional(),
          End: z
            .string()
            .meta({ examples: ['20160831'] })
            .exactOptional(),
          ExemptTurnover: z
            .float32()
            .meta({ examples: [132.63] })
            .exactOptional(),
          File: z.file().exactOptional(),
          Number: z
            .string()
            .meta({ examples: ['153126'] })
            .exactOptional(),
          PayableVAT: z
            .float32()
            .meta({ examples: [2000.5] })
            .exactOptional(),
          TaxableTurnover: z
            .float32()
            .meta({ examples: [1352.63] })
            .exactOptional(),
          Title: z
            .string()
            .meta({ examples: ['Facture décembre'] })
            .exactOptional(),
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
      schema: resolver(
        z.object({
          Author: z
            .string()
            .meta({ examples: ['Antoine Dupond'] })
            .exactOptional(),
          Code: z
            .string()
            .meta({ examples: ['COD'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['my document'] })
            .exactOptional(),
          Date: z
            .string()
            .meta({ examples: ['20161203'] })
            .exactOptional(),
          File: z
            .object({
              Content64Encoded: z
                .string()
                .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
                .exactOptional(),
              Name: z
                .string()
                .meta({ examples: ['MonDocument.pdf'] })
                .exactOptional(),
            })
            .exactOptional(),
          Title: z
            .string()
            .meta({ examples: ['Facture décembre'] })
            .exactOptional(),
        }),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        z.object({
          Author: z
            .string()
            .meta({ examples: ['Antoine Dupond'] })
            .exactOptional(),
          Code: z
            .string()
            .meta({ examples: ['COD'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['my document'] })
            .exactOptional(),
          Date: z
            .string()
            .meta({ examples: ['20161203'] })
            .exactOptional(),
          File: z.file().exactOptional(),
          Title: z
            .string()
            .meta({ examples: ['Facture décembre'] })
            .exactOptional(),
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
      schema: resolver(
        z.object({
          DocumentId: z.array(z.string().meta({ examples: ['POFA872498'] })).exactOptional(),
        }),
      ),
    },
  },
  description: 'Documents to archive',
  required: true,
}

export const AccountingResponse = {
  content: { 'application/json': { schema: resolver(z.array(AccountingSchema)) } },
  description: 'A list of accountings document of the folder',
}
export const AccountingYearResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.array(
          z.intersection(
            AccountingYearSchema,
            z.object({
              Id: z
                .string()
                .meta({ examples: ['P45IHFA'] })
                .exactOptional(),
            }),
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
        z.array(
          z.object({
            AccountingDate: z
              .string()
              .meta({ examples: ['20181123'] })
              .exactOptional(),
            AccountingDocumentId: z
              .string()
              .meta({ examples: ['P0I4UIBH91'] })
              .exactOptional(),
            Class: z
              .string()
              .meta({ examples: ['invoice'] })
              .exactOptional(),
            Code: z
              .string()
              .meta({ examples: ['delivered'] })
              .exactOptional(),
            DeliveryDate: z
              .string()
              .meta({ examples: ['20181123082356'] })
              .exactOptional(),
            Id: z
              .string()
              .meta({ examples: ['PJDAKAZ9299'] })
              .exactOptional(),
            Number: z
              .int()
              .meta({ examples: [12] })
              .exactOptional(),
            TargetFolder: z
              .object({
                Id: z
                  .string()
                  .meta({ examples: ['P90742HB'] })
                  .exactOptional(),
                Name: z
                  .string()
                  .meta({ examples: ['Exercice clos le'] })
                  .exactOptional(),
              })
              .exactOptional(),
            Workbook: z
              .enum([
                'customer',
                'provider',
                'bank',
                'cashWoucher',
                'fiscal',
                'insurance',
                'social',
                'other',
                'permanent',
              ])
              .meta({ examples: ['fiscal'] })
              .exactOptional(),
            YearMonth: z
              .string()
              .meta({ examples: ['201811'] })
              .exactOptional(),
          }),
        ),
      ),
    },
  },
  description: 'A list of accountings document (journal)',
}
export const BankResponse = {
  content: { 'application/json': { schema: resolver(z.array(BankSchema)) } },
  description: 'A list of bank folders',
}
export const BankStatementResponse = {
  content: { 'application/json': { schema: resolver(z.array(BankStatementSchema)) } },
  description: 'A list of bank statements of the folder bank',
}
export const BusinessGroupResponse = {
  content: { 'application/json': { schema: resolver(z.array(BusinessGroupSchema)) } },
  description: 'A list of groups',
}
export const CollectiveDecisionResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.array(
          z.intersection(
            CollectiveDecisionSchema,
            z.object({
              Id: z
                .string()
                .meta({ examples: ['P45IHFA'] })
                .exactOptional(),
            }),
          ),
        ),
      ),
    },
  },
  description: 'A list of collective decisions',
}
export const CompanyEntityResponse = {
  content: { 'application/json': { schema: resolver(z.array(CompanyEntitySchema)) } },
  description: 'A list of company entities',
}
export const ContractResponse = {
  content: { 'application/json': { schema: resolver(z.array(ContractSchema)) } },
  description: 'A list of contracts folders',
}
export const ContractingCustomerResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.array(
          z.intersection(
            CustomerSchema,
            z.object({
              Contracting: z
                .object({
                  Id: z
                    .string()
                    .meta({ examples: ['P12345'] })
                    .exactOptional(),
                  Type: z
                    .string()
                    .meta({ examples: ['Person'] })
                    .exactOptional(),
                })
                .exactOptional(),
            }),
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
        z.array(
          z.object({
            Class: z
              .enum(['CompanyEntity', 'Person'])
              .meta({ examples: ['Person'] })
              .exactOptional(),
            Id: z
              .string()
              .meta({ examples: ['P12345'] })
              .exactOptional(),
            Role: z
              .string()
              .meta({ examples: ['employee'] })
              .exactOptional(),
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
      schema: resolver(
        z.object({
          SpaceId: z
            .string()
            .meta({ examples: ['P12345'] })
            .exactOptional(),
        }),
      ),
    },
  },
  description: 'Id of contracting space',
}
export const ContractualRelationshipResponse = {
  content: { 'application/json': { schema: resolver(z.array(ContractualRelationshipSchema)) } },
  description: 'A list of other contract folders',
}
export const ContractualDocumentResponse = {
  content: { 'application/json': { schema: resolver(z.array(ContractualDocumentSchema)) } },
  description: 'A list of documents of the folder',
}
export const CorporateTaxDeclarationResponse = {
  content: { 'application/json': { schema: resolver(z.array(CorporateTaxDeclarationSchema)) } },
  description: 'A list of Corporate Tax declarations',
}
export const CurrentDocumentResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          Author: z
            .string()
            .meta({ examples: ['Antoine Dupond'] })
            .exactOptional(),
          Class: z.array(z.string().meta({ examples: [['Contract', 'Invoice']] })).exactOptional(),
          Code: z
            .string()
            .meta({ examples: ['COD'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['my document'] })
            .exactOptional(),
          Date: z
            .string()
            .meta({ examples: ['20161203'] })
            .exactOptional(),
          Extension: z
            .string()
            .meta({ examples: ['png'] })
            .exactOptional(),
          Id: z
            .string()
            .meta({ examples: ['P45IHFA'] })
            .exactOptional(),
          Title: z
            .string()
            .meta({ examples: ['Facture décembre'] })
            .exactOptional(),
        }),
      ),
    },
  },
  description: 'current version of the document',
}
export const CustomerResponse = {
  content: { 'application/json': { schema: resolver(z.array(CustomerSchema)) } },
  description: 'A list of customer folders',
}
export const DeliveriesJournalResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.array(
          z.object({
            Author: z
              .string()
              .meta({ examples: ['Dupond'] })
              .exactOptional(),
            Class: z
              .string()
              .meta({ examples: ['invoice'] })
              .exactOptional(),
            DeleteDate: z
              .string()
              .meta({ examples: ['20220223'] })
              .exactOptional(),
            DeliveryDate: z
              .string()
              .meta({ examples: ['20181123082356'] })
              .exactOptional(),
            Id: z
              .string()
              .meta({ examples: ['PJDAKAZ9299'] })
              .exactOptional(),
            Number: z
              .int()
              .meta({ examples: [12] })
              .exactOptional(),
            TargetFolder: z
              .object({
                Id: z
                  .string()
                  .meta({ examples: ['P90742HB'] })
                  .exactOptional(),
                Name: z
                  .string()
                  .meta({ examples: ['Exercice clos le'] })
                  .exactOptional(),
              })
              .exactOptional(),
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
      schema: resolver(
        z.array(
          z.object({
            Address: z
              .object({
                City: z
                  .string()
                  .meta({ examples: ['Paris'] })
                  .exactOptional(),
                Complement: z
                  .string()
                  .meta({ examples: ['batiment A'] })
                  .exactOptional(),
                Country: z
                  .string()
                  .meta({ examples: ['France'] })
                  .exactOptional(),
                Street: z
                  .string()
                  .meta({ examples: ['2, rue du chateau'] })
                  .exactOptional(),
                ZipCode: z
                  .string()
                  .meta({ examples: ['75001'] })
                  .exactOptional(),
              })
              .exactOptional(),
            Designation: z
              .string()
              .meta({ examples: ['Office'] })
              .exactOptional(),
            Email: z
              .array(z.string().meta({ examples: [['bertrand@monmail.com']] }))
              .exactOptional(),
            Phone: z.array(z.string().meta({ examples: [['+33606060606']] })).exactOptional(),
          }),
        ),
      ),
    },
  },
  description: 'A list of contact details of a person',
}
export const DocumentResponse = {
  content: { 'application/json': { schema: resolver(z.array(DocumentSchema)) } },
  description: 'A list of documents of the folder',
}
export const DocumentDataResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.array(z.intersection(DocumentSchema, z.object({ Extend: z.object({}).exactOptional() }))),
      ),
    },
  },
  description: 'A list of documents of the folder',
}
export const DocumentSearchResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.array(
          z.object({
            Author: z
              .string()
              .meta({ examples: ['Antoine Dupond'] })
              .exactOptional(),
            Code: z
              .string()
              .meta({ examples: ['COD'] })
              .exactOptional(),
            Comment: z
              .string()
              .meta({ examples: ['my document'] })
              .exactOptional(),
            Date: z
              .string()
              .meta({ examples: ['20161203'] })
              .exactOptional(),
            Extension: z
              .string()
              .meta({ examples: ['pdf'] })
              .exactOptional(),
            Folders: z
              .array(
                z.object({
                  Id: z
                    .string()
                    .meta({ examples: ['PHFIHA393'] })
                    .exactOptional(),
                  Name: z
                    .string()
                    .meta({ examples: ['My Folder'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            Id: z
              .string()
              .meta({ examples: ['P45IHFA'] })
              .exactOptional(),
            Title: z
              .string()
              .meta({ examples: ['Facture décembre'] })
              .exactOptional(),
          }),
        ),
      ),
    },
  },
  description: 'A list of documents returned by the search',
}
export const EmployeeResponse = {
  content: { 'application/json': { schema: resolver(z.array(EmployeeSchema)) } },
  description: 'A list of employees folders',
}
export const EmployerResponse = {
  content: { 'application/json': { schema: resolver(z.array(EmployerSchema)) } },
  description: 'A list of employers folders',
}
export const ExpenseProofResponse = {
  content: { 'application/json': { schema: resolver(z.array(ExpenseProofSchema)) } },
  description:
    'A list of expense proof of the folder (if the folder is social the PersonId is also returned)',
}
export const ExpenseReportResponse = {
  content: { 'application/json': { schema: resolver(z.array(ExpenseReportSchema)) } },
  description:
    'A list of expense reports of the folder (if the folder is social the PersonId is also returned)',
}
export const FolderResponse = {
  content: { 'application/json': { schema: resolver(z.array(FolderSchema)) } },
  description: 'A list of folders',
}
export const FollowUpResponse = {
  content: { 'application/json': { schema: resolver(FollowUpSchema) } },
  description: 'the folder of a person',
}
export const GroupResponse = {
  content: { 'application/json': { schema: resolver(z.array(GroupSchema)) } },
  description: 'A list of groups',
}
export const InsuranceResponse = {
  content: { 'application/json': { schema: resolver(z.array(InsuranceSchema)) } },
  description: 'A list of insurance folders',
}
export const InvoiceResponse = {
  content: { 'application/json': { schema: resolver(z.array(InvoiceSchema)) } },
  description:
    'A list of invoices of the folder  (if the folder is the root folder (Customers of Providers) the FolderId, the Designation and the Contracting  of the contract are also returned)',
}
export const LegalEntityFollowResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          Class: z
            .enum(['CompanyEntity', 'Person'])
            .meta({ examples: ['Person'] })
            .exactOptional(),
          Id: z
            .string()
            .meta({ examples: ['P12345'] })
            .exactOptional(),
        }),
      ),
    },
  },
  description: 'legal entity of the folder',
}
export const LoanResponse = {
  content: { 'application/json': { schema: resolver(z.array(LoanSchema)) } },
  description: 'A list of loan folders',
}
export const LogsResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          Enabled: z
            .boolean()
            .meta({ examples: [true] })
            .exactOptional(),
        }),
      ),
    },
  },
  description: 'State of activation of the logs',
}
export const MailingResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          PageNb: z
            .number()
            .meta({ examples: [2] })
            .exactOptional(),
          Price: z
            .string()
            .meta({ examples: ['1.37'] })
            .exactOptional(),
        }),
      ),
    },
  },
  description: 'A list of documents of the folder',
}
export const MenusResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          Folders: z
            .array(
              z.object({
                Id: z
                  .string()
                  .meta({ examples: ['PIHDOIAH81'] })
                  .exactOptional(),
                Name: z
                  .string()
                  .meta({ examples: ['My Folder'] })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
          Workbooks: z.array(z.string().meta({ examples: ['customer'] })).exactOptional(),
        }),
      ),
    },
  },
  description: 'menus of the hub',
}
export const MessageResponse = {
  content: { 'application/json': { schema: resolver(z.array(MessageSchema)) } },
  description: 'A list of messages',
}
export const NSDResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.array(
          z.intersection(
            PayrollSchema,
            z.object({
              PayrollId: z
                .string()
                .meta({ examples: ['PJOFAP2089'] })
                .exactOptional(),
            }),
          ),
        ),
      ),
    },
  },
  description: 'A list of nominative social declarations of the folder social',
}
export const OneAccessResponse = {
  content: { 'application/json': { schema: resolver(z.intersection(AccessSchema, FolderSchema)) } },
  description: 'An access to a folder',
}
export const OneAccessDocumentResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          Access: z
            .array(
              z.object({
                DownloadedOn: z
                  .string()
                  .meta({ examples: ['20210205'] })
                  .exactOptional(),
                FirstName: z
                  .string()
                  .meta({ examples: ['Martin'] })
                  .exactOptional(),
                Name: z
                  .string()
                  .meta({ examples: ['Dupond'] })
                  .exactOptional(),
                SeenOn: z
                  .string()
                  .meta({ examples: ['20180201'] })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
          Author: z
            .string()
            .meta({ examples: ['Antoine Dupond'] })
            .exactOptional(),
          Class: z.array(z.string().meta({ examples: [['Contract', 'Invoice']] })).exactOptional(),
          Code: z
            .string()
            .meta({ examples: ['COD'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['my document'] })
            .exactOptional(),
          Date: z
            .string()
            .meta({ examples: ['20161203'] })
            .exactOptional(),
          Extension: z
            .string()
            .meta({ examples: ['png'] })
            .exactOptional(),
          Id: z
            .string()
            .meta({ examples: ['P45IHFA'] })
            .exactOptional(),
          Title: z
            .string()
            .meta({ examples: ['Facture décembre'] })
            .exactOptional(),
        }),
      ),
    },
  },
  description: 'accesses of one document (without folder date)',
}
export const OneAccountingResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          Accounting: z
            .object({
              AccountedOn: z
                .string()
                .meta({ examples: ['20181202'] })
                .exactOptional(),
              Workbook: z
                .enum([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ])
                .meta({ examples: ['fiscal'] })
                .exactOptional(),
              YearMonth: z
                .string()
                .meta({ examples: [201802] })
                .exactOptional(),
            })
            .exactOptional(),
          Author: z
            .string()
            .meta({ examples: ['Antoine Dupond'] })
            .exactOptional(),
          Class: z.array(z.string().meta({ examples: [['Contract', 'Invoice']] })).exactOptional(),
          Code: z
            .string()
            .meta({ examples: ['COD'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['my document'] })
            .exactOptional(),
          Date: z
            .string()
            .meta({ examples: ['20161203'] })
            .exactOptional(),
          Extension: z
            .string()
            .meta({ examples: ['png'] })
            .exactOptional(),
          Id: z
            .string()
            .meta({ examples: ['P45IHFA'] })
            .exactOptional(),
          Title: z
            .string()
            .meta({ examples: ['Facture décembre'] })
            .exactOptional(),
        }),
      ),
    },
  },
  description: 'document with accounting property',
}
export const OneBankResponse = {
  content: { 'application/json': { schema: resolver(BankSchema) } },
  description: 'A bank folder',
}
export const OneBusinessGroupResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.intersection(
          z.intersection(
            BusinessGroupSchema,
            z.object({
              Id: z
                .string()
                .meta({ examples: ['P45IHFA'] })
                .exactOptional(),
            }),
          ),
          z.object({
            ModificationDate: z
              .string()
              .meta({ examples: ['20190325125042'] })
              .exactOptional(),
          }),
        ),
      ),
    },
  },
  description: 'A group',
}
export const OneCompanyEntityResponse = {
  content: { 'application/json': { schema: resolver(CompanyEntitySchema) } },
  description: 'A company entity',
}
export const OneContractualRelationshipResponse = {
  content: { 'application/json': { schema: resolver(ContractualRelationshipSchema) } },
  description: 'A contractual relationship folder',
}
export const OneCustomerResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.intersection(
          CustomerSchema,
          z.object({
            Actors: z
              .array(
                z.object({
                  Active: z
                    .string()
                    .meta({ examples: ['no'] })
                    .exactOptional(),
                  IsAdmin: z
                    .string()
                    .meta({ examples: ['yes'] })
                    .exactOptional(),
                  MemberId: z
                    .string()
                    .meta({ examples: ['P12345'] })
                    .exactOptional(),
                  Name: z
                    .string()
                    .meta({ examples: ['Antoine Dupond'] })
                    .exactOptional(),
                  Role: z
                    .string()
                    .meta({ examples: ['collaborator'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            ClientSpaceId: z
              .string()
              .meta({ examples: ['PDHIADHIA'] })
              .exactOptional(),
            PortfolioId: z
              .string()
              .meta({ examples: ['PJFAIOJFR'] })
              .exactOptional(),
            SecondaryPortfolioIds: z
              .array(z.string().meta({ examples: ['PJFAIOJFR'] }))
              .exactOptional(),
          }),
        ),
      ),
    },
  },
  description: 'A customer folder',
}
export const OneDocumentResponse = {
  content: {
    '*/*': { schema: resolver(z.object({ File: z.file().exactOptional() })) },
    'application/json': {
      schema: resolver(
        z.object({
          Author: z
            .string()
            .meta({ examples: ['Antoine Dupond'] })
            .exactOptional(),
          Class: z
            .array(z.string())
            .meta({ examples: [['Contract', 'Invoice']] })
            .exactOptional(),
          Code: z
            .string()
            .meta({ examples: ['COD'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['my document'] })
            .exactOptional(),
          Date: z
            .string()
            .meta({ examples: ['20161203'] })
            .exactOptional(),
          Extension: z
            .string()
            .meta({ examples: ['png'] })
            .exactOptional(),
          File: z
            .object({
              Content64Encoded: z
                .string()
                .meta({ examples: ['JFOJAOJF='] })
                .exactOptional(),
            })
            .exactOptional(),
          Id: z
            .string()
            .meta({ examples: ['P45IHFA'] })
            .exactOptional(),
          Title: z
            .string()
            .meta({ examples: ['Facture décembre'] })
            .exactOptional(),
        }),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        z.object({
          DTO: z
            .object({
              Author: z
                .string()
                .meta({ examples: ['Antoine Dupond'] })
                .exactOptional(),
              Class: z
                .array(z.string().meta({ examples: [['Contract', 'Invoice']] }))
                .exactOptional(),
              Code: z
                .string()
                .meta({ examples: ['COD'] })
                .exactOptional(),
              Comment: z
                .string()
                .meta({ examples: ['my document'] })
                .exactOptional(),
              Date: z
                .string()
                .meta({ examples: ['20161203'] })
                .exactOptional(),
              Extension: z
                .string()
                .meta({ examples: ['png'] })
                .exactOptional(),
              Id: z
                .string()
                .meta({ examples: ['P45IHFA'] })
                .exactOptional(),
              Title: z
                .string()
                .meta({ examples: ['Facture décembre'] })
                .exactOptional(),
            })
            .exactOptional(),
          File: z.file().exactOptional(),
        }),
      ),
    },
  },
  description: 'content of one document (without folder date)',
}
export const OneDocumentFoldersResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          Author: z
            .string()
            .meta({ examples: ['Antoine Dupond'] })
            .exactOptional(),
          Class: z.array(z.string().meta({ examples: [['Contract', 'Invoice']] })).exactOptional(),
          Code: z
            .string()
            .meta({ examples: ['COD'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['my document'] })
            .exactOptional(),
          Date: z
            .string()
            .meta({ examples: ['20161203'] })
            .exactOptional(),
          Extension: z
            .string()
            .meta({ examples: ['png'] })
            .exactOptional(),
          FolderDate: z
            .string()
            .meta({ examples: ['20161203'] })
            .exactOptional(),
          Folders: z
            .array(
              z.object({
                Id: z
                  .string()
                  .meta({ examples: ['PHFIHA393'] })
                  .exactOptional(),
                Name: z
                  .string()
                  .meta({ examples: ['My Folder'] })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
          Id: z
            .string()
            .meta({ examples: ['P45IHFA'] })
            .exactOptional(),
          Title: z
            .string()
            .meta({ examples: ['Facture décembre'] })
            .exactOptional(),
        }),
      ),
    },
  },
  description: 'document with folders',
}
export const OneEmployeeResponse = {
  content: { 'application/json': { schema: resolver(EmployeeSchema) } },
  description: 'An employee folder',
}
export const OneFolderResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.intersection(
          z.intersection(
            FolderSchema,
            z.object({
              Id: z
                .string()
                .meta({ examples: ['T45IHFA'] })
                .exactOptional(),
            }),
          ),
          z.object({
            ModificationDate: z
              .string()
              .meta({ examples: ['20190325125042'] })
              .exactOptional(),
          }),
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
        z.intersection(
          GroupSchema,
          z.object({
            Accesses: z
              .object({
                Id: z
                  .string()
                  .meta({ examples: ['PAHIA1564165'] })
                  .exactOptional(),
                Name: z
                  .string()
                  .meta({ examples: ['Social'] })
                  .exactOptional(),
                Right: z
                  .enum(['read', 'write'])
                  .meta({ examples: ['read'] })
                  .exactOptional(),
              })
              .exactOptional(),
            Persons: z
              .object({
                MemberId: z
                  .string()
                  .meta({ examples: ['PAHIA1564165'] })
                  .exactOptional(),
              })
              .exactOptional(),
          }),
        ),
      ),
    },
  },
  description: 'A company entity',
}
export const OneInsuranceResponse = {
  content: { 'application/json': { schema: resolver(InsuranceSchema) } },
  description: 'An insurance folder',
}
export const OneLegalResponse = {
  content: { 'application/json': { schema: resolver(LegalSchema) } },
  description: 'Legal informations of a space',
}
export const OneLoanResponse = {
  content: { 'application/json': { schema: resolver(LoanSchema) } },
  description: 'A loan folder',
}
export const OneMessageResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.intersection(
          z.intersection(
            MessageSchema,
            z.object({
              Id: z
                .string()
                .meta({ examples: ['T45IHFA'] })
                .exactOptional(),
            }),
          ),
          z.object({
            ModificationDate: z
              .string()
              .meta({ examples: ['20190325125042'] })
              .exactOptional(),
          }),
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
        z.intersection(
          PayrollSchema,
          z.object({
            PayrollId: z
              .string()
              .meta({ examples: ['PJOFAP2089'] })
              .exactOptional(),
          }),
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
        z.intersection(
          PasswordSchema,
          z.object({
            Id: z
              .string()
              .meta({ examples: ['T45IHFA'] })
              .exactOptional(),
          }),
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
        z.intersection(
          z.intersection(
            z.intersection(
              PersonSchema,
              z.object({
                Id: z
                  .string()
                  .meta({ examples: ['T45IHFA'] })
                  .exactOptional(),
              }),
            ),
            z.object({
              ModificationDate: z
                .string()
                .meta({ examples: ['20190325125042'] })
                .exactOptional(),
            }),
          ),
          z.object({
            MemberId: z
              .string()
              .meta({ examples: ['P1A6FD090A'] })
              .exactOptional(),
          }),
        ),
      ),
    },
  },
  description: 'A person',
}
export const OneProviderResponse = {
  content: { 'application/json': { schema: resolver(ProviderSchema) } },
  description: 'A provider folder',
}
export const OneSocialRegimeResponse = {
  content: { 'application/json': { schema: resolver(SocialRegimeSchema) } },
  description: 'A social regime folder',
}
export const OneSpaceResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          Id: z
            .string()
            .meta({ examples: ['P12345'] })
            .exactOptional(),
          ModificationDate: z
            .string()
            .meta({ examples: ['20190325125042'] })
            .exactOptional(),
          Name: z
            .string()
            .meta({ examples: ['Mon Entreprise'] })
            .exactOptional(),
          Type: z
            .enum(['private', 'enterprise', 'company', 'association'])
            .meta({ examples: ['company'] })
            .exactOptional(),
        }),
      ),
    },
  },
  description: 'A space',
}
export const OneSpaceWithExtendResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          Extend: z
            .object({})
            .meta({ examples: [{ test: 'test' }] })
            .exactOptional(),
          Id: z
            .string()
            .meta({ examples: ['P12345'] })
            .exactOptional(),
          ModificationDate: z
            .string()
            .meta({ examples: ['20190325125042'] })
            .exactOptional(),
          Name: z
            .string()
            .meta({ examples: ['Mon Entreprise'] })
            .exactOptional(),
          Type: z
            .enum(['private', 'enterprise', 'company', 'association'])
            .meta({ examples: ['company'] })
            .exactOptional(),
        }),
      ),
    },
  },
  description: 'A space',
}
export const OneSpaceWithLogoResponse = {
  content: {
    'application/json': { schema: resolver(SpaceSchema) },
    'multipart/form-data': { schema: resolver(SpaceSchema) },
  },
  description: 'A space',
}
export const OtherTaxResponse = {
  content: { 'application/json': { schema: resolver(z.array(OtherTaxSchema)) } },
  description: 'A list of other taxes declarations',
}
export const PartialProfileResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          Birth: z
            .object({
              City: z
                .string()
                .meta({ examples: ['Créteil'] })
                .exactOptional(),
              Country: z
                .string()
                .meta({ examples: ['FR'] })
                .exactOptional(),
              Date: z
                .string()
                .meta({ examples: ['19800101'] })
                .exactOptional(),
              ZipCode: z
                .string()
                .meta({ examples: ['94000'] })
                .exactOptional(),
            })
            .exactOptional(),
          BirthName: z
            .string()
            .meta({ examples: ['Dupond'] })
            .exactOptional(),
          FirstName: z
            .string()
            .meta({ examples: ['Paule'] })
            .exactOptional(),
          Name: z
            .string()
            .meta({ examples: ['Durand'] })
            .exactOptional(),
          PrivateSpaceId: z
            .string()
            .meta({ examples: ['PFJAOJHFA'] })
            .exactOptional(),
          Sex: z.enum(['male', 'female']).exactOptional(),
          Status: z
            .enum(['validated', 'not validated'])
            .meta({ examples: ['Person'] })
            .exactOptional(),
        }),
      ),
    },
  },
  description: 'the status of the member',
}
export const PasswordResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.array(
          z.intersection(
            PasswordSchema,
            z.object({
              Id: z
                .string()
                .meta({ examples: ['TJVPJAJJAFA'] })
                .exactOptional(),
            }),
          ),
        ),
      ),
    },
  },
  description: 'A list of passwords',
}
export const PaySlipResponse = {
  content: { 'application/json': { schema: resolver(z.array(PaySlipSchema)) } },
  description: 'A list of payslips of the folder employee',
}
export const PayrollResponse = {
  content: { 'application/json': { schema: resolver(z.array(PayrollSchema)) } },
  description: 'A list of payrolls of the folder social',
}
export const PersonResponse = {
  content: { 'application/json': { schema: resolver(z.array(PersonSchema)) } },
  description: 'A list of persons',
}
export const PersonAccessResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.array(
          z.object({
            Active: z
              .string()
              .meta({ examples: ['no'] })
              .exactOptional(),
            IsAdmin: z
              .string()
              .meta({ examples: ['yes'] })
              .exactOptional(),
            MemberId: z
              .string()
              .meta({ examples: ['P12345'] })
              .exactOptional(),
            Name: z
              .string()
              .meta({ examples: ['Antoine Dupond'] })
              .exactOptional(),
            Role: z
              .string()
              .meta({ examples: ['collaborator'] })
              .exactOptional(),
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
      schema: resolver(
        z.array(
          z.intersection(
            PortfolioSchema,
            z.object({
              Id: z
                .string()
                .meta({ examples: ['P45IHFA'] })
                .exactOptional(),
            }),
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
        z.array(
          z.intersection(
            ProfessionalVehicleSchema,
            z.object({
              Id: z
                .string()
                .meta({ examples: ['P45IHFA'] })
                .exactOptional(),
            }),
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
        z.object({
          Birth: z
            .object({
              City: z
                .string()
                .meta({ examples: ['Créteil'] })
                .exactOptional(),
              Country: z
                .string()
                .meta({ examples: ['FR'] })
                .exactOptional(),
              Date: z
                .string()
                .meta({ examples: ['19800101'] })
                .exactOptional(),
              ZipCode: z
                .string()
                .meta({ examples: ['94000'] })
                .exactOptional(),
            })
            .exactOptional(),
          BirthName: z
            .string()
            .meta({ examples: ['Dupond'] })
            .exactOptional(),
          FirstName: z
            .string()
            .meta({ examples: ['Paule'] })
            .exactOptional(),
          IDFile: z
            .object({
              Content64Encoded: z
                .string()
                .meta({ examples: ['PKDJFAJAFA'] })
                .exactOptional(),
            })
            .exactOptional(),
          Name: z
            .string()
            .meta({ examples: ['Durand'] })
            .exactOptional(),
          PrivateSpaceId: z
            .string()
            .meta({ examples: ['PFJAOJHFA'] })
            .exactOptional(),
          Sex: z.enum(['male', 'female']).exactOptional(),
          Status: z
            .enum(['validated', 'not validated'])
            .meta({ examples: ['Person'] })
            .exactOptional(),
        }),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        z.object({
          Birth: z
            .object({
              City: z
                .string()
                .meta({ examples: ['Créteil'] })
                .exactOptional(),
              Country: z
                .string()
                .meta({ examples: ['France'] })
                .exactOptional(),
              Date: z
                .string()
                .meta({ examples: ['19800101'] })
                .exactOptional(),
              ZipCode: z
                .string()
                .meta({ examples: ['94000'] })
                .exactOptional(),
            })
            .exactOptional(),
          BirthName: z
            .string()
            .meta({ examples: ['Dupond'] })
            .exactOptional(),
          FirstName: z
            .string()
            .meta({ examples: ['Paule'] })
            .exactOptional(),
          IDFile: z.file().exactOptional(),
          Name: z
            .string()
            .meta({ examples: ['Durand'] })
            .exactOptional(),
          PrivateSpaceId: z
            .string()
            .meta({ examples: ['PFJAOJHFA'] })
            .exactOptional(),
          Sex: z.enum(['male', 'female']).exactOptional(),
          Status: z
            .enum(['validated', 'not validated'])
            .meta({ examples: ['Person'] })
            .exactOptional(),
        }),
      ),
    },
  },
  description: 'the status of the member',
}
export const ProviderResponse = {
  content: { 'application/json': { schema: resolver(z.array(ProviderSchema)) } },
  description: 'A list of provider folders',
}
export const RegistrationResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.xor([
          z.object({
            Message: z
              .string()
              .meta({ examples: ['Contacter Antoine Dupond'] })
              .exactOptional(),
          }),
          z.object({
            url: z
              .string()
              .meta({ examples: ['https://www.google.com'] })
              .exactOptional(),
          }),
        ]),
      ),
    },
  },
  description: 'the method to get the validation code or the registration link',
}
export const RequiredDocumentResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.array(
          z.object({
            Comment: z
              .string()
              .meta({ examples: ['recto verso'] })
              .exactOptional(),
            Date: z
              .string()
              .meta({ examples: ['20161203'] })
              .exactOptional(),
            DocIds: z
              .array(z.string().meta({ examples: [['PIHFAHAF', 'PPJFAJHFHR94982']] }))
              .exactOptional(),
            Id: z
              .string()
              .meta({ examples: ['TPKAZ9299'] })
              .exactOptional(),
            Name: z
              .string()
              .meta({ examples: ['passeport'] })
              .exactOptional(),
            Status: z.enum(['waiting', 'validated', 'ended']).exactOptional(),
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
      schema: resolver(
        z.object({
          Count: z
            .array(
              z.object({
                Class: z
                  .enum(['Document', 'Message', 'Folder'])
                  .meta({ examples: ['Folder'] })
                  .exactOptional(),
                Count: z
                  .int()
                  .meta({ examples: [3] })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
          Results: z
            .array(
              z.object({
                Class: z
                  .enum(['Document', 'Message', 'Folder'])
                  .meta({ examples: ['Folder'] })
                  .exactOptional(),
                Extract: z
                  .object({
                    Text: z
                      .string()
                      .meta({ examples: ['le dossier social'] })
                      .exactOptional(),
                    Where: z
                      .string()
                      .meta({ examples: ['Content'] })
                      .exactOptional(),
                  })
                  .exactOptional(),
                Id: z
                  .string()
                  .meta({ examples: ['P94901'] })
                  .exactOptional(),
                Label: z
                  .string()
                  .meta({ examples: ['Document 1'] })
                  .exactOptional(),
                Location: z.array(z.string().meta({ examples: ['Document 1'] })).exactOptional(),
                Score: z
                  .number()
                  .meta({ examples: [15.5656] })
                  .exactOptional(),
                Specific: z
                  .object({
                    Extension: z
                      .string()
                      .meta({ examples: ['pdf'] })
                      .exactOptional(),
                  })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
          TotalCount: z
            .int()
            .meta({ examples: [3] })
            .exactOptional(),
        }),
      ),
    },
  },
  description: 'result object of search',
}
export const SectionResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.array(
          z.intersection(
            SectionSchema,
            z.object({
              Type: z
                .string()
                .meta({ examples: ['About'] })
                .exactOptional(),
            }),
          ),
        ),
      ),
    },
  },
  description: 'A list of sections of the folder',
}
export const SessionResponse = {
  content: { 'application/json': { schema: resolver(SessionSchema) } },
  description: 'A session',
}
export const SocialContractResponse = {
  content: { 'application/json': { schema: resolver(z.array(SocialContractSchema)) } },
  description: 'A list of social contracts of the folder employee',
}
export const SocialDeclarationResponse = {
  content: { 'application/json': { schema: resolver(z.array(SocialDeclarationSchema)) } },
  description: 'A list of social declarations',
}
export const SocialRegimeResponse = {
  content: { 'application/json': { schema: resolver(z.array(SocialRegimeSchema)) } },
  description: 'A list of social regime folders',
}
export const SpaceResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.array(
          z.object({
            Id: z
              .string()
              .meta({ examples: ['P12345'] })
              .exactOptional(),
            ModificationDate: z
              .string()
              .meta({ examples: ['20190325125042'] })
              .exactOptional(),
            Name: z
              .string()
              .meta({ examples: ['Mon Entreprise'] })
              .exactOptional(),
            RegistrationNumber: z
              .string()
              .meta({ examples: ['123456'] })
              .exactOptional(),
            Type: z
              .enum(['private', 'enterprise', 'company', 'association'])
              .meta({ examples: ['company'] })
              .exactOptional(),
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
      schema: resolver(
        z.object({
          Menus: z
            .array(
              z.object({
                Class: z
                  .string()
                  .meta({ examples: ['Customer'] })
                  .exactOptional(),
                Id: z
                  .string()
                  .meta({ examples: ['/F/Piozhgzihgiahgoi'] })
                  .exactOptional(),
                Name: z
                  .string()
                  .meta({ examples: ['My Folder'] })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
          SpaceId: z
            .string()
            .meta({ examples: ['PFHIAH4684'] })
            .exactOptional(),
          SpaceName: z
            .string()
            .meta({ examples: ['Mon entreprise'] })
            .exactOptional(),
        }),
      ),
    },
  },
  description: 'menus tree of the hub/box',
}
export const SpaceMenusAllResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          BusinessGroup: z
            .object({
              Id: z
                .string()
                .meta({ examples: ['Piozhgzihgiahgoi'] })
                .exactOptional(),
              Name: z
                .string()
                .meta({ examples: ['My BusinessGroup'] })
                .exactOptional(),
            })
            .exactOptional(),
          Menus: z
            .array(
              z.object({
                Class: z
                  .string()
                  .meta({ examples: ['Customer'] })
                  .exactOptional(),
                Id: z
                  .string()
                  .meta({ examples: ['/F/Piozhgzihgiahgoi'] })
                  .exactOptional(),
                Name: z
                  .string()
                  .meta({ examples: ['My Folder'] })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
          SpaceId: z
            .string()
            .meta({ examples: ['PFHIAH4684'] })
            .exactOptional(),
          SpaceName: z
            .string()
            .meta({ examples: ['Mon entreprise'] })
            .exactOptional(),
        }),
      ),
    },
  },
  description: 'menus tree of the hub',
}
export const SpaceOneMenusResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          Label: z
            .string()
            .meta({ examples: ['Dossier banque'] })
            .exactOptional(),
          MenuId: z
            .string()
            .meta({ examples: ['PFHIAH4684'] })
            .exactOptional(),
          Pictogram: z
            .string()
            .meta({ examples: ['KPFJAPFJKA'] })
            .exactOptional(),
          SubMenus: z
            .array(
              z.object({
                Label: z
                  .string()
                  .meta({ examples: ['Dossier banque'] })
                  .exactOptional(),
                MenuId: z
                  .string()
                  .meta({ examples: ['/F/Piozhgzihgiahgoi'] })
                  .exactOptional(),
                Pictogram: z
                  .string()
                  .meta({ examples: ['KPFJAPFJKA'] })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
        }),
      ),
    },
  },
  description: 'menu tree of the hub/box',
}
export const SpacesInvoicingResponse = {
  content: { 'application/json': { schema: resolver(z.array(SpacesInvoicingSchema)) } },
  description: 'A list of csv invoicings',
}
export const StatusResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.array(
          z.object({
            Code: z
              .string()
              .meta({ examples: ['COD'] })
              .exactOptional(),
            Comment: z
              .string()
              .meta({ examples: ['my first code'] })
              .exactOptional(),
            Label: z
              .string()
              .meta({ examples: ['code 1'] })
              .exactOptional(),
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
      schema: resolver(
        z.object({
          BeforeVAT: z
            .number()
            .meta({ examples: [1229.5] })
            .exactOptional(),
          InclVAT: z
            .number()
            .meta({ examples: [1329.5] })
            .exactOptional(),
          VAT: z
            .number()
            .meta({ examples: [29.5] })
            .exactOptional(),
        }),
      ),
    },
  },
  description: 'Sum of the invoices of the folder',
}
export const TaxContractResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.array(
          z.intersection(
            TaxContractSchema,
            z.object({
              Id: z
                .string()
                .meta({ examples: ['P45IHFA'] })
                .exactOptional(),
            }),
          ),
        ),
      ),
    },
  },
  description: 'A list of tax contracts',
}
export const TriggersResponse = {
  content: { 'application/json': { schema: resolver(z.array(TriggerSchema)) } },
  description: 'A list of triggers',
}
export const VATDeclarationResponse = {
  content: { 'application/json': { schema: resolver(z.array(VATDeclarationSchema)) } },
  description: 'A list of VAT declarations',
}
