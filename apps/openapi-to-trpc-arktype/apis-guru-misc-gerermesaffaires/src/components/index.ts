import { type } from 'arktype'

export const AccessSchema = type({ 'Id?': 'string', 'Right?': "'write' | 'read' | 'none'" })

export type AccessSchema = typeof AccessSchema.infer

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
})

export type DocumentSchema = typeof DocumentSchema.infer

export const AccountingSchema = type(DocumentSchema).and(
  type({
    'Accounting?': type({
      'AccountedOn?': 'string',
      'Workbook?':
        "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
      'YearMonth?': 'string',
    }),
  }),
)

export type AccountingSchema = typeof AccountingSchema.infer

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
})

export type FolderSchema = typeof FolderSchema.infer

export const AccountingYearSchema = type(FolderSchema).and(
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

export type AccountingYearSchema = typeof AccountingYearSchema.infer

export const ContractSchema = type(FolderSchema).and(
  type({ 'Comment?': 'string', 'End?': 'string', 'Start?': 'string' }),
)

export type ContractSchema = typeof ContractSchema.infer

export const BankSchema = type(ContractSchema).and(
  type({ 'ContractReference?': 'string', 'Designation?': 'string' }),
)

export type BankSchema = typeof BankSchema.infer

export const BankStatementSchema = type(DocumentSchema).and(
  type({
    'AccountedOn?': 'string',
    'Balance?': 'number',
    'Number?': 'number',
    'StatementDate?': 'string',
  }),
)

export type BankStatementSchema = typeof BankStatementSchema.infer

export const BusinessGroupSchema = type({
  'Id?': 'string',
  'ModificationDate?': 'string',
  'Name?': 'string',
})

export type BusinessGroupSchema = typeof BusinessGroupSchema.infer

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
})

export type CallForDocumentSchema = typeof CallForDocumentSchema.infer

export const CollectiveDecisionSchema = type(FolderSchema).and(
  type({
    'Comment?': 'string',
    'Date?': 'string',
    'DividendDistributions?': 'number',
    'DividendDistributionsDate?': 'string',
    'Event?':
      "'EGM' | 'CGM' | 'OGM' | 'ConstituentAssembly' | 'SolePartner' | 'OtherEvent' | 'Other' | 'Office' | 'ExecutiveCommittee' | 'Consulting' | 'Board' | 'PartnersMeeting'",
  }),
)

export type CollectiveDecisionSchema = typeof CollectiveDecisionSchema.infer

export const LegalEntitySchema = type({
  'ArchivalDate?': 'string',
  'Comment?': 'string',
  'Id?': 'string',
  'ModificationDate?': 'string',
  'Name?': 'string',
})

export type LegalEntitySchema = typeof LegalEntitySchema.infer

export const CompanyEntitySchema = type(LegalEntitySchema).and(
  type({
    'ApeCode?': 'string',
    'LegalName?': 'string',
    'LegalStatut?': 'string',
    'RegistrationNumber?': 'string',
    'Type?': 'string',
    'VatNumber?': 'string',
  }),
)

export type CompanyEntitySchema = typeof CompanyEntitySchema.infer

export const ContractualRelationshipSchema = type(ContractSchema).and(
  type({ 'ContractReference?': 'string', 'Designation?': 'string' }),
)

export type ContractualRelationshipSchema = typeof ContractualRelationshipSchema.infer

export const ContractualDocumentSchema = type(DocumentSchema).and(
  type({
    'Amount?': 'string',
    'Designation?': 'string',
    'Reference?': 'string',
    'StartDate?': 'string',
    'Type?':
      "'contract' | 'engagement-letter' | 'amendment' | 'purchase-order' | 'delivery-order' | 'quotation' | 'other'",
  }),
)

export type ContractualDocumentSchema = typeof ContractualDocumentSchema.infer

export const CorporateTaxDeclarationSchema = type(DocumentSchema).and(
  type({
    'Amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
    'DeclarationDate?': 'string',
    'Order?': "'1st advance' | '2nd advance' | '3rd advance' | '4th advance' | 'regularization'",
    'Rate?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
    'TaxBase?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  }),
)

export type CorporateTaxDeclarationSchema = typeof CorporateTaxDeclarationSchema.infer

export const CustomerSchema = type(ContractSchema).and(
  type({ 'CustomerNumber?': 'string', 'Designation?': 'string' }),
)

export type CustomerSchema = typeof CustomerSchema.infer

export const EmployeeSchema = type(ContractSchema).and(
  type({
    'ContractType?': 'string',
    'EmployeeNumber?': 'string',
    'Function?': 'string',
    'PostalMail?': 'boolean',
    'SSNumber?': 'string',
  }),
)

export type EmployeeSchema = typeof EmployeeSchema.infer

export const EmployerSchema = type(ContractSchema).and(
  type({ 'EmployeeNumber?': 'string', 'Function?': 'string', 'SSNumber?': 'string' }),
)

export type EmployerSchema = typeof EmployerSchema.infer

export const ExchangeSchema = FolderSchema

export type ExchangeSchema = typeof ExchangeSchema.infer

export const ExpenseProofSchema = type(DocumentSchema).and(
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

export type ExpenseProofSchema = typeof ExpenseProofSchema.infer

export const ExpenseReportSchema = type(DocumentSchema).and(
  type({
    'BeforeVAT?': 'number',
    'ExpenseDate?': 'string',
    'InclVAT?': 'number',
    'ProcessingDate?': 'string',
    'VAT?': 'number',
  }),
)

export type ExpenseReportSchema = typeof ExpenseReportSchema.infer

export const FollowUpSchema = type(FolderSchema).and(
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

export type FollowUpSchema = typeof FollowUpSchema.infer

export const GroupSchema = type({ 'EndDate?': 'string', 'Id?': 'string', 'Name?': 'string' })

export type GroupSchema = typeof GroupSchema.infer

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
})

export type GuestInSpaceSchema = typeof GuestInSpaceSchema.infer

export const InsuranceSchema = type(ContractSchema).and(
  type({ 'CustomerNumber?': 'string', 'Designation?': 'string', 'PolicyNumber?': 'string' }),
)

export type InsuranceSchema = typeof InsuranceSchema.infer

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
})

export type InvitationSchema = typeof InvitationSchema.infer

export const InvitationPersonSchema = type({ 'PersonId?': 'string' })

export type InvitationPersonSchema = typeof InvitationPersonSchema.infer

export const InvoiceSchema = type(DocumentSchema).and(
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

export type InvoiceSchema = typeof InvoiceSchema.infer

export const LegalSchema = type({
  'IdentificationNumber?': 'string',
  'RegistrationDate?': 'string',
  'RegistrationNumber?': 'string',
  'VATNumber?': 'string',
})

export type LegalSchema = typeof LegalSchema.infer

export const LoanSchema = type(ContractSchema).and(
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

export type LoanSchema = typeof LoanSchema.infer

export const MessageSchema = type({
  'Author?': 'string',
  'Id?': 'string',
  'Level?': "'confidential' | 'regular'",
  'MessageDate?': 'string',
  'ModificationAuthor?': 'string',
  'ModificationDate?': 'string',
  'Text?': 'string',
})

export type MessageSchema = typeof MessageSchema.infer

export const ModifyCollectSchema = type({
  'Categories?': 'string[]',
  'ClientManagement?': "'no' | 'manager' | 'adn'",
  'IsAdmin?': 'boolean',
  'Player?': "'guest' | 'owner' | 'manager' | 'assistant' | 'collaborator'",
  'PlayerEnd?': 'string',
})

export type ModifyCollectSchema = typeof ModifyCollectSchema.infer

export const ModifyInvitationSchema = type({
  'ClientManagement?': "'no' | 'manager' | 'adn'",
  'Folders?': type(type({ 'Id?': 'string', 'Right?': "'read' | 'write'" })).array(),
  'GroupIds?': 'string[]',
  'IsAdmin?': 'boolean',
  'Player?': "'guest' | 'owner' | 'manager' | 'assistant' | 'collaborator'",
  'PlayerEnd?': 'string',
})

export type ModifyInvitationSchema = typeof ModifyInvitationSchema.infer

export const OtherTaxSchema = type(DocumentSchema).and(
  type({
    'Amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
    'DeclarationDate?': 'string',
    'Reference?': 'string',
  }),
)

export type OtherTaxSchema = typeof OtherTaxSchema.infer

export const PasswordSchema = type({
  'Comment?': 'string',
  'Designation?': 'string',
  'Ident?': 'string',
  'Link?': 'string',
  'Password?': 'string',
})

export type PasswordSchema = typeof PasswordSchema.infer

export const PaySlipSchema = type(DocumentSchema).and(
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

export type PaySlipSchema = typeof PaySlipSchema.infer

export const PayrollSchema = type(DocumentSchema).and(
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

export type PayrollSchema = typeof PayrollSchema.infer

export const PersonSchema = type(LegalEntitySchema).and(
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

export type PersonSchema = typeof PersonSchema.infer

export const PortfolioSchema = type(FolderSchema).and(type({ 'Designation?': 'string' }))

export type PortfolioSchema = typeof PortfolioSchema.infer

export const ProfessionalPropertiesSchema = type(FolderSchema).and(
  type({
    'Comment?': 'string',
    'DateIn?': 'string',
    'DateOut?': 'string',
    'Designation?': 'string',
    'Value?': 'number',
  }),
)

export type ProfessionalPropertiesSchema = typeof ProfessionalPropertiesSchema.infer

export const ProfessionalVehicleSchema = type(ProfessionalPropertiesSchema).and(
  type({
    'Brand?': 'string',
    'CompanyTax?': 'boolean',
    'Model?': 'string',
    'RegistrationDate?': 'string',
    'RegistrationNumber?': 'string',
    'Type?': 'string',
  }),
)

export type ProfessionalVehicleSchema = typeof ProfessionalVehicleSchema.infer

export const ProviderSchema = type(ContractSchema).and(
  type({ 'About?': 'string', 'Designation?': 'string', 'ProviderNumber?': 'string' }),
)

export type ProviderSchema = typeof ProviderSchema.infer

export const SectionSchema = type({
  'Keywords?': 'string[]',
  'Name?': 'string',
  'State?': "'folded' | 'unfolded' | 'hidden'",
  'Type?':
    "'about' | 'notes' | 'documents' | 'tasks' | 'codes' | 'subfolders' | 'contacts' | 'any other specific type'",
})

export type SectionSchema = typeof SectionSchema.infer

export const SessionSchema = type({ 'MemberId?': 'string', 'Scope?': 'string' })

export type SessionSchema = typeof SessionSchema.infer

export const SocialContractSchema = type(DocumentSchema).and(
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

export type SocialContractSchema = typeof SocialContractSchema.infer

export const SocialDeclarationSchema = type(DocumentSchema).and(
  type({
    'Amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
    'DeclarationDate?': 'string',
  }),
)

export type SocialDeclarationSchema = typeof SocialDeclarationSchema.infer

export const SocialRegimeSchema = type(ContractSchema).and(
  type({
    'About?': 'string',
    'Designation?': 'string',
    'Periodicity?': "'monthly' | 'quarterly' | 'half-yearly' | 'annual' | 'null'",
    'Type?': "'mandatory' | 'optional' | 'null'",
  }),
)

export type SocialRegimeSchema = typeof SocialRegimeSchema.infer

export const SpaceSchema = type({
  'Id?': 'string',
  'Logo?': type({ 'Content64Encoded?': 'string', 'Extension?': 'string' }),
  'ModificationDate?': 'string',
  'Name?': 'string',
  'Type?': "'private' | 'enterprise' | 'company' | 'association'",
})

export type SpaceSchema = typeof SpaceSchema.infer

export const SpacesInvoicingSchema = type(DocumentSchema).and(type({ 'InvoiceNumber?': 'string' }))

export type SpacesInvoicingSchema = typeof SpacesInvoicingSchema.infer

export const TaxContractSchema = type(FolderSchema).and(
  type({ 'Comment?': 'string', 'Designation?': 'string', 'End?': 'string', 'Start?': 'string' }),
)

export type TaxContractSchema = typeof TaxContractSchema.infer

export const TriggerSchema = type({
  'Date?': 'string',
  'Event?': "'person' | 'collect' | 'document'",
})

export type TriggerSchema = typeof TriggerSchema.infer

export const VATDeclarationSchema = type(DocumentSchema).and(
  type({
    'Begin?': 'string',
    'CollectedVAT?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
    'CreditVAT?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
    'DeductibleVAT?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
    'End?': 'string',
    'ExemptTurnover?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
    'Number?': 'string',
    'PayableVAT?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
    'TaxableTurnover?': type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38),
  }),
)

export type VATDeclarationSchema = typeof VATDeclarationSchema.infer
