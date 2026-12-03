import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AccessSchema = type({
  'Id?': 'string',
  'Right?': "'write' | 'read' | 'none'",
}).configure({ ref: 'Access' })

export type Access = typeof AccessSchema.infer

export const DocumentSchema = type({
  'Author?': 'string',
  'Class?': 'string[]',
  'Code?': 'string',
  'Comment?': 'string',
  'Date?': 'string',
  'Extension?': 'string',
  'FolderDate?': 'string',
  'Id?': 'string',
  'Title?': 'string',
}).configure({ ref: 'Document' })

export type Document = typeof DocumentSchema.infer

export const AccountingSchema = type(DocumentSchema)
  .and(
    type({
      'Accounting?': type({
        'AccountedOn?': 'string',
        'Workbook?':
          "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
        'YearMonth?': 'string',
      }),
    }),
  )
  .configure({ ref: 'Accounting' })

export type Accounting = typeof AccountingSchema.infer

export const FolderSchema = type({
  'About?': 'string',
  'ArchivalDate?': 'string',
  'Class?': 'string',
  'Home?': 'boolean',
  'Id?': 'string',
  'Keywords?': 'string[]',
  'Level?': "'confidential' | 'regular' | 'public'",
  'ModificationDate?': 'string',
  'Name?': 'string',
  'Parent?': 'string',
}).configure({ ref: 'Folder' })

export type Folder = typeof FolderSchema.infer

export const AccountingYearSchema = type(FolderSchema)
  .and(
    type({
      'Comment?': 'string',
      'End?': 'string',
      'NetIncome?': 'number',
      'NetPosition?': 'number',
      'Start?': 'string',
      'Tax?': 'number',
      'TaxableIncome?': 'number',
      'Turnover?': 'number',
    }),
  )
  .configure({ ref: 'AccountingYear' })

export type AccountingYear = typeof AccountingYearSchema.infer

export const ContractSchema = type(FolderSchema)
  .and(type({ 'Comment?': 'string', 'End?': 'string', 'Start?': 'string' }))
  .configure({ ref: 'Contract' })

export type Contract = typeof ContractSchema.infer

export const BankSchema = type(ContractSchema)
  .and(type({ 'ContractReference?': 'string', 'Designation?': 'string' }))
  .configure({ ref: 'Bank' })

export type Bank = typeof BankSchema.infer

export const BankStatementSchema = type(DocumentSchema)
  .and(
    type({
      'AccountedOn?': 'string',
      'Balance?': 'number',
      'Number?': 'number',
      'StatementDate?': 'string',
    }),
  )
  .configure({ ref: 'BankStatement' })

export type BankStatement = typeof BankStatementSchema.infer

export const BusinessGroupSchema = type({
  'Id?': 'string',
  'ModificationDate?': 'string',
  'Name?': 'string',
}).configure({ ref: 'BusinessGroup' })

export type BusinessGroup = typeof BusinessGroupSchema.infer

export const CallForDocumentSchema = type({
  'Categories?': 'string[]',
  'ClientManagement?': "'no' | 'manager' | 'adn'",
  'Comment?': 'string',
  'Contact?': 'string',
  'IsAdmin?': 'boolean',
  'Message?': 'string',
  'Player?': "'guest' | 'owner' | 'manager' | 'assistant' | 'collaborator'",
  'PlayerEnd?': 'string',
  'Signature?': 'string',
  'Subject?': 'string',
}).configure({ ref: 'CallForDocument' })

export type CallForDocument = typeof CallForDocumentSchema.infer

export const CollectiveDecisionSchema = type(FolderSchema)
  .and(
    type({
      'Comment?': 'string',
      'Date?': 'string',
      'DividendDistributions?': 'number',
      'DividendDistributionsDate?': 'string',
      'Event?':
        "'EGM' | 'CGM' | 'OGM' | 'ConstituentAssembly' | 'SolePartner' | 'OtherEvent' | 'Other' | 'Office' | 'ExecutiveCommittee' | 'Consulting' | 'Board' | 'PartnersMeeting'",
    }),
  )
  .configure({ ref: 'CollectiveDecision' })

export type CollectiveDecision = typeof CollectiveDecisionSchema.infer

export const LegalEntitySchema = type({
  'ArchivalDate?': 'string',
  'Comment?': 'string',
  'Id?': 'string',
  'ModificationDate?': 'string',
  'Name?': 'string',
}).configure({ ref: 'LegalEntity' })

export type LegalEntity = typeof LegalEntitySchema.infer

export const CompanyEntitySchema = type(LegalEntitySchema)
  .and(
    type({
      'ApeCode?': 'string',
      'LegalName?': 'string',
      'LegalStatut?': 'string',
      'RegistrationNumber?': 'string',
      'Type?': 'string',
      'VatNumber?': 'string',
    }),
  )
  .configure({ ref: 'CompanyEntity' })

export type CompanyEntity = typeof CompanyEntitySchema.infer

export const ContractualRelationshipSchema = type(ContractSchema)
  .and(type({ 'ContractReference?': 'string', 'Designation?': 'string' }))
  .configure({ ref: 'Contractual-Relationship' })

export type ContractualRelationship = typeof ContractualRelationshipSchema.infer

export const ContractualDocumentSchema = type(DocumentSchema)
  .and(
    type({
      'Amount?': 'string',
      'Designation?': 'string',
      'Reference?': 'string',
      'StartDate?': 'string',
      'Type?':
        "'contract' | 'engagement-letter' | 'amendment' | 'purchase-order' | 'delivery-order' | 'quotation' | 'other'",
    }),
  )
  .configure({ ref: 'ContractualDocument' })

export type ContractualDocument = typeof ContractualDocumentSchema.infer

export const CorporateTaxDeclarationSchema = type(DocumentSchema)
  .and(
    type({
      'Amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      'DeclarationDate?': 'string',
      'Order?': "'1st advance' | '2nd advance' | '3rd advance' | '4th advance' | 'regularization'",
      'Rate?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      'TaxBase?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
    }),
  )
  .configure({ ref: 'CorporateTaxDeclaration' })

export type CorporateTaxDeclaration = typeof CorporateTaxDeclarationSchema.infer

export const CustomerSchema = type(ContractSchema)
  .and(type({ 'CustomerNumber?': 'string', 'Designation?': 'string' }))
  .configure({ ref: 'Customer' })

export type Customer = typeof CustomerSchema.infer

export const EmployeeSchema = type(ContractSchema)
  .and(
    type({
      'ContractType?': 'string',
      'EmployeeNumber?': 'string',
      'Function?': 'string',
      'PostalMail?': 'boolean',
      'SSNumber?': 'string',
    }),
  )
  .configure({ ref: 'Employee' })

export type Employee = typeof EmployeeSchema.infer

export const EmployerSchema = type(ContractSchema)
  .and(type({ 'EmployeeNumber?': 'string', 'Function?': 'string', 'SSNumber?': 'string' }))
  .configure({ ref: 'Employer' })

export type Employer = typeof EmployerSchema.infer

export const ExchangeSchema = FolderSchema

export type Exchange = typeof ExchangeSchema.infer

export const ExpenseProofSchema = type(DocumentSchema)
  .and(
    type({
      'Account?': "'CAB' | 'IKM' | 'PRK' | 'TXI' | 'VOY' | 'PTT' | 'FHR' | 'DIV' | 'RES'",
      'ArchivalDate?': 'string',
      'ExpenseDate?': 'string',
      'InclVAT?': 'number',
      'Provider?': 'string',
      'Reason?': 'string',
      'Status?': "'R' | 'V' | 'W'",
      'VAT?': 'number',
    }),
  )
  .configure({ ref: 'ExpenseProof' })

export type ExpenseProof = typeof ExpenseProofSchema.infer

export const ExpenseReportSchema = type(DocumentSchema)
  .and(
    type({
      'BeforeVAT?': 'number',
      'ExpenseDate?': 'string',
      'InclVAT?': 'number',
      'ProcessingDate?': 'string',
      'VAT?': 'number',
    }),
  )
  .configure({ ref: 'ExpenseReport' })

export type ExpenseReport = typeof ExpenseReportSchema.infer

export const FollowUpSchema = type(FolderSchema)
  .and(
    type({
      'ClientManagement?': "'manager' | 'adn' | 'null'",
      'Invitation?': type({
        'Comment?': 'string',
        'PlayerEnd?': 'string',
        'Status?':
          "null | 'on' | 'refused' | 'accepted' | 'finished' | 'expired' | 'waiting for validation'",
      }),
      'Player?': "'guest' | 'manager' | 'collaborator' | 'owner' | 'assistant'",
    }),
  )
  .configure({ ref: 'FollowUp' })

export type FollowUp = typeof FollowUpSchema.infer

export const GroupSchema = type({
  'EndDate?': 'string',
  'Id?': 'string',
  'Name?': 'string',
}).configure({ ref: 'Group' })

export type Group = typeof GroupSchema.infer

export const GuestInSpaceSchema = type({
  'ClientManagement?': "'no' | 'manager' | 'adn'",
  'Comment?': 'string',
  'Contact?': 'string',
  'Folders?': type(type({ 'Id?': 'string', 'Right?': "'read' | 'write'" })).array(),
  'GroupIds?': 'string[]',
  'IsAdmin?': 'boolean',
  'MemberId?': 'string',
  'Message?': 'string',
  'Player?': "'guest' | 'owner' | 'manager' | 'assistant' | 'collaborator'",
  'PlayerEnd?': 'string',
  'Signature?': 'string',
  'Subject?': 'string',
}).configure({ ref: 'GuestInSpace' })

export type GuestInSpace = typeof GuestInSpaceSchema.infer

export const InsuranceSchema = type(ContractSchema)
  .and(type({ 'CustomerNumber?': 'string', 'Designation?': 'string', 'PolicyNumber?': 'string' }))
  .configure({ ref: 'Insurance' })

export type Insurance = typeof InsuranceSchema.infer

export const InvitationSchema = type({
  'ClientManagement?': "'no' | 'manager' | 'adn'",
  'CodeMethod?': type(
    type(type({ 'Code?': 'string', 'Type?': "'manual'" })).or(
      type({ 'Month?': 'string', 'Type?': "'payslip'" }),
    ),
  ).or(type({ 'Type?': "'SMS'" })),
  'EmployeeAccess?': 'boolean',
  'Folders?': type(
    type({ 'Id?': 'string', 'Name?': 'string', 'Right?': "'read' | 'write'" }),
  ).array(),
  'GroupIds?': 'string[]',
  'Groups?': type(type({ 'EndDate?': 'string', 'Id?': 'string', 'Name?': 'string' })).array(),
  'IsAdmin?': 'boolean',
  'LinkMethod?': type({ 'Type?': "'Postal' | 'Email'" }),
  'Player?': "'guest' | 'owner' | 'manager' | 'assistant' | 'collaborator'",
  'PlayerEnd?': 'string',
  'Status?':
    "'sent' | 'accepted' | 'refused' | 'expired' | 'finished' | 'waiting for validation' | 'waiting for password and userid' | 'waiting for login' | 'not sent' | 'waiting for invitation'",
}).configure({ ref: 'Invitation' })

export type Invitation = typeof InvitationSchema.infer

export const InvitationPersonSchema = type({ 'PersonId?': 'string' }).configure({
  ref: 'InvitationPerson',
})

export type InvitationPerson = typeof InvitationPersonSchema.infer

export const InvoiceSchema = type(DocumentSchema)
  .and(
    type({
      'AccountedOn?': 'string',
      'BeforeVAT?': 'number',
      'DueDate?': 'string',
      'InclVAT?': 'number',
      'InvoiceDate?': 'string',
      'Number?': 'string',
      'PaymentDate?': 'string',
      'Type?':
        "'commercial-invoice' | 'credit-note' | 'amending-invoice' | 'self-billing' | 'credit-self-billing' | 'down-payment-invoice' | 'informations-invoice'",
      'VAT?': 'number',
    }),
  )
  .configure({ ref: 'Invoice' })

export type Invoice = typeof InvoiceSchema.infer

export const LegalSchema = type({
  'IdentificationNumber?': 'string',
  'RegistrationDate?': 'string',
  'RegistrationNumber?': 'string',
  'VATNumber?': 'string',
}).configure({ ref: 'Legal' })

export type Legal = typeof LegalSchema.infer

export const LoanSchema = type(ContractSchema)
  .and(
    type({
      'Amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      'Category?':
        "'debt spreading' | 'bank loan' | 'current account' | 'overdraft agreement' | 'leasing' | 'obligation'",
      'Designation?': 'string',
      'DueAmount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      'MonthsNumber?': 'number',
      'Rate?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      'TotalCost?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
    }),
  )
  .configure({ ref: 'Loan' })

export type Loan = typeof LoanSchema.infer

export const MessageSchema = type({
  'Author?': 'string',
  'Id?': 'string',
  'Level?': "'confidential' | 'regular'",
  'MessageDate?': 'string',
  'ModificationAuthor?': 'string',
  'ModificationDate?': 'string',
  'Text?': 'string',
}).configure({ ref: 'Message' })

export type Message = typeof MessageSchema.infer

export const ModifyCollectSchema = type({
  'Categories?': 'string[]',
  'ClientManagement?': "'no' | 'manager' | 'adn'",
  'IsAdmin?': 'boolean',
  'Player?': "'guest' | 'owner' | 'manager' | 'assistant' | 'collaborator'",
  'PlayerEnd?': 'string',
}).configure({ ref: 'ModifyCollect' })

export type ModifyCollect = typeof ModifyCollectSchema.infer

export const ModifyInvitationSchema = type({
  'ClientManagement?': "'no' | 'manager' | 'adn'",
  'Folders?': type(type({ 'Id?': 'string', 'Right?': "'read' | 'write'" })).array(),
  'GroupIds?': 'string[]',
  'IsAdmin?': 'boolean',
  'Player?': "'guest' | 'owner' | 'manager' | 'assistant' | 'collaborator'",
  'PlayerEnd?': 'string',
}).configure({ ref: 'ModifyInvitation' })

export type ModifyInvitation = typeof ModifyInvitationSchema.infer

export const OtherTaxSchema = type(DocumentSchema)
  .and(
    type({
      'Amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      'DeclarationDate?': 'string',
      'Reference?': 'string',
    }),
  )
  .configure({ ref: 'OtherTax' })

export type OtherTax = typeof OtherTaxSchema.infer

export const PasswordSchema = type({
  'Comment?': 'string',
  'Designation?': 'string',
  'Ident?': 'string',
  'Link?': 'string',
  'Password?': 'string',
}).configure({ ref: 'Password' })

export type Password = typeof PasswordSchema.infer

export const PaySlipSchema = type(DocumentSchema)
  .and(
    type({
      'Begin?': 'string',
      'EmployeeContributions?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38),
      'EmployerContributions?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38),
      'End?': 'string',
      'FixedGrossAmount?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38),
      'NetAmount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      'TotalGrossAmount?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38),
      'Vacation?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      'VariableGrossAmount?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38),
    }),
  )
  .configure({ ref: 'PaySlip' })

export type PaySlip = typeof PaySlipSchema.infer

export const PayrollSchema = type(DocumentSchema)
  .and(
    type({
      'Begin?': 'string',
      'EmployeeContributions?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38),
      'EmployerContributions?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38),
      'End?': 'string',
      'NetAmount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      'TotalGrossAmount?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38),
    }),
  )
  .configure({ ref: 'Payroll' })

export type Payroll = typeof PayrollSchema.infer

export const PersonSchema = type(LegalEntitySchema)
  .and(
    type({
      'Address?': type({
        'City?': 'string',
        'Complement?': 'string',
        'Country?': 'string',
        'Street?': 'string',
        'ZipCode?': 'string',
      }),
      'Birth?': type({ 'Date?': 'number.integer', 'Place?': 'string' }),
      'Email?': 'string',
      'FirstName?': 'string',
      'Function?': 'string[]',
      'MemberId?': 'string',
      'Mobile?': 'string',
      'Sex?': "'male' | 'female'",
      'Validated?': "'true' | 'false'",
    }),
  )
  .configure({ ref: 'Person' })

export type Person = typeof PersonSchema.infer

export const PortfolioSchema = type(FolderSchema)
  .and(type({ 'Designation?': 'string' }))
  .configure({ ref: 'Portfolio' })

export type Portfolio = typeof PortfolioSchema.infer

export const ProfessionalPropertiesSchema = type(FolderSchema)
  .and(
    type({
      'Comment?': 'string',
      'DateIn?': 'string',
      'DateOut?': 'string',
      'Designation?': 'string',
      'Value?': 'number',
    }),
  )
  .configure({ ref: 'ProfessionalProperties' })

export type ProfessionalProperties = typeof ProfessionalPropertiesSchema.infer

export const ProfessionalVehicleSchema = type(ProfessionalPropertiesSchema)
  .and(
    type({
      'Brand?': 'string',
      'CompanyTax?': 'boolean',
      'Model?': 'string',
      'RegistrationDate?': 'string',
      'RegistrationNumber?': 'string',
      'Type?': 'string',
    }),
  )
  .configure({ ref: 'ProfessionalVehicle' })

export type ProfessionalVehicle = typeof ProfessionalVehicleSchema.infer

export const ProviderSchema = type(ContractSchema)
  .and(type({ 'About?': 'string', 'Designation?': 'string', 'ProviderNumber?': 'string' }))
  .configure({ ref: 'Provider' })

export type Provider = typeof ProviderSchema.infer

export const SectionSchema = type({
  'Keywords?': 'string[]',
  'Name?': 'string',
  'State?': "'folded' | 'unfolded' | 'hidden'",
  'Type?':
    "'about' | 'notes' | 'documents' | 'tasks' | 'codes' | 'subfolders' | 'contacts' | 'any other specific type'",
}).configure({ ref: 'Section' })

export type Section = typeof SectionSchema.infer

export const SessionSchema = type({ 'MemberId?': 'string', 'Scope?': 'string' }).configure({
  ref: 'Session',
})

export type Session = typeof SessionSchema.infer

export const SocialContractSchema = type(DocumentSchema)
  .and(
    type({
      'ContractDate?': 'string',
      'ContractDuration?': 'string',
      'ContractualChange?': 'string',
      'Position?': 'string',
      'WageDevelopments?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38),
    }),
  )
  .configure({ ref: 'SocialContract' })

export type SocialContract = typeof SocialContractSchema.infer

export const SocialDeclarationSchema = type(DocumentSchema)
  .and(
    type({
      'Amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      'DeclarationDate?': 'string',
    }),
  )
  .configure({ ref: 'SocialDeclaration' })

export type SocialDeclaration = typeof SocialDeclarationSchema.infer

export const SocialRegimeSchema = type(ContractSchema)
  .and(
    type({
      'About?': 'string',
      'Designation?': 'string',
      'Periodicity?': "'monthly' | 'quarterly' | 'half-yearly' | 'annual' | 'null'",
      'Type?': "'mandatory' | 'optional' | 'null'",
    }),
  )
  .configure({ ref: 'SocialRegime' })

export type SocialRegime = typeof SocialRegimeSchema.infer

export const SpaceSchema = type({
  'Id?': 'string',
  'Logo?': type({ 'Content64Encoded?': 'string', 'Extension?': 'string' }),
  'ModificationDate?': 'string',
  'Name?': 'string',
  'Type?': "'private' | 'enterprise' | 'company' | 'association'",
}).configure({ ref: 'Space' })

export type Space = typeof SpaceSchema.infer

export const SpacesInvoicingSchema = type(DocumentSchema)
  .and(type({ 'InvoiceNumber?': 'string' }))
  .configure({ ref: 'SpacesInvoicing' })

export type SpacesInvoicing = typeof SpacesInvoicingSchema.infer

export const TaxContractSchema = type(FolderSchema)
  .and(
    type({ 'Comment?': 'string', 'Designation?': 'string', 'End?': 'string', 'Start?': 'string' }),
  )
  .configure({ ref: 'TaxContract' })

export type TaxContract = typeof TaxContractSchema.infer

export const TriggerSchema = type({
  'Date?': 'string',
  'Event?': "'person' | 'collect' | 'document'",
}).configure({ ref: 'Trigger' })

export type Trigger = typeof TriggerSchema.infer

export const VATDeclarationSchema = type(DocumentSchema)
  .and(
    type({
      'Begin?': 'string',
      'CollectedVAT?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      'CreditVAT?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      'DeductibleVAT?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38),
      'End?': 'string',
      'ExemptTurnover?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38),
      'Number?': 'string',
      'PayableVAT?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      'TaxableTurnover?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38),
    }),
  )
  .configure({ ref: 'VATDeclaration' })

export type VATDeclaration = typeof VATDeclarationSchema.infer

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
        type({
          'About?': 'string',
          'Comment?': 'string',
          'End?': 'string',
          'Home?': 'boolean',
          'Keywords?': 'string[]',
          'Level?': "'confidential' | 'regular' | 'public'",
          'NetIncome?': 'number',
          'NetPosition?': 'number',
          'Start?': 'string',
          'Tax?': 'number',
          'TaxableIncome?': 'number',
          'Turnover?': 'number',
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
        type({
          'Logo?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
          'Name?': 'string',
          'TemplateSpaceId?': 'string',
          'Type?': "'enterprise' | 'company' | 'association'",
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
        type({
          'About?': 'string',
          'Comment?': 'string',
          'ContractReference?': 'string',
          'Designation?': 'string',
          'End?': 'string',
          'Home?': 'boolean',
          'Keywords?': 'string[]',
          'Level?': "'confidential' | 'regular' | 'public'",
          'Start?': 'string',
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
        type(
          type({
            'Balance?': 'number',
            'DocumentId?': 'string',
            'Number?': 'number',
            'StatementDate?': 'string',
          }),
        ).or(
          type({
            'Accounting?': type({
              'AccountedOn?': 'string',
              'Workbook?':
                "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
              'YearMonth?': 'string',
            }),
            'Author?': 'string',
            'Balance?': 'number',
            'Code?': 'string',
            'Comment?': 'string',
            'Date?': 'string',
            'File?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
            'Number?': 'number',
            'StatementDate?': 'string',
            'Title?': 'string',
          }),
        ),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        type({
          'Accounting?': type({
            'AccountedOn?': 'string',
            'Workbook?':
              "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
            'YearMonth?': 'string',
          }),
          'Author?': 'string',
          'Balance?': 'number',
          'Code?': 'string',
          'Comment?': 'string',
          'Date?': 'string',
          'File?': 'File',
          'Number?': 'number',
          'StatementDate?': 'string',
          'Title?': 'string',
        }),
      ),
    },
  },
  description:
    'Bank statement to add (either DocumentId,StatementDate either (File,Name,Content64Encoded,Title,StatementDate) is mandatory)',
  required: true,
}
export const BusinessGroupRequestBody = {
  content: { 'application/json': { schema: resolver(type({ 'Name?': 'string' })) } },
  description: 'BusinessGroup to add',
  required: true,
}
export const CollectiveDecisionRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'About?': 'string',
          'Comment?': 'string',
          'Date?': 'string',
          'DividendDistributions?': 'number',
          'DividendDistributionsDate?': 'string',
          'Event?': type(
            "'EGM' | 'CGM' | 'OGM' | 'ConstituentAssembly' | 'SolePartner' | 'OtherEvent' | 'Other' | 'Office' | 'ExecutiveCommittee' | 'Consulting' | 'Board' | 'PartnersMeeting'",
          ).describe(
            "for space type 'company' enums allowed are  'EGM','CGM','OGM','ConstituentAssembly','SolePartner','OtherEvent','Office','ExecutiveCommittee','Consulting','Board','PartnersMeeting' and for space type 'association' enums allowed are 'EGM','CGM','OGM','Other','Office','ExecutiveCommittee'",
          ),
          'Home?': 'boolean',
          'Keywords?': 'string[]',
          'Level?': "'confidential' | 'regular' | 'public'",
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
        type({
          'About?': 'string',
          'ArchivalDate?': 'string',
          'Home?': 'boolean',
          'Keywords?': 'string[]',
          'Level?': "'confidential' | 'regular' | 'public'",
          'Name?': 'string',
          'Rights?': 'boolean',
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
        type({
          'ApeCode?': 'string',
          'ArchivalDate?': 'string',
          'Comment?': 'string',
          'LegalName?': 'string',
          'LegalStatut?': 'string',
          'Name?': 'string',
          'RegistrationNumber?': 'string',
          'Type?': 'string',
          'VatNumber?': 'string',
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
        type(
          type({
            'Amount?': 'string',
            'Designation?': 'string',
            'DocumentId?': 'string',
            'Reference?': 'string',
            'StartDate?': 'string',
            'Type?':
              "'contract' | 'engagement-letter' | 'amendment' | 'purchase-order' | 'delivery-order' | 'quotation' | 'other'",
          }),
        ).or(
          type({
            'Accounting?': type({
              'AccountedOn?': 'string',
              'Workbook?':
                "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
              'YearMonth?': 'string',
            }),
            'Amount?': 'string',
            'Author?': 'string',
            'Code?': 'string',
            'Comment?': 'string',
            'Date?': 'string',
            'Designation?': 'string',
            'File?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
            'Reference?': 'string',
            'StartDate?': 'string',
            'Title?': 'string',
            'Type?':
              "'contract' | 'engagement-letter' | 'amendment' | 'purchase-order' | 'delivery-order' | 'quotation' | 'other'",
          }),
        ),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        type({
          'Accounting?': type({
            'AccountedOn?': 'string',
            'Workbook?':
              "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
            'YearMonth?': 'string',
          }),
          'Amount?': 'string',
          'Author?': 'string',
          'Code?': 'string',
          'Comment?': 'string',
          'Date?': 'string',
          'Designation?': 'string',
          'File?': 'File',
          'Reference?': 'string',
          'StartDate?': 'string',
          'Title?': 'string',
          'Type?':
            "'contract' | 'engagement-letter' | 'amendment' | 'purchase-order' | 'delivery-order' | 'quotation' | 'other'",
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
        type(
          type({
            'Amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
            'DeclarationDate?': 'string',
            'DocumentId?': 'string',
            'Order?':
              "'1st advance' | '2nd advance' | '3rd advance' | '4th advance' | 'regularization'",
            'Rate?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
            'TaxBase?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
          }),
        ).or(
          type({
            'Accounting?': type({
              'AccountedOn?': 'string',
              'Workbook?':
                "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
              'YearMonth?': 'string',
            }),
            'Amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
            'Author?': 'string',
            'Code?': 'string',
            'Comment?': 'string',
            'Date?': 'string',
            'DeclarationDate?': 'string',
            'File?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
            'Order?':
              "'1st advance' | '2nd advance' | '3rd advance' | '4th advance' | 'regularization'",
            'Rate?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
            'TaxBase?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'Title?': 'string',
          }),
        ),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        type({
          'Accounting?': type({
            'AccountedOn?': 'string',
            'Workbook?':
              "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
            'YearMonth?': 'string',
          }),
          'Amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
          'Author?': 'string',
          'Code?': 'string',
          'Comment?': 'string',
          'Date?': 'string',
          'DeclarationDate?': 'string',
          'File?': 'File',
          'Order?':
            "'1st advance' | '2nd advance' | '3rd advance' | '4th advance' | 'regularization'",
          'Rate?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
          'TaxBase?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
          'Title?': 'string',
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
        type({
          'ClientManagement?': "'no' | 'manager' | 'adn'",
          'EmployeeAccess?': 'boolean',
          'Folders?': type(type({ 'Id?': 'string', 'Right?': "'read' | 'write'" })).array(),
          'GroupIds?': 'string[]',
          'IsAdmin?': 'boolean',
          'Player?': "'guest' | 'owner' | 'manager' | 'assistant' | 'collaborator'",
          'PlayerEnd?': 'string',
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
        type({
          'About?': 'string',
          'Comment?': 'string',
          'CustomerNumber?': 'string',
          'Designation?': 'string',
          'End?': 'string',
          'Home?': 'boolean',
          'Keywords?': 'string[]',
          'Level?': "'confidential' | 'regular' | 'public'",
          'PortfolioId?': 'string',
          'Start?': 'string',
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
        type({
          'Address?': type({
            'City?': 'string',
            'Complement?': 'string',
            'Country?': 'string',
            'Street?': 'string',
            'ZipCode?': 'string',
          }),
          'Designation?': 'string',
          'Email?': 'string[]',
          'Phone?': 'string[]',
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
        type(type({ 'DocumentId?': 'string' })).or(
          type({
            'Accounting?': type({
              'AccountedOn?': 'string',
              'Workbook?':
                "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
              'YearMonth?': 'string',
            }),
            'Author?': 'string',
            'Code?': 'string',
            'Comment?': 'string',
            'Date?': 'string',
            'File?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
            'Title?': 'string',
          }),
        ),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        type({
          'Accounting?': type({
            'AccountedOn?': 'string',
            'Workbook?':
              "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
            'YearMonth?': 'string',
          }),
          'Author?': 'string',
          'Code?': 'string',
          'Comment?': 'string',
          'Date?': 'string',
          'File?': 'File',
          'Title?': 'string',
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
        type({
          'Accounting?': type({
            'AccountedOn?': 'string',
            'Workbook?':
              "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
            'YearMonth?': 'string',
          }),
          'Author?': 'string',
          'Code?': 'string',
          'Comment?': 'string',
          'Date?': 'string',
          File: type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
          Title: 'string',
        }),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        type({
          'Accounting?': type({
            'AccountedOn?': 'string',
            'Workbook?':
              "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
            'YearMonth?': 'string',
          }),
          'Author?': 'string',
          'Code?': 'string',
          'Comment?': 'string',
          'Date?': 'string',
          File: 'File',
          Title: 'string',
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
        type({
          'About?': 'string',
          'Comment?': 'string',
          'ContractType?': 'string',
          'EmployeeNumber?': 'string',
          'End?': 'string',
          'Function?': 'string',
          'Home?': 'boolean',
          'Keywords?': 'string[]',
          'Level?': "'confidential' | 'regular' | 'public'",
          'PostalMail?': 'boolean',
          'SSNumber?': 'string',
          'Start?': 'string',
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
        type(
          type({
            'Account?': "'CAB' | 'IKM' | 'PRK' | 'TXI' | 'VOY' | 'PTT' | 'FHR' | 'DIV' | 'RES'",
            'ArchivalDate?': 'string',
            'BeforeVAT?': 'number',
            'DocumentId?': 'string',
            'ExpenseDate?': 'string',
            'ExpenseReportId?': 'string',
            'Provider?': 'string',
            'Reason?': 'string',
            'Status?': "'R' | 'V' | 'W'",
            'VAT?': 'number',
          }),
        ).or(
          type({
            'Account?': "'CAB' | 'IKM' | 'PRK' | 'TXI' | 'VOY' | 'PTT' | 'FHR' | 'DIV' | 'RES'",
            'Accounting?': type({
              'AccountedOn?': 'string',
              'Workbook?':
                "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
              'YearMonth?': 'string',
            }),
            'ArchivalDate?': 'string',
            'Author?': 'string',
            'BeforeVAT?': 'number',
            'Code?': 'string',
            'Comment?': 'string',
            'Date?': 'string',
            'ExpenseDate?': 'string',
            'ExpenseReportId?': 'string',
            'File?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
            'Provider?': 'string',
            'Reason?': 'string',
            'Status?': "'R' | 'V' | 'W'",
            'Title?': 'string',
            'VAT?': 'number',
          }),
        ),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        type({
          'Account?': "'CAB' | 'IKM' | 'PRK' | 'TXI' | 'VOY' | 'PTT' | 'FHR' | 'DIV' | 'RES'",
          'Accounting?': type({
            'AccountedOn?': 'string',
            'Workbook?':
              "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
            'YearMonth?': 'string',
          }),
          'ArchivalDate?': 'string',
          'Author?': 'string',
          'BeforeVAT?': 'number',
          'Code?': 'string',
          'Comment?': 'string',
          'Date?': 'string',
          'ExpenseDate?': 'string',
          'ExpenseReportId?': 'string',
          'File?': 'File',
          'Provider?': 'string',
          'Reason?': 'string',
          'Status?': "'R' | 'V' | 'W'",
          'Title?': 'string',
          'VAT?': 'number',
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
        type(
          type({
            'BeforeVAT?': 'number',
            'Date?': 'string',
            'DocumentId?': 'string',
            'ExpenseDate?': 'string',
            'InclVAT?': 'number',
            'ProcessingDate?': 'string',
            'VAT?': 'number',
          }),
        ).or(
          type({
            'Accounting?': type({
              'AccountedOn?': 'string',
              'Workbook?':
                "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
              'YearMonth?': 'string',
            }),
            'Author?': 'string',
            'BeforeVAT?': 'number',
            'Code?': 'string',
            'Comment?': 'string',
            'Date?': 'string',
            'ExpenseDate?': 'string',
            'File?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
            'InclVAT?': 'number',
            'ProcessingDate?': 'string',
            'Title?': 'string',
            'VAT?': 'number',
          }),
        ),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        type({
          'Accounting?': type({
            'AccountedOn?': 'string',
            'Workbook?':
              "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
            'YearMonth?': 'string',
          }),
          'Author?': 'string',
          'BeforeVAT?': 'number',
          'Code?': 'string',
          'Comment?': 'string',
          'Date?': 'string',
          'ExpenseDate?': 'string',
          'File?': 'File',
          'InclVAT?': 'number',
          'ProcessingDate?': 'string',
          'Title?': 'string',
          'VAT?': 'number',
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
        type({
          'About?': 'string',
          'ArchivalDate?': 'string',
          'Home?': 'boolean',
          'Keywords?': 'string[]',
          'Level?': "'confidential' | 'regular' | 'public'",
          'Name?': 'string',
        }),
      ),
    },
  },
  description: 'Folder to add',
  required: true,
}
export const GroupRequestBody = {
  content: {
    'application/json': { schema: resolver(type({ 'EndDate?': 'string', 'Name?': 'string' })) },
  },
  description: 'Group',
  required: true,
}
export const HubDocumentsRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'Accounting?': type({
            'AccountedOn?': 'string',
            'Workbook?':
              "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
            'YearMonth?': 'string',
          }),
          'AddContractAllowed?': 'boolean',
          'Author?': 'string',
          'Comment?': 'string',
          'Date?': 'string',
          File: type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
          Title: 'string',
        }),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        type({
          'Accounting?': type({
            'AccountedOn?': 'string',
            'Workbook?':
              "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
            'YearMonth?': 'string',
          }),
          'Author?': 'string',
          'Comment?': 'string',
          'Date?': 'string',
          File: 'File',
          Title: 'string',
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
        type({
          'About?': 'string',
          'Comment?': 'string',
          'CustomerNumber?': 'string',
          'Designation?': 'string',
          'End?': 'string',
          'Home?': 'boolean',
          'Keywords?': 'string[]',
          'Level?': "'confidential' | 'regular' | 'public'",
          'PolicyNumber?': 'string',
          'Start?': 'string',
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
        type(
          type({
            'BeforeVAT?': 'number',
            'Date?': 'string',
            'DocumentId?': 'string',
            'DueDate?': 'string',
            'InclVAT?': 'number',
            'InvoiceDate?': 'string',
            'Number?': 'string',
            'PaymentDate?': 'string',
            'Type?':
              "'commercial-invoice' | 'credit-note' | 'amending-invoice' | 'self-billing' | 'credit-self-billing' | 'down-payment-invoice' | 'informations-invoice'",
            'VAT?': 'number',
          }),
        ).or(
          type({
            'Accounting?': type({
              'AccountedOn?': 'string',
              'Workbook?':
                "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
              'YearMonth?': 'string',
            }),
            'Author?': 'string',
            'BeforeVAT?': 'number',
            'Code?': 'string',
            'Comment?': 'string',
            'Date?': 'string',
            'DueDate?': 'string',
            'File?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
            'InclVAT?': 'number',
            'InvoiceDate?': 'string',
            'Number?': 'string',
            'PaymentDate?': 'string',
            'Title?': 'string',
            'Type?':
              "'commercial-invoice' | 'credit-note' | 'amending-invoice' | 'self-billing' | 'credit-self-billing' | 'down-payment-invoice' | 'informations-invoice'",
            'VAT?': 'number',
          }),
        ),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        type({
          'Accounting?': type({
            'AccountedOn?': 'string',
            'Workbook?':
              "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
            'YearMonth?': 'string',
          }),
          'Author?': 'string',
          'BeforeVAT?': 'number',
          'Code?': 'string',
          'Comment?': 'string',
          'Date?': 'string',
          'DueDate?': 'string',
          'File?': 'File',
          'InclVAT?': 'number',
          'InvoiceDate?': 'string',
          'Number?': 'string',
          'PaymentDate?': 'string',
          'Title?': 'string',
          'Type?':
            "'commercial-invoice' | 'credit-note' | 'amending-invoice' | 'self-billing' | 'credit-self-billing' | 'down-payment-invoice' | 'informations-invoice'",
          'VAT?': 'number',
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
        type({
          'About?': 'string',
          'Amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
          'Category?':
            "'debt spreading' | 'bank loan' | 'current account' | 'overdraft agreement' | 'leasing' | 'obligation'",
          'Comment?': 'string',
          'Designation?': 'string',
          'DueAmount?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'End?': 'string',
          'Home?': 'boolean',
          'Keywords?': 'string[]',
          'Level?': "'confidential' | 'regular' | 'public'",
          'MonthsNumber?': 'number',
          'Rate?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
          'Start?': 'string',
          'TotalCost?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
        }),
      ),
    },
  },
  description: 'Loan to add (except name, class and archivaldate)',
  required: true,
}
export const LogsRequestBody = {
  content: { 'application/json': { schema: resolver(type({ 'Enabled?': 'boolean' })) } },
  description: 'State of activation of the logs',
}
export const MailingDocumentRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'Address?': type({
            'City?': 'string',
            'Complement?': 'string',
            'Country?': 'string',
            'Street?': 'string',
            'ZipCode?': 'string',
          }),
          'Name?': 'string',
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
        type({
          'Author?': 'string',
          'Comment?': 'string',
          'Date?': 'string',
          File: type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
          Title: 'string',
        }),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        type({
          'Author?': 'string',
          'Comment?': 'string',
          'Date?': 'string',
          File: 'File',
          Title: 'string',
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
        type({
          'Level?': "'confidential' | 'regular'",
          'MessageDate?': 'string',
          'Notify?': type({ 'How?': "'std' | 'mail' | 'sms'", 'MemberIds?': 'string[]' }),
          'Text?': 'string',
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
        type(type({ 'Right?': "'write' | 'read' | 'none'" })).and(
          type({
            'About?': 'string',
            'Home?': 'boolean',
            'Keywords?': 'string[]',
            'Level?': "'confidential' | 'regular' | 'public'",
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
        type({
          'About?': 'string',
          'Comment?': 'string',
          'End?': 'string',
          'Home?': 'boolean',
          'Keywords?': 'string[]',
          'Level?': "'confidential' | 'regular' | 'public'",
          'NetIncome?': 'number',
          'NetPosition?': 'number',
          'Start?': 'string',
          'Tax?': 'number',
          'TaxableIncome?': 'number',
          'Turnover?': 'number',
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
        type({
          'About?': 'string',
          'Comment?': 'string',
          'ContractReference?': 'string',
          'Designation?': 'string',
          'End?': 'string',
          'Home?': 'boolean',
          'Keywords?': 'string[]',
          'Level?': "'confidential' | 'regular' | 'public'",
          'Start?': 'string',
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
        type({ 'Balance?': 'number', 'Number?': 'number', 'StatementDate?': 'string' }),
      ),
    },
  },
  description: 'A bank statement to modify',
}
export const ModifyBusinessGroupRequestBody = {
  content: { 'application/json': { schema: resolver(type({ 'Name?': 'string' })) } },
  description: 'BusinessGroup to modify',
  required: true,
}
export const ModifyCFolderRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'About?': 'string',
          'ArchivalDate?': 'string',
          'Home?': 'boolean',
          'Keywords?': 'string[]',
          'Level?': "'confidential' | 'regular' | 'public'",
          'Name?': 'string',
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
        type({
          'About?': 'string',
          'Comment?': 'string',
          'Date?': 'string',
          'DividendDistributions?': 'number',
          'DividendDistributionsDate?': 'string',
          'Event?': type(
            "'EGM' | 'CGM' | 'OGM' | 'ConstituentAssembly' | 'SolePartner' | 'OtherEvent' | 'Other' | 'Office' | 'ExecutiveCommittee' | 'Consulting' | 'Board' | 'PartnersMeeting'",
          ).describe(
            "for space type 'company' enums allowed are  'EGM','CGM','OGM','ConstituentAssembly','SolePartner','OtherEvent','Office','ExecutiveCommittee','Consulting','Board','PartnersMeeting' and for space type 'association' enums allowed are 'EGM','CGM','OGM','Other','Office','ExecutiveCommittee'",
          ),
          'Home?': 'boolean',
          'Keywords?': 'string[]',
          'Level?': "'confidential' | 'regular' | 'public'",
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
        type({
          'ApeCode?': 'string',
          'ArchivalDate?': 'string',
          'Comment?': 'string',
          'LegalName?': 'string',
          'LegalStatut?': 'string',
          'Name?': 'string',
          'RegistrationNumber?': 'string',
          'Type?': 'string',
          'VatNumber?': 'string',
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
        type({
          'Amount?': 'string',
          'Designation?': 'string',
          'Reference?': 'string',
          'StartDate?': 'string',
          'Type?':
            "'contract' | 'engagement-letter' | 'amendment' | 'purchase-order' | 'delivery-order' | 'quotation' | 'other'",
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
        type({
          'Amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
          'DeclarationDate?': 'string',
          'Order?':
            "'1st advance' | '2nd advance' | '3rd advance' | '4th advance' | 'regularization'",
          'Rate?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
          'TaxBase?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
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
        type({
          'About?': 'string',
          'Comment?': 'string',
          'CustomerNumber?': 'string',
          'Designation?': 'string',
          'End?': 'string',
          'Home?': 'boolean',
          'KeepOld?': 'boolean',
          'Keywords?': 'string[]',
          'Level?': "'confidential' | 'regular' | 'public'",
          'PortfolioId?': 'string',
          'SecondaryPortfolioId?': 'string',
          'Start?': 'string',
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
        type({
          'Groups?':
            "'tax' | 'wealth management' | 'social' | 'social manager' | 'purchases' | 'sales' | 'legal' | 'accounting'",
          'IsAdmin?': 'boolean',
          'Role?': "'collaborator' | 'assistant' | 'empty'",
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
        type({
          'Accounting?': type({
            'AccountedOn?': 'string',
            'Workbook?':
              "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
            'YearMonth?': 'string',
          }),
          'Author?': 'string',
          'Code?': 'string',
          'Comment?': 'string',
          'Date?': 'string',
          'Title?': 'string',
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
        type(type({ 'Email?': 'string' })).or(
          type({ 'Email?': 'string', 'EmailCode?': 'string', 'SMSCode?': 'string' }),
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
        type({
          'About?': 'string',
          'Comment?': 'string',
          'ContractType?': 'string',
          'EmployeeNumber?': 'string',
          'End?': 'string',
          'Function?': 'string',
          'Home?': 'boolean',
          'Keywords?': 'string[]',
          'Level?': "'confidential' | 'regular' | 'public'",
          'PostalMail?': 'boolean',
          'SSNumber?': 'string',
          'Start?': 'string',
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
        type({
          'Account?': "'CAB' | 'IKM' | 'PRK' | 'TXI' | 'VOY' | 'PTT' | 'FHR' | 'DIV' | 'RES'",
          'ArchivalDate?': 'string',
          'BeforeVAT?': 'number',
          'ExpenseDate?': 'string',
          'ExpenseReportId?': 'string',
          'Provider?': 'string',
          'Reason?': 'string',
          'Status?': "'R' | 'V' | 'W'",
          'VAT?': 'number',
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
        type({
          'BeforeVAT?': 'number',
          'ExpenseDate?': 'string',
          'InclVAT?': 'number',
          'ProcessingDate?': 'string',
          'VAT?': 'number',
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
        type({
          'About?': 'string',
          'Home?': 'boolean',
          'Keywords?': 'string[]',
          'Level?': "'confidential' | 'regular' | 'public'",
        }),
      ),
    },
  },
  description: 'Folder to modify (except Name, Class,ModificationDate and ArchivalDate)',
  required: true,
}
export const ModifyFolderGroupRequestBody = {
  content: { 'application/json': { schema: resolver(type({ 'Right?': "'read' | 'write'" })) } },
  description: 'Group to modify to add folder access',
  required: true,
}
export const ModifyGroupRequestBody = {
  content: {
    'application/json': { schema: resolver(type({ 'EndDate?': 'string', 'Name?': 'string' })) },
  },
  description: 'Group to modify',
  required: true,
}
export const ModifyInsuranceRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'About?': 'string',
          'Comment?': 'string',
          'CustomerNumber?': 'string',
          'Designation?': 'string',
          'End?': 'string',
          'Home?': 'boolean',
          'Keywords?': 'string[]',
          'Level?': "'confidential' | 'regular' | 'public'",
          'PolicyNumber?': 'string',
          'Start?': 'string',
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
        type({
          'BeforeVAT?': 'number',
          'DueDate?': 'string',
          'InclVAT?': 'number',
          'InvoiceDate?': 'string',
          'Number?': 'string',
          'PaymentDate?': 'string',
          'Type?':
            "'commercial-invoice' | 'credit-note' | 'amending-invoice' | 'self-billing' | 'credit-self-billing' | 'down-payment-invoice' | 'informations-invoice'",
          'VAT?': 'number',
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
        type({
          'About?': 'string',
          'Amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
          'Category?':
            "'debt spreading' | 'bank loan' | 'current account' | 'overdraft agreement' | 'leasing' | 'obligation'",
          'Comment?': 'string',
          'Designation?': 'string',
          'DueAmount?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'End?': 'string',
          'Home?': 'boolean',
          'Keywords?': 'string[]',
          'Level?': "'confidential' | 'regular' | 'public'",
          'MonthsNumber?': 'number',
          'Rate?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
          'Start?': 'string',
          'TotalCost?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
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
        type({
          'Level?': "'confidential' | 'regular'",
          'MessageDate?': 'string',
          'Notify?': type({ 'How?': "'std' | 'mail' | 'sms'", 'MemberIds?': 'string[]' }),
          'Text?': 'string',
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
        type(type({ 'Mobile?': 'string' })).or(
          type({ 'Mobile?': 'string', 'Password?': 'string', 'SMSCode?': 'string' }),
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
        type({
          'Amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
          'DeclarationDate?': 'string',
          'Reference?': 'string',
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
        type({
          'Comment?': 'string',
          'Designation?': 'string',
          'Ident?': 'string',
          'Link?': 'string',
          'Password?': 'string',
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
        type({
          'Begin?': 'string',
          'EmployeeContributions?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'EmployerContributions?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'End?': 'string',
          'NetAmount?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'TotalGrossAmount?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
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
        type({
          'Begin?': 'string',
          'EmployeeContributions?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'EmployerContributions?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'End?': 'string',
          'FixedGrossAmount?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'NetAmount?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'TotalGrossAmount?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'Vacation?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
          'VariableGrossAmount?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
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
        type({
          'Address?': type({
            'City?': 'string',
            'Complement?': 'string',
            'Country?': 'string',
            'Street?': 'string',
            'ZipCode?': 'string',
          }),
          'ArchivalDate?': 'string',
          'Birth?': type({ 'Date?': 'number.integer', 'Place?': 'string' }),
          'Comment?': 'string',
          'Email?': 'string',
          'FirstName?': 'string',
          'Mobile?': 'string',
          'Name?': 'string',
          'Sex?': "'male' | 'female'",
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
        type({
          'ClientManagement?': "'no' | 'manager' | 'adn'",
          'IsAdmin?': 'boolean',
          Player: "'guest' | 'owner' | 'manager' | 'assistant' | 'collaborator'",
          'PlayerEnd?': 'string',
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
        type({
          'Apply?': 'boolean',
          'Groups?':
            "'tax' | 'wealth management' | 'social' | 'social manager' | 'purchases' | 'sales' | 'legal' | 'accounting'",
          'IsAdmin?': 'boolean',
          'Role?': "'collaborator' | 'assistant' | 'empty'",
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
        type({
          'About?': 'string',
          'Brand?': 'string',
          'Comment?': 'string',
          'CompanyTax?': 'boolean',
          'DateIn?': 'string',
          'DateOut?': 'string',
          'Designation?': 'string',
          'Home?': 'boolean',
          'Keywords?': 'string[]',
          'Level?': "'confidential' | 'regular' | 'public'",
          'Model?': 'string',
          'RegistrationDate?': 'string',
          'RegistrationNumber?': 'string',
          'Type?': 'string',
          'Value?': 'number',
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
        type({
          'Birth?': type({
            'City?': 'string',
            'Country?': 'string',
            'Date?': 'string',
            'ZipCode?': 'string',
          }),
          'BirthName?': 'string',
          'Email?': 'string',
          'FirstName?': 'string',
          'IDFile?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
          'Name?': 'string',
          'Sex?': "'male' | 'female'",
        }),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        type({
          'Birth?': type({
            'City?': 'string',
            'Country?': 'string',
            'Date?': 'string',
            'ZipCode?': 'string',
          }),
          'BirthName?': 'string',
          'Email?': 'string',
          'FirstName?': 'string',
          'IDFile?': 'File',
          'Name?': 'string',
          'Sex?': "'male' | 'female'",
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
        type({
          'About?': 'string',
          'Comment?': 'string',
          'Designation?': 'string',
          'End?': 'string',
          'Home?': 'boolean',
          'Keywords?': 'string[]',
          'Level?': "'confidential' | 'regular' | 'public'",
          'ProviderNumber?': 'string',
          'Start?': 'string',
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
      schema: resolver(type({ 'Status?': "'waiting' | 'ended' | 'validated'" })),
    },
  },
  description: 'Status to modify',
  required: true,
}
export const ModifySocialContractRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'ContractDate?': 'string',
          'ContractDuration?': 'string',
          'ContractualChange?': 'string',
          'Position?': 'string',
          'WageDevelopments?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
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
        type({
          'Amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
          'DeclarationDate?': 'string',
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
        type({
          'About?': 'string',
          'Comment?': 'string',
          'Designation?': 'string',
          'End?': 'string',
          'Home?': 'boolean',
          'Keywords?': 'string[]',
          'Level?': "'confidential' | 'regular' | 'public'",
          'Periodicity?': "'monthly' | 'quarterly' | 'half-yearly' | 'annual' | 'null'",
          'Start?': 'string',
          'Type?': "'mandatory' | 'optional' | 'null'",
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
        type({
          'Logo?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
          'Name?': 'string',
          'TemplateSpaceId?': 'string',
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
        type({
          'About?': 'string',
          'ArchivalDate?': 'string',
          'Comment?': 'string',
          'Designation?': 'string',
          'End?': 'string',
          'Home?': 'boolean',
          'Keywords?': 'string[]',
          'Level?': "'confidential' | 'regular' | 'public'",
          'Start?': 'string',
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
        type({
          'Begin?': 'string',
          'CollectedVAT?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'CreditVAT?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'DeductibleVAT?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'End?': 'string',
          'ExemptTurnover?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'Number?': 'string',
          'PayableVAT?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'TaxableTurnover?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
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
        type(
          type({
            'Amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
            'DeclarationDate?': 'string',
            'DocumentId?': 'string',
            'Reference?': 'string',
          }),
        ).or(
          type({
            'Accounting?': type({
              'AccountedOn?': 'string',
              'Workbook?':
                "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
              'YearMonth?': 'string',
            }),
            'Amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
            'Author?': 'string',
            'Code?': 'string',
            'Comment?': 'string',
            'Date?': 'string',
            'DeclarationDate?': 'string',
            'File?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
            'Reference?': 'string',
            'Title?': 'string',
          }),
        ),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        type({
          'Accounting?': type({
            'AccountedOn?': 'string',
            'Workbook?':
              "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
            'YearMonth?': 'string',
          }),
          'Amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
          'Author?': 'string',
          'Code?': 'string',
          'Comment?': 'string',
          'Date?': 'string',
          'DeclarationDate?': 'string',
          'File?': 'File',
          'Reference?': 'string',
          'Title?': 'string',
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
        type({
          'Groups?': "'tax' | 'wealth management' | 'legal'",
          'Role?': "'collaborator' | 'manager'",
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
        type({
          'Comment?': 'string',
          'Designation?': 'string',
          'Ident?': 'string',
          'Link?': 'string',
          'Password?': 'string',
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
        type(
          type({
            'Begin?': 'string',
            'DocumentId?': 'string',
            'EmployeeContributions?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'EmployerContributions?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'End?': 'string',
            'FixedGrossAmount?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'NetAmount?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'TotalGrossAmount?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'Vacation?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'VariableGrossAmount?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
          }),
        ).or(
          type({
            'Accounting?': type({
              'AccountedOn?': 'string',
              'Workbook?':
                "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
              'YearMonth?': 'string',
            }),
            'Author?': 'string',
            'Begin?': 'string',
            'Code?': 'string',
            'Comment?': 'string',
            'Date?': 'string',
            'EmployeeContributions?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'EmployerContributions?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'End?': 'string',
            'File?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
            'FixedGrossAmount?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'NetAmount?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'Title?': 'string',
            'TotalGrossAmount?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'Vacation?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'VariableGrossAmount?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
          }),
        ),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        type({
          'Accounting?': type({
            'AccountedOn?': 'string',
            'Workbook?':
              "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
            'YearMonth?': 'string',
          }),
          'Author?': 'string',
          'Begin?': 'string',
          'Code?': 'string',
          'Comment?': 'string',
          'Date?': 'string',
          'EmployeeContributions?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'EmployerContributions?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'End?': 'string',
          'File?': 'File',
          'FixedGrossAmount?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'NetAmount?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'Title?': 'string',
          'TotalGrossAmount?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'Vacation?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
          'VariableGrossAmount?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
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
        type(
          type(PaySlipSchema).and(
            type({ 'File?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }) }),
          ),
        ).array(),
      ),
    },
    'multipart/form-data': {
      schema: resolver(type(type(PaySlipSchema).and(type({ 'File?': 'File' }))).array()),
    },
  },
  description: 'Payslips to add',
  required: true,
}
export const PayrollRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        type(
          type({
            'Begin?': 'string',
            'DocumentId?': 'string',
            'EmployeeContributions?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'EmployerContributions?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'End?': 'string',
            'NetAmount?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'TotalGrossAmount?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
          }),
        ).or(
          type({
            'Accounting?': type({
              'AccountedOn?': 'string',
              'Workbook?':
                "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
              'YearMonth?': 'string',
            }),
            'Author?': 'string',
            'Begin?': 'string',
            'Code?': 'string',
            'Comment?': 'string',
            'Date?': 'string',
            'EmployeeContributions?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'EmployerContributions?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'End?': 'string',
            'File?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
            'NetAmount?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'Title?': 'string',
            'TotalGrossAmount?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
          }),
        ),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        type({
          'Accounting?': type({
            'AccountedOn?': 'string',
            'Workbook?':
              "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
            'YearMonth?': 'string',
          }),
          'Author?': 'string',
          'Begin?': 'string',
          'Code?': 'string',
          'Comment?': 'string',
          'Date?': 'string',
          'EmployeeContributions?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'EmployerContributions?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'End?': 'string',
          'File?': 'File',
          'NetAmount?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'Title?': 'string',
          'TotalGrossAmount?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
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
        type({
          'Address?': type({
            'City?': 'string',
            'Complement?': 'string',
            'Country?': 'string',
            'Street?': 'string',
            'ZipCode?': 'string',
          }),
          'ArchivalDate?': 'string',
          'Birth?': type({ 'Date?': 'number.integer', 'Place?': 'string' }),
          'Comment?': 'string',
          'Email?': 'string',
          'FirstName?': 'string',
          'Mobile?': 'string',
          'Name?': 'string',
          'Sex?': "'male' | 'female'",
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
        type({
          'About?': 'string',
          'ArchivalDate?': 'string',
          'Designation?': 'string',
          'Home?': 'boolean',
          'Keywords?': 'string[]',
          'Level?': "'confidential' | 'regular' | 'public'",
          'Name?': 'string',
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
        type({
          'About?': 'string',
          'Brand?': 'string',
          'Comment?': 'string',
          'CompanyTax?': 'boolean',
          'DateIn?': 'string',
          'DateOut?': 'string',
          'Designation?': 'string',
          'Home?': 'boolean',
          'Keywords?': 'string[]',
          'Level?': "'confidential' | 'regular' | 'public'",
          'Model?': 'string',
          'RegistrationDate?': 'string',
          'RegistrationNumber?': 'string',
          'Type?': 'string',
          'Value?': 'number',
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
        type({
          'Birth?': type({
            'City?': 'string',
            'Country?': 'string',
            'Date?': 'string',
            'ZipCode?': 'string',
          }),
          'BirthName?': 'string',
          'Email?': 'string',
          'FirstName?': 'string',
          'IDFile?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
          'Name?': 'string',
          'Sex?': "'male' | 'female'",
        }),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        type({
          'Birth?': type({
            'City?': 'string',
            'Country?': 'string',
            'Date?': 'string',
            'ZipCode?': 'string',
          }),
          'BirthName?': 'string',
          'Email?': 'string',
          'FirstName?': 'string',
          'IDFile?': 'File',
          'Name?': 'string',
          'Sex?': "'male' | 'female'",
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
        type({
          'About?': 'string',
          'Comment?': 'string',
          'Designation?': 'string',
          'End?': 'string',
          'Home?': 'boolean',
          'Keywords?': 'string[]',
          'Level?': "'confidential' | 'regular' | 'public'",
          'ProviderNumber?': 'string',
          'Start?': 'string',
        }),
      ),
    },
  },
  description: 'Provider to add (except name, class and archivaldate)',
  required: true,
}
export const RegistrationRequestBody = {
  content: {
    'application/json': { schema: resolver(type({ 'Code?': 'string', 'Secret?': 'string' })) },
  },
  description: 'code and secret to accept the invitation',
  required: true,
}
export const RequiredDocumentRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        type({ 'File?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }) }),
      ),
    },
    'multipart/form-data': { schema: resolver(type({ 'File?': 'File', 'Name?': 'string' })) },
  },
  description: 'Required Document to add',
  required: true,
}
export const SendInvitationRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'Contact?': 'string',
          'Message?': 'string',
          'Signature?': 'string',
          'Subject?': 'string',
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
        type(
          type({
            'ContractDate?': 'string',
            'ContractDuration?': 'string',
            'ContractualChange?': 'string',
            'DocumentId?': 'string',
            'Position?': 'string',
            'WageDevelopments?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
          }),
        ).or(
          type({
            'Accounting?': type({
              'AccountedOn?': 'string',
              'Workbook?':
                "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
              'YearMonth?': 'string',
            }),
            'Author?': 'string',
            'Code?': 'string',
            'Comment?': 'string',
            'ContractDate?': 'string',
            'ContractDuration?': 'string',
            'ContractualChange?': 'string',
            'Date?': 'string',
            'File?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
            'Position?': 'string',
            'Title?': 'string',
            'WageDevelopments?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
          }),
        ),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        type({
          'Accounting?': type({
            'AccountedOn?': 'string',
            'Workbook?':
              "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
            'YearMonth?': 'string',
          }),
          'Author?': 'string',
          'Code?': 'string',
          'Comment?': 'string',
          'ContractDate?': 'string',
          'ContractDuration?': 'string',
          'ContractualChange?': 'string',
          'Date?': 'string',
          'File?': 'File',
          'Position?': 'string',
          'Title?': 'string',
          'WageDevelopments?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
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
        type(
          type({
            'Amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
            'DeclarationDate?': 'string',
            'DocumentId?': 'string',
          }),
        ).or(
          type({
            'Accounting?': type({
              'AccountedOn?': 'string',
              'Workbook?':
                "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
              'YearMonth?': 'string',
            }),
            'Amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
            'Author?': 'string',
            'Code?': 'string',
            'Comment?': 'string',
            'Date?': 'string',
            'DeclarationDate?': 'string',
            'File?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
            'Title?': 'string',
          }),
        ),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        type({
          'Accounting?': type({
            'AccountedOn?': 'string',
            'Workbook?':
              "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
            'YearMonth?': 'string',
          }),
          'Amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
          'Author?': 'string',
          'Code?': 'string',
          'Comment?': 'string',
          'Date?': 'string',
          'DeclarationDate?': 'string',
          'File?': 'File',
          'Title?': 'string',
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
        type({
          'About?': 'string',
          'Comment?': 'string',
          'Designation?': 'string',
          'End?': 'string',
          'Home?': 'boolean',
          'Keywords?': 'string[]',
          'Level?': "'confidential' | 'regular' | 'public'",
          'Periodicity?': "'monthly' | 'quarterly' | 'half-yearly' | 'annual' | 'null'",
          'Start?': 'string',
          'Type?': "'mandatory' | 'optional' | 'null'",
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
        type({
          'LegalStatut?': 'string',
          'Logo?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
          'Name?': 'string',
          'RegistrationNumber?': 'string',
          'TemplateSpaceId?': 'string',
          'Type?': "'enterprise' | 'company' | 'association'",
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
      schema: resolver(type({ 'Code?': 'string', 'Comment?': 'string', 'Label?': 'string' })),
    },
  },
  description: 'Status to add or replace',
  required: true,
}
export const TaxContractRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'About?': 'string',
          'Comment?': 'string',
          'Designation?': 'string',
          'End?': 'string',
          'Home?': 'boolean',
          'Keywords?': 'string[]',
          'Level?': "'confidential' | 'regular' | 'public'",
          'Start?': 'string',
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
        type(
          type({
            'Begin?': 'string',
            'CollectedVAT?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'CreditVAT?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'DeductibleVAT?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'DocumentId?': 'string',
            'End?': 'string',
            'ExemptTurnover?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'Number?': 'string',
            'PayableVAT?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'TaxableTurnover?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
          }),
        ).or(
          type({
            'Accounting?': type({
              'AccountedOn?': 'string',
              'Workbook?':
                "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
              'YearMonth?': 'string',
            }),
            'Author?': 'string',
            'Begin?': 'string',
            'Code?': 'string',
            'CollectedVAT?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'Comment?': 'string',
            'CreditVAT?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'Date?': 'string',
            'DeductibleVAT?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'End?': 'string',
            'ExemptTurnover?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'File?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
            'Number?': 'string',
            'PayableVAT?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'TaxableTurnover?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'Title?': 'string',
          }),
        ),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        type({
          'Accounting?': type({
            'AccountedOn?': 'string',
            'Workbook?':
              "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
            'YearMonth?': 'string',
          }),
          'Author?': 'string',
          'Begin?': 'string',
          'Code?': 'string',
          'CollectedVAT?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'Comment?': 'string',
          'CreditVAT?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'Date?': 'string',
          'DeductibleVAT?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'End?': 'string',
          'ExemptTurnover?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'File?': 'File',
          'Number?': 'string',
          'PayableVAT?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'TaxableTurnover?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'Title?': 'string',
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
        type({
          'Author?': 'string',
          'Code?': 'string',
          'Comment?': 'string',
          'Date?': 'string',
          'File?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
          'Title?': 'string',
        }),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        type({
          'Author?': 'string',
          'Code?': 'string',
          'Comment?': 'string',
          'Date?': 'string',
          'File?': 'File',
          'Title?': 'string',
        }),
      ),
    },
  },
  description: 'Version to add',
  required: true,
}
export const ZipRequestBody = {
  content: { 'application/json': { schema: resolver(type({ 'DocumentId?': 'string[]' })) } },
  description: 'Documents to archive',
  required: true,
}

export const AccountingResponse = {
  content: { 'application/json': { schema: resolver(type(AccountingSchema).array()) } },
  description: 'A list of accountings document of the folder',
}
export const AccountingYearResponse = {
  content: {
    'application/json': {
      schema: resolver(type(type(AccountingYearSchema).and(type({ 'Id?': 'string' }))).array()),
    },
  },
  description: 'A list of accounting years',
}
export const AccountingsJournalResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type(
          type({
            'AccountingDate?': 'string',
            'AccountingDocumentId?': 'string',
            'Class?': 'string',
            'Code?': 'string',
            'DeliveryDate?': 'string',
            'Id?': 'string',
            'Number?': 'number.integer',
            'TargetFolder?': type({ 'Id?': 'string', 'Name?': 'string' }),
            'Workbook?':
              "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
            'YearMonth?': 'string',
          }),
        ).array(),
      ),
    },
  },
  description: 'A list of accountings document (journal)',
}
export const BankResponse = {
  content: { 'application/json': { schema: resolver(type(BankSchema).array()) } },
  description: 'A list of bank folders',
}
export const BankStatementResponse = {
  content: { 'application/json': { schema: resolver(type(BankStatementSchema).array()) } },
  description: 'A list of bank statements of the folder bank',
}
export const BusinessGroupResponse = {
  content: { 'application/json': { schema: resolver(type(BusinessGroupSchema).array()) } },
  description: 'A list of groups',
}
export const CollectiveDecisionResponse = {
  content: {
    'application/json': {
      schema: resolver(type(type(CollectiveDecisionSchema).and(type({ 'Id?': 'string' }))).array()),
    },
  },
  description: 'A list of collective decisions',
}
export const CompanyEntityResponse = {
  content: { 'application/json': { schema: resolver(type(CompanyEntitySchema).array()) } },
  description: 'A list of company entities',
}
export const ContractResponse = {
  content: { 'application/json': { schema: resolver(type(ContractSchema).array()) } },
  description: 'A list of contracts folders',
}
export const ContractingCustomerResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type(
          type(CustomerSchema).and(
            type({ 'Contracting?': type({ 'Id?': 'string', 'Type?': 'string' }) }),
          ),
        ).array(),
      ),
    },
  },
  description: 'A list of customer folders',
}
export const ContractingPartnerResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type(
          type({ 'Class?': "'CompanyEntity' | 'Person'", 'Id?': 'string', 'Role?': 'string' }),
        ).array(),
      ),
    },
  },
  description: 'A list of contracting partners',
}
export const ContractingSpaceResponse = {
  content: { 'application/json': { schema: resolver(type({ 'SpaceId?': 'string' })) } },
  description: 'Id of contracting space',
}
export const ContractualRelationshipResponse = {
  content: {
    'application/json': { schema: resolver(type(ContractualRelationshipSchema).array()) },
  },
  description: 'A list of other contract folders',
}
export const ContractualDocumentResponse = {
  content: { 'application/json': { schema: resolver(type(ContractualDocumentSchema).array()) } },
  description: 'A list of documents of the folder',
}
export const CorporateTaxDeclarationResponse = {
  content: {
    'application/json': { schema: resolver(type(CorporateTaxDeclarationSchema).array()) },
  },
  description: 'A list of Corporate Tax declarations',
}
export const CurrentDocumentResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'Author?': 'string',
          'Class?': 'string[]',
          'Code?': 'string',
          'Comment?': 'string',
          'Date?': 'string',
          'Extension?': 'string',
          'Id?': 'string',
          'Title?': 'string',
        }),
      ),
    },
  },
  description: 'current version of the document',
}
export const CustomerResponse = {
  content: { 'application/json': { schema: resolver(type(CustomerSchema).array()) } },
  description: 'A list of customer folders',
}
export const DeliveriesJournalResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type(
          type({
            'Author?': 'string',
            'Class?': 'string',
            'DeleteDate?': 'string',
            'DeliveryDate?': 'string',
            'Id?': 'string',
            'Number?': 'number.integer',
            'TargetFolder?': type({ 'Id?': 'string', 'Name?': 'string' }),
          }),
        ).array(),
      ),
    },
  },
  description: 'A list of document (journal)',
}
export const DetailsResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type(
          type({
            'Address?': type({
              'City?': 'string',
              'Complement?': 'string',
              'Country?': 'string',
              'Street?': 'string',
              'ZipCode?': 'string',
            }),
            'Designation?': 'string',
            'Email?': 'string[]',
            'Phone?': 'string[]',
          }),
        ).array(),
      ),
    },
  },
  description: 'A list of contact details of a person',
}
export const DocumentResponse = {
  content: { 'application/json': { schema: resolver(type(DocumentSchema).array()) } },
  description: 'A list of documents of the folder',
}
export const DocumentDataResponse = {
  content: {
    'application/json': {
      schema: resolver(type(type(DocumentSchema).and(type({ 'Extend?': type({}) }))).array()),
    },
  },
  description: 'A list of documents of the folder',
}
export const DocumentSearchResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type(
          type({
            'Author?': 'string',
            'Code?': 'string',
            'Comment?': 'string',
            'Date?': 'string',
            'Extension?': 'string',
            'Folders?': type(type({ 'Id?': 'string', 'Name?': 'string' })).array(),
            'Id?': 'string',
            'Title?': 'string',
          }),
        ).array(),
      ),
    },
  },
  description: 'A list of documents returned by the search',
}
export const EmployeeResponse = {
  content: { 'application/json': { schema: resolver(type(EmployeeSchema).array()) } },
  description: 'A list of employees folders',
}
export const EmployerResponse = {
  content: { 'application/json': { schema: resolver(type(EmployerSchema).array()) } },
  description: 'A list of employers folders',
}
export const ExpenseProofResponse = {
  content: { 'application/json': { schema: resolver(type(ExpenseProofSchema).array()) } },
  description:
    'A list of expense proof of the folder (if the folder is social the PersonId is also returned)',
}
export const ExpenseReportResponse = {
  content: { 'application/json': { schema: resolver(type(ExpenseReportSchema).array()) } },
  description:
    'A list of expense reports of the folder (if the folder is social the PersonId is also returned)',
}
export const FolderResponse = {
  content: { 'application/json': { schema: resolver(type(FolderSchema).array()) } },
  description: 'A list of folders',
}
export const FollowUpResponse = {
  content: { 'application/json': { schema: resolver(FollowUpSchema) } },
  description: 'the folder of a person',
}
export const GroupResponse = {
  content: { 'application/json': { schema: resolver(type(GroupSchema).array()) } },
  description: 'A list of groups',
}
export const InsuranceResponse = {
  content: { 'application/json': { schema: resolver(type(InsuranceSchema).array()) } },
  description: 'A list of insurance folders',
}
export const InvoiceResponse = {
  content: { 'application/json': { schema: resolver(type(InvoiceSchema).array()) } },
  description:
    'A list of invoices of the folder  (if the folder is the root folder (Customers of Providers) the FolderId, the Designation and the Contracting  of the contract are also returned)',
}
export const LegalEntityFollowResponse = {
  content: {
    'application/json': {
      schema: resolver(type({ 'Class?': "'CompanyEntity' | 'Person'", 'Id?': 'string' })),
    },
  },
  description: 'legal entity of the folder',
}
export const LoanResponse = {
  content: { 'application/json': { schema: resolver(type(LoanSchema).array()) } },
  description: 'A list of loan folders',
}
export const LogsResponse = {
  content: { 'application/json': { schema: resolver(type({ 'Enabled?': 'boolean' })) } },
  description: 'State of activation of the logs',
}
export const MailingResponse = {
  content: {
    'application/json': { schema: resolver(type({ 'PageNb?': 'number', 'Price?': 'string' })) },
  },
  description: 'A list of documents of the folder',
}
export const MenusResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'Folders?': type(type({ 'Id?': 'string', 'Name?': 'string' })).array(),
          'Workbooks?': 'string[]',
        }),
      ),
    },
  },
  description: 'menus of the hub',
}
export const MessageResponse = {
  content: { 'application/json': { schema: resolver(type(MessageSchema).array()) } },
  description: 'A list of messages',
}
export const NSDResponse = {
  content: {
    'application/json': {
      schema: resolver(type(type(PayrollSchema).and(type({ 'PayrollId?': 'string' }))).array()),
    },
  },
  description: 'A list of nominative social declarations of the folder social',
}
export const OneAccessResponse = {
  content: { 'application/json': { schema: resolver(type(AccessSchema).and(FolderSchema)) } },
  description: 'An access to a folder',
}
export const OneAccessDocumentResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'Access?': type(
            type({
              'DownloadedOn?': 'string',
              'FirstName?': 'string',
              'Name?': 'string',
              'SeenOn?': 'string',
            }),
          ).array(),
          'Author?': 'string',
          'Class?': 'string[]',
          'Code?': 'string',
          'Comment?': 'string',
          'Date?': 'string',
          'Extension?': 'string',
          'Id?': 'string',
          'Title?': 'string',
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
        type({
          'Accounting?': type({
            'AccountedOn?': 'string',
            'Workbook?':
              "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
            'YearMonth?': 'string',
          }),
          'Author?': 'string',
          'Class?': 'string[]',
          'Code?': 'string',
          'Comment?': 'string',
          'Date?': 'string',
          'Extension?': 'string',
          'Id?': 'string',
          'Title?': 'string',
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
        type(type(BusinessGroupSchema).and(type({ 'Id?': 'string' }))).and(
          type({ 'ModificationDate?': 'string' }),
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
        type(CustomerSchema).and(
          type({
            'Actors?': type(
              type({
                'Active?': 'string',
                'IsAdmin?': 'string',
                'MemberId?': 'string',
                'Name?': 'string',
                'Role?': 'string',
              }),
            ).array(),
            'ClientSpaceId?': 'string',
            'PortfolioId?': 'string',
            'SecondaryPortfolioIds?': 'string[]',
          }),
        ),
      ),
    },
  },
  description: 'A customer folder',
}
export const OneDocumentResponse = {
  content: {
    '*/*': { schema: resolver(type({ 'File?': 'File' })) },
    'application/json': {
      schema: resolver(
        type({
          'Author?': 'string',
          'Class?': 'string[]',
          'Code?': 'string',
          'Comment?': 'string',
          'Date?': 'string',
          'Extension?': 'string',
          'File?': type({ 'Content64Encoded?': 'string' }),
          'Id?': 'string',
          'Title?': 'string',
        }),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        type({
          'DTO?': type({
            'Author?': 'string',
            'Class?': 'string[]',
            'Code?': 'string',
            'Comment?': 'string',
            'Date?': 'string',
            'Extension?': 'string',
            'Id?': 'string',
            'Title?': 'string',
          }),
          'File?': 'File',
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
        type({
          'Author?': 'string',
          'Class?': 'string[]',
          'Code?': 'string',
          'Comment?': 'string',
          'Date?': 'string',
          'Extension?': 'string',
          'FolderDate?': 'string',
          'Folders?': type(type({ 'Id?': 'string', 'Name?': 'string' })).array(),
          'Id?': 'string',
          'Title?': 'string',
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
        type(type(FolderSchema).and(type({ 'Id?': 'string' }))).and(
          type({ 'ModificationDate?': 'string' }),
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
        type(GroupSchema).and(
          type({
            'Accesses?': type({ 'Id?': 'string', 'Name?': 'string', 'Right?': "'read' | 'write'" }),
            'Persons?': type({ 'MemberId?': 'string' }),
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
        type(type(MessageSchema).and(type({ 'Id?': 'string' }))).and(
          type({ 'ModificationDate?': 'string' }),
        ),
      ),
    },
  },
  description: 'A message',
}
export const OneNSDResponse = {
  content: {
    'application/json': {
      schema: resolver(type(PayrollSchema).and(type({ 'PayrollId?': 'string' }))),
    },
  },
  description: 'A nominative social declaration of the folder social',
}
export const OnePasswordResponse = {
  content: {
    'application/json': { schema: resolver(type(PasswordSchema).and(type({ 'Id?': 'string' }))) },
  },
  description: 'A password',
}
export const OnePersonResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type(
          type(type(PersonSchema).and(type({ 'Id?': 'string' }))).and(
            type({ 'ModificationDate?': 'string' }),
          ),
        ).and(type({ 'MemberId?': 'string' })),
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
        type({
          'Id?': 'string',
          'ModificationDate?': 'string',
          'Name?': 'string',
          'Type?': "'private' | 'enterprise' | 'company' | 'association'",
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
        type({
          'Extend?': type({}),
          'Id?': 'string',
          'ModificationDate?': 'string',
          'Name?': 'string',
          'Type?': "'private' | 'enterprise' | 'company' | 'association'",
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
  content: { 'application/json': { schema: resolver(type(OtherTaxSchema).array()) } },
  description: 'A list of other taxes declarations',
}
export const PartialProfileResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'Birth?': type({
            'City?': 'string',
            'Country?': 'string',
            'Date?': 'string',
            'ZipCode?': 'string',
          }),
          'BirthName?': 'string',
          'FirstName?': 'string',
          'Name?': 'string',
          'PrivateSpaceId?': 'string',
          'Sex?': "'male' | 'female'",
          'Status?': "'validated' | 'not validated'",
        }),
      ),
    },
  },
  description: 'the status of the member',
}
export const PasswordResponse = {
  content: {
    'application/json': {
      schema: resolver(type(type(PasswordSchema).and(type({ 'Id?': 'string' }))).array()),
    },
  },
  description: 'A list of passwords',
}
export const PaySlipResponse = {
  content: { 'application/json': { schema: resolver(type(PaySlipSchema).array()) } },
  description: 'A list of payslips of the folder employee',
}
export const PayrollResponse = {
  content: { 'application/json': { schema: resolver(type(PayrollSchema).array()) } },
  description: 'A list of payrolls of the folder social',
}
export const PersonResponse = {
  content: { 'application/json': { schema: resolver(type(PersonSchema).array()) } },
  description: 'A list of persons',
}
export const PersonAccessResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type(
          type({
            'Active?': 'string',
            'IsAdmin?': 'string',
            'MemberId?': 'string',
            'Name?': 'string',
            'Role?': 'string',
          }),
        ).array(),
      ),
    },
  },
  description: 'the access of a person to a customer contract folder',
}
export const PortfoliosResponse = {
  content: {
    'application/json': {
      schema: resolver(type(type(PortfolioSchema).and(type({ 'Id?': 'string' }))).array()),
    },
  },
  description: 'A list of portfolios',
}
export const ProfessionalVehicleResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type(type(ProfessionalVehicleSchema).and(type({ 'Id?': 'string' }))).array(),
      ),
    },
  },
  description: 'A list of professional Vehicles',
}
export const ProfileResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'Birth?': type({
            'City?': 'string',
            'Country?': 'string',
            'Date?': 'string',
            'ZipCode?': 'string',
          }),
          'BirthName?': 'string',
          'FirstName?': 'string',
          'IDFile?': type({ 'Content64Encoded?': 'string' }),
          'Name?': 'string',
          'PrivateSpaceId?': 'string',
          'Sex?': "'male' | 'female'",
          'Status?': "'validated' | 'not validated'",
        }),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        type({
          'Birth?': type({
            'City?': 'string',
            'Country?': 'string',
            'Date?': 'string',
            'ZipCode?': 'string',
          }),
          'BirthName?': 'string',
          'FirstName?': 'string',
          'IDFile?': 'File',
          'Name?': 'string',
          'PrivateSpaceId?': 'string',
          'Sex?': "'male' | 'female'",
          'Status?': "'validated' | 'not validated'",
        }),
      ),
    },
  },
  description: 'the status of the member',
}
export const ProviderResponse = {
  content: { 'application/json': { schema: resolver(type(ProviderSchema).array()) } },
  description: 'A list of provider folders',
}
export const RegistrationResponse = {
  content: {
    'application/json': {
      schema: resolver(type(type({ 'Message?': 'string' })).or(type({ 'url?': 'string' }))),
    },
  },
  description: 'the method to get the validation code or the registration link',
}
export const RequiredDocumentResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type(
          type({
            'Comment?': 'string',
            'Date?': 'string',
            'DocIds?': 'string[]',
            'Id?': 'string',
            'Name?': 'string',
            'Status?': "'waiting' | 'validated' | 'ended'",
          }),
        ).array(),
      ),
    },
  },
  description: 'A list of required documents',
}
export const SearchResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'Count?': type(
            type({ 'Class?': "'Document' | 'Message' | 'Folder'", 'Count?': 'number.integer' }),
          ).array(),
          'Results?': type(
            type({
              'Class?': "'Document' | 'Message' | 'Folder'",
              'Extract?': type({ 'Text?': 'string', 'Where?': 'string' }),
              'Id?': 'string',
              'Label?': 'string',
              'Location?': 'string[]',
              'Score?': 'number',
              'Specific?': type({ 'Extension?': 'string' }),
            }),
          ).array(),
          'TotalCount?': 'number.integer',
        }),
      ),
    },
  },
  description: 'result object of search',
}
export const SectionResponse = {
  content: {
    'application/json': {
      schema: resolver(type(type(SectionSchema).and(type({ 'Type?': 'string' }))).array()),
    },
  },
  description: 'A list of sections of the folder',
}
export const SessionResponse = {
  content: { 'application/json': { schema: resolver(SessionSchema) } },
  description: 'A session',
}
export const SocialContractResponse = {
  content: { 'application/json': { schema: resolver(type(SocialContractSchema).array()) } },
  description: 'A list of social contracts of the folder employee',
}
export const SocialDeclarationResponse = {
  content: { 'application/json': { schema: resolver(type(SocialDeclarationSchema).array()) } },
  description: 'A list of social declarations',
}
export const SocialRegimeResponse = {
  content: { 'application/json': { schema: resolver(type(SocialRegimeSchema).array()) } },
  description: 'A list of social regime folders',
}
export const SpaceResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type(
          type({
            'Id?': 'string',
            'ModificationDate?': 'string',
            'Name?': 'string',
            'RegistrationNumber?': 'string',
            'Type?': "'private' | 'enterprise' | 'company' | 'association'",
          }),
        ).array(),
      ),
    },
  },
  description: 'A list of Spaces',
}
export const SpaceMenusResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'Menus?': type(type({ 'Class?': 'string', 'Id?': 'string', 'Name?': 'string' })).array(),
          'SpaceId?': 'string',
          'SpaceName?': 'string',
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
        type({
          'BusinessGroup?': type({ 'Id?': 'string', 'Name?': 'string' }),
          'Menus?': type(type({ 'Class?': 'string', 'Id?': 'string', 'Name?': 'string' })).array(),
          'SpaceId?': 'string',
          'SpaceName?': 'string',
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
        type({
          'Label?': 'string',
          'MenuId?': 'string',
          'Pictogram?': 'string',
          'SubMenus?': type(
            type({ 'Label?': 'string', 'MenuId?': 'string', 'Pictogram?': 'string' }),
          ).array(),
        }),
      ),
    },
  },
  description: 'menu tree of the hub/box',
}
export const SpacesInvoicingResponse = {
  content: { 'application/json': { schema: resolver(type(SpacesInvoicingSchema).array()) } },
  description: 'A list of csv invoicings',
}
export const StatusResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type(type({ 'Code?': 'string', 'Comment?': 'string', 'Label?': 'string' })).array(),
      ),
    },
  },
  description: 'A list of status of',
}
export const SumInvoiceResponse = {
  content: {
    'application/json': {
      schema: resolver(type({ 'BeforeVAT?': 'number', 'InclVAT?': 'number', 'VAT?': 'number' })),
    },
  },
  description: 'Sum of the invoices of the folder',
}
export const TaxContractResponse = {
  content: {
    'application/json': {
      schema: resolver(type(type(TaxContractSchema).and(type({ 'Id?': 'string' }))).array()),
    },
  },
  description: 'A list of tax contracts',
}
export const TriggersResponse = {
  content: { 'application/json': { schema: resolver(type(TriggerSchema).array()) } },
  description: 'A list of triggers',
}
export const VATDeclarationResponse = {
  content: { 'application/json': { schema: resolver(type(VATDeclarationSchema).array()) } },
  description: 'A list of VAT declarations',
}
