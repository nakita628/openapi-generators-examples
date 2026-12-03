import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AccessSchema = type({ 'Id?': 'string', 'Right?': "'write' | 'read' | 'none'" })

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
})

export type Document = typeof DocumentSchema.infer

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
})

export type Folder = typeof FolderSchema.infer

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

export type AccountingYear = typeof AccountingYearSchema.infer

export const ContractSchema = type(FolderSchema).and(
  type({ 'Comment?': 'string', 'End?': 'string', 'Start?': 'string' }),
)

export type Contract = typeof ContractSchema.infer

export const BankSchema = type(ContractSchema).and(
  type({ 'ContractReference?': 'string', 'Designation?': 'string' }),
)

export type Bank = typeof BankSchema.infer

export const BankStatementSchema = type(DocumentSchema).and(
  type({
    'AccountedOn?': 'string',
    'Balance?': 'number',
    'Number?': 'number',
    'StatementDate?': 'string',
  }),
)

export type BankStatement = typeof BankStatementSchema.infer

export const BusinessGroupSchema = type({
  'Id?': 'string',
  'ModificationDate?': 'string',
  'Name?': 'string',
})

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
})

export type CallForDocument = typeof CallForDocumentSchema.infer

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

export type CollectiveDecision = typeof CollectiveDecisionSchema.infer

export const LegalEntitySchema = type({
  'ArchivalDate?': 'string',
  'Comment?': 'string',
  'Id?': 'string',
  'ModificationDate?': 'string',
  'Name?': 'string',
})

export type LegalEntity = typeof LegalEntitySchema.infer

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

export type CompanyEntity = typeof CompanyEntitySchema.infer

export const ContractualRelationshipSchema = type(ContractSchema).and(
  type({ 'ContractReference?': 'string', 'Designation?': 'string' }),
)

export type ContractualRelationship = typeof ContractualRelationshipSchema.infer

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

export type ContractualDocument = typeof ContractualDocumentSchema.infer

export const CorporateTaxDeclarationSchema = type(DocumentSchema).and(
  type({
    'Amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
    'DeclarationDate?': 'string',
    'Order?': "'1st advance' | '2nd advance' | '3rd advance' | '4th advance' | 'regularization'",
    'Rate?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
    'TaxBase?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  }),
)

export type CorporateTaxDeclaration = typeof CorporateTaxDeclarationSchema.infer

export const CustomerSchema = type(ContractSchema).and(
  type({ 'CustomerNumber?': 'string', 'Designation?': 'string' }),
)

export type Customer = typeof CustomerSchema.infer

export const EmployeeSchema = type(ContractSchema).and(
  type({
    'ContractType?': 'string',
    'EmployeeNumber?': 'string',
    'Function?': 'string',
    'PostalMail?': 'boolean',
    'SSNumber?': 'string',
  }),
)

export type Employee = typeof EmployeeSchema.infer

export const EmployerSchema = type(ContractSchema).and(
  type({ 'EmployeeNumber?': 'string', 'Function?': 'string', 'SSNumber?': 'string' }),
)

export type Employer = typeof EmployerSchema.infer

export const ExchangeSchema = FolderSchema

export type Exchange = typeof ExchangeSchema.infer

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

export type ExpenseProof = typeof ExpenseProofSchema.infer

export const ExpenseReportSchema = type(DocumentSchema).and(
  type({
    'BeforeVAT?': 'number',
    'ExpenseDate?': 'string',
    'InclVAT?': 'number',
    'ProcessingDate?': 'string',
    'VAT?': 'number',
  }),
)

export type ExpenseReport = typeof ExpenseReportSchema.infer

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

export type FollowUp = typeof FollowUpSchema.infer

export const GroupSchema = type({ 'EndDate?': 'string', 'Id?': 'string', 'Name?': 'string' })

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
})

export type GuestInSpace = typeof GuestInSpaceSchema.infer

export const InsuranceSchema = type(ContractSchema).and(
  type({ 'CustomerNumber?': 'string', 'Designation?': 'string', 'PolicyNumber?': 'string' }),
)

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
})

export type Invitation = typeof InvitationSchema.infer

export const InvitationPersonSchema = type({ 'PersonId?': 'string' })

export type InvitationPerson = typeof InvitationPersonSchema.infer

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

export type Invoice = typeof InvoiceSchema.infer

export const LegalSchema = type({
  'IdentificationNumber?': 'string',
  'RegistrationDate?': 'string',
  'RegistrationNumber?': 'string',
  'VATNumber?': 'string',
})

export type Legal = typeof LegalSchema.infer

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

export type Loan = typeof LoanSchema.infer

export const MessageSchema = type({
  'Author?': 'string',
  'Id?': 'string',
  'Level?': "'confidential' | 'regular'",
  'MessageDate?': 'string',
  'ModificationAuthor?': 'string',
  'ModificationDate?': 'string',
  'Text?': 'string',
})

export type Message = typeof MessageSchema.infer

export const ModifyCollectSchema = type({
  'Categories?': 'string[]',
  'ClientManagement?': "'no' | 'manager' | 'adn'",
  'IsAdmin?': 'boolean',
  'Player?': "'guest' | 'owner' | 'manager' | 'assistant' | 'collaborator'",
  'PlayerEnd?': 'string',
})

export type ModifyCollect = typeof ModifyCollectSchema.infer

export const ModifyInvitationSchema = type({
  'ClientManagement?': "'no' | 'manager' | 'adn'",
  'Folders?': type(type({ 'Id?': 'string', 'Right?': "'read' | 'write'" })).array(),
  'GroupIds?': 'string[]',
  'IsAdmin?': 'boolean',
  'Player?': "'guest' | 'owner' | 'manager' | 'assistant' | 'collaborator'",
  'PlayerEnd?': 'string',
})

export type ModifyInvitation = typeof ModifyInvitationSchema.infer

export const OtherTaxSchema = type(DocumentSchema).and(
  type({
    'Amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
    'DeclarationDate?': 'string',
    'Reference?': 'string',
  }),
)

export type OtherTax = typeof OtherTaxSchema.infer

export const PasswordSchema = type({
  'Comment?': 'string',
  'Designation?': 'string',
  'Ident?': 'string',
  'Link?': 'string',
  'Password?': 'string',
})

export type Password = typeof PasswordSchema.infer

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

export type PaySlip = typeof PaySlipSchema.infer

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

export type Payroll = typeof PayrollSchema.infer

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

export type Person = typeof PersonSchema.infer

export const PortfolioSchema = type(FolderSchema).and(type({ 'Designation?': 'string' }))

export type Portfolio = typeof PortfolioSchema.infer

export const ProfessionalPropertiesSchema = type(FolderSchema).and(
  type({
    'Comment?': 'string',
    'DateIn?': 'string',
    'DateOut?': 'string',
    'Designation?': 'string',
    'Value?': 'number',
  }),
)

export type ProfessionalProperties = typeof ProfessionalPropertiesSchema.infer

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

export type ProfessionalVehicle = typeof ProfessionalVehicleSchema.infer

export const ProviderSchema = type(ContractSchema).and(
  type({ 'About?': 'string', 'Designation?': 'string', 'ProviderNumber?': 'string' }),
)

export type Provider = typeof ProviderSchema.infer

export const SectionSchema = type({
  'Keywords?': 'string[]',
  'Name?': 'string',
  'State?': "'folded' | 'unfolded' | 'hidden'",
  'Type?':
    "'about' | 'notes' | 'documents' | 'tasks' | 'codes' | 'subfolders' | 'contacts' | 'any other specific type'",
})

export type Section = typeof SectionSchema.infer

export const SessionSchema = type({ 'MemberId?': 'string', 'Scope?': 'string' })

export type Session = typeof SessionSchema.infer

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

export type SocialContract = typeof SocialContractSchema.infer

export const SocialDeclarationSchema = type(DocumentSchema).and(
  type({
    'Amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
    'DeclarationDate?': 'string',
  }),
)

export type SocialDeclaration = typeof SocialDeclarationSchema.infer

export const SocialRegimeSchema = type(ContractSchema).and(
  type({
    'About?': 'string',
    'Designation?': 'string',
    'Periodicity?': "'monthly' | 'quarterly' | 'half-yearly' | 'annual' | 'null'",
    'Type?': "'mandatory' | 'optional' | 'null'",
  }),
)

export type SocialRegime = typeof SocialRegimeSchema.infer

export const SpaceSchema = type({
  'Id?': 'string',
  'Logo?': type({ 'Content64Encoded?': 'string', 'Extension?': 'string' }),
  'ModificationDate?': 'string',
  'Name?': 'string',
  'Type?': "'private' | 'enterprise' | 'company' | 'association'",
})

export type Space = typeof SpaceSchema.infer

export const SpacesInvoicingSchema = type(DocumentSchema).and(type({ 'InvoiceNumber?': 'string' }))

export type SpacesInvoicing = typeof SpacesInvoicingSchema.infer

export const TaxContractSchema = type(FolderSchema).and(
  type({ 'Comment?': 'string', 'Designation?': 'string', 'End?': 'string', 'Start?': 'string' }),
)

export type TaxContract = typeof TaxContractSchema.infer

export const TriggerSchema = type({
  'Date?': 'string',
  'Event?': "'person' | 'collect' | 'document'",
})

export type Trigger = typeof TriggerSchema.infer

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
      schema: type({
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
    },
  },
  description: 'AccountingYear to add',
  required: true,
}
export const BSpaceRequestBody = {
  content: {
    'application/json': {
      schema: type({
        'Logo?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
        'Name?': 'string',
        'TemplateSpaceId?': 'string',
        'Type?': "'enterprise' | 'company' | 'association'",
      }),
    },
  },
  description: 'Space to add (except private)',
  required: true,
}
export const BankRequestBody = {
  content: {
    'application/json': {
      schema: type({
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
    },
  },
  description: 'Bank to add (except name, class and archivaldate)',
  required: true,
}
export const BankStatementRequestBody = {
  content: {
    'application/json': {
      schema: type(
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
    },
    'multipart/form-data': {
      schema: type({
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
    },
  },
  description:
    'Bank statement to add (either DocumentId,StatementDate either (File,Name,Content64Encoded,Title,StatementDate) is mandatory)',
  required: true,
}
export const BusinessGroupRequestBody = {
  content: { 'application/json': { schema: type({ 'Name?': 'string' }) } },
  description: 'BusinessGroup to add',
  required: true,
}
export const CollectiveDecisionRequestBody = {
  content: {
    'application/json': {
      schema: type({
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
    },
  },
  description: 'CollectiveDecision to add',
  required: true,
}
export const CommonFolderRequestBody = {
  content: {
    'application/json': {
      schema: type({
        'About?': 'string',
        'ArchivalDate?': 'string',
        'Home?': 'boolean',
        'Keywords?': 'string[]',
        'Level?': "'confidential' | 'regular' | 'public'",
        'Name?': 'string',
        'Rights?': 'boolean',
      }),
    },
  },
  description: 'Common Folder to add',
  required: true,
}
export const CompanyEntityRequestBody = {
  content: {
    'application/json': {
      schema: type({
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
    },
  },
  description: 'Company to add Name or LegalName are mandatory',
  required: true,
}
export const ContractualDocumentRequestBody = {
  content: {
    'application/json': {
      schema: type(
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
    },
    'multipart/form-data': {
      schema: type({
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
    },
  },
  description:
    'Document to add (either DocumentId either (File,Name,Content64Encoded,Title) is mandatory)',
  required: true,
}
export const CorporateTaxDeclarationRequestBody = {
  content: {
    'application/json': {
      schema: type(
        type({
          'Amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
          'DeclarationDate?': 'string',
          'DocumentId?': 'string',
          'Order?':
            "'1st advance' | '2nd advance' | '3rd advance' | '4th advance' | 'regularization'",
          'Rate?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
          'TaxBase?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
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
          'TaxBase?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
          'Title?': 'string',
        }),
      ),
    },
    'multipart/form-data': {
      schema: type({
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
    },
  },
  description:
    'Corporate tax declaration to add (either (DeclarationDate,DocumentId) either (File,Name,Content64Encoded,Title,DeclarationDate) is mandatory)',
  required: true,
}
export const CreateInvitationRequestBody = {
  content: {
    'application/json': {
      schema: type({
        'ClientManagement?': "'no' | 'manager' | 'adn'",
        'EmployeeAccess?': 'boolean',
        'Folders?': type(type({ 'Id?': 'string', 'Right?': "'read' | 'write'" })).array(),
        'GroupIds?': 'string[]',
        'IsAdmin?': 'boolean',
        'Player?': "'guest' | 'owner' | 'manager' | 'assistant' | 'collaborator'",
        'PlayerEnd?': 'string',
      }),
    },
  },
  description: 'Invitation to create',
  required: true,
}
export const CustomerRequestBody = {
  content: {
    'application/json': {
      schema: type({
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
    },
  },
  description: 'Customer to add (except name, class and archivaldate)',
  required: true,
}
export const DetailsRequestBody = {
  content: {
    'application/json': {
      schema: type({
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
    },
  },
  description: 'Contact details to add or replace (Designation and Phone or Mail are mandatory)',
  required: true,
}
export const DocumentRequestBody = {
  content: {
    'application/json': {
      schema: type(type({ 'DocumentId?': 'string' })).or(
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
    },
    'multipart/form-data': {
      schema: type({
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
    },
  },
  description:
    'Document to add (either DocumentId either (File,Name,Content64Encoded,Title) is mandatory)',
  required: true,
}
export const DocumentsRequestBody = {
  content: {
    'application/json': {
      schema: type({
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
    },
    'multipart/form-data': {
      schema: type({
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
    },
  },
  description: 'Document to add',
  required: true,
}
export const EmployeeRequestBody = {
  content: {
    'application/json': {
      schema: type({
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
    },
  },
  description: 'Employee to add (except name, class and archivaldate)',
  required: true,
}
export const ExpenseProofRequestBody = {
  content: {
    'application/json': {
      schema: type(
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
    },
    'multipart/form-data': {
      schema: type({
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
    },
  },
  description:
    'Expense proof to add (either DocumentId, ExpenseDate either (File,Name,Content64Encoded,Title,ExpenseDate) is mandatory)',
  required: true,
}
export const ExpenseReportRequestBody = {
  content: {
    'application/json': {
      schema: type(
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
    },
    'multipart/form-data': {
      schema: type({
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
    },
  },
  description:
    'expense proof to add (either DocumentId, ExpenseDate either (File,Name,Content64Encoded,Title,ExpenseDate) is mandatory)',
  required: true,
}
export const FolderRequestBody = {
  content: {
    'application/json': {
      schema: type({
        'About?': 'string',
        'ArchivalDate?': 'string',
        'Home?': 'boolean',
        'Keywords?': 'string[]',
        'Level?': "'confidential' | 'regular' | 'public'",
        'Name?': 'string',
      }),
    },
  },
  description: 'Folder to add',
  required: true,
}
export const GroupRequestBody = {
  content: { 'application/json': { schema: type({ 'EndDate?': 'string', 'Name?': 'string' }) } },
  description: 'Group',
  required: true,
}
export const HubDocumentsRequestBody = {
  content: {
    'application/json': {
      schema: type({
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
    },
    'multipart/form-data': {
      schema: type({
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
    },
  },
  description: 'Document to add',
  required: true,
}
export const InsuranceRequestBody = {
  content: {
    'application/json': {
      schema: type({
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
    },
  },
  description: 'Insurance to add (except name, class and archivaldate)',
  required: true,
}
export const InvoiceRequestBody = {
  content: {
    'application/json': {
      schema: type(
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
    },
    'multipart/form-data': {
      schema: type({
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
    },
  },
  description:
    'Invoice to add (either DocumentId, InvoiceDate either (File,Name,Content64Encoded,Title,InvoiceDate) is mandatory)',
  required: true,
}
export const LoanRequestBody = {
  content: {
    'application/json': {
      schema: type({
        'About?': 'string',
        'Amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'Category?':
          "'debt spreading' | 'bank loan' | 'current account' | 'overdraft agreement' | 'leasing' | 'obligation'",
        'Comment?': 'string',
        'Designation?': 'string',
        'DueAmount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'End?': 'string',
        'Home?': 'boolean',
        'Keywords?': 'string[]',
        'Level?': "'confidential' | 'regular' | 'public'",
        'MonthsNumber?': 'number',
        'Rate?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'Start?': 'string',
        'TotalCost?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      }),
    },
  },
  description: 'Loan to add (except name, class and archivaldate)',
  required: true,
}
export const LogsRequestBody = {
  content: { 'application/json': { schema: type({ 'Enabled?': 'boolean' }) } },
  description: 'State of activation of the logs',
}
export const MailingDocumentRequestBody = {
  content: {
    'application/json': {
      schema: type({
        'Address?': type({
          'City?': 'string',
          'Complement?': 'string',
          'Country?': 'string',
          'Street?': 'string',
          'ZipCode?': 'string',
        }),
        'Name?': 'string',
      }),
    },
  },
  description: 'document to send by mail',
  required: true,
}
export const MenuDocumentsRequestBody = {
  content: {
    'application/json': {
      schema: type({
        'Author?': 'string',
        'Comment?': 'string',
        'Date?': 'string',
        File: type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
        Title: 'string',
      }),
    },
    'multipart/form-data': {
      schema: type({
        'Author?': 'string',
        'Comment?': 'string',
        'Date?': 'string',
        File: 'File',
        Title: 'string',
      }),
    },
  },
  description: 'Document to add',
  required: true,
}
export const MessageRequestBody = {
  content: {
    'application/json': {
      schema: type({
        'Level?': "'confidential' | 'regular'",
        'MessageDate?': 'string',
        'Notify?': type({ 'How?': "'std' | 'mail' | 'sms'", 'MemberIds?': 'string[]' }),
        'Text?': 'string',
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
      schema: type(type({ 'Right?': "'write' | 'read' | 'none'" })).and(
        type({
          'About?': 'string',
          'Home?': 'boolean',
          'Keywords?': 'string[]',
          'Level?': "'confidential' | 'regular' | 'public'",
        }),
      ),
    },
  },
  description: 'Access to modify',
  required: true,
}
export const ModifyAccountingYearRequestBody = {
  content: {
    'application/json': {
      schema: type({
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
    },
  },
  description: 'Accounting year to modify (except name, class and archivaldate)',
  required: true,
}
export const ModifyBankRequestBody = {
  content: {
    'application/json': {
      schema: type({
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
    },
  },
  description: 'Bank to modify (except name, class and archivaldate)',
  required: true,
}
export const ModifyBankStatementRequestBody = {
  content: {
    'application/json': {
      schema: type({ 'Balance?': 'number', 'Number?': 'number', 'StatementDate?': 'string' }),
    },
  },
  description: 'A bank statement to modify',
}
export const ModifyBusinessGroupRequestBody = {
  content: { 'application/json': { schema: type({ 'Name?': 'string' }) } },
  description: 'BusinessGroup to modify',
  required: true,
}
export const ModifyCFolderRequestBody = {
  content: {
    'application/json': {
      schema: type({
        'About?': 'string',
        'ArchivalDate?': 'string',
        'Home?': 'boolean',
        'Keywords?': 'string[]',
        'Level?': "'confidential' | 'regular' | 'public'",
        'Name?': 'string',
      }),
    },
  },
  description: 'Folder to modify',
  required: true,
}
export const ModifyCollectiveDecisionRequestBody = {
  content: {
    'application/json': {
      schema: type({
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
    },
  },
  description: 'Collective decision to modify (except name, class and archivaldate)',
  required: true,
}
export const ModifyCompanyEntityRequestBody = {
  content: {
    'application/json': {
      schema: type({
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
    },
  },
  description: 'Company entity to modify',
  required: true,
}
export const ModifyContractualDocumentRequestBody = {
  content: {
    'application/json': {
      schema: type({
        'Amount?': 'string',
        'Designation?': 'string',
        'Reference?': 'string',
        'StartDate?': 'string',
        'Type?':
          "'contract' | 'engagement-letter' | 'amendment' | 'purchase-order' | 'delivery-order' | 'quotation' | 'other'",
      }),
    },
  },
  description: 'A contractual document to modify',
}
export const ModifyCorporateTaxDeclarationRequestBody = {
  content: {
    'application/json': {
      schema: type({
        'Amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'DeclarationDate?': 'string',
        'Order?':
          "'1st advance' | '2nd advance' | '3rd advance' | '4th advance' | 'regularization'",
        'Rate?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'TaxBase?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      }),
    },
  },
  description: 'A Corporate Tax Declaration to modify',
}
export const ModifyCustomerRequestBody = {
  content: {
    'application/json': {
      schema: type({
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
    },
  },
  description: 'Customer to modify (except name, class and archivaldate)',
  required: true,
}
export const ModifyCustomerContRequestBody = {
  content: {
    'application/json': {
      schema: type({
        'Groups?':
          "'tax' | 'wealth management' | 'social' | 'social manager' | 'purchases' | 'sales' | 'legal' | 'accounting'",
        'IsAdmin?': 'boolean',
        'Role?': "'collaborator' | 'assistant' | 'empty'",
      }),
    },
  },
  description: 'Customer contract to modify',
  required: true,
}
export const ModifyDocumentRequestBody = {
  content: {
    'application/json': {
      schema: type({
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
    },
  },
  description: 'document to modify (except name, class and archivaldate)',
  required: true,
}
export const ModifyEmailProfileRequestBody = {
  content: {
    'application/json': {
      schema: type(type({ 'Email?': 'string' })).or(
        type({ 'Email?': 'string', 'EmailCode?': 'string', 'SMSCode?': 'string' }),
      ),
    },
  },
  description: 'Email to modify',
  required: true,
}
export const ModifyEmployeeRequestBody = {
  content: {
    'application/json': {
      schema: type({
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
    },
  },
  description: 'Employee to modify (except name, class and archivaldate)',
  required: true,
}
export const ModifyExpenseProofRequestBody = {
  content: {
    'application/json': {
      schema: type({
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
    },
  },
  description: 'An expense proof to modify',
}
export const ModifyExpenseReportRequestBody = {
  content: {
    'application/json': {
      schema: type({
        'BeforeVAT?': 'number',
        'ExpenseDate?': 'string',
        'InclVAT?': 'number',
        'ProcessingDate?': 'string',
        'VAT?': 'number',
      }),
    },
  },
  description: 'An expense report to modify',
}
export const ModifyFolderRequestBody = {
  content: {
    'application/json': {
      schema: type({
        'About?': 'string',
        'Home?': 'boolean',
        'Keywords?': 'string[]',
        'Level?': "'confidential' | 'regular' | 'public'",
      }),
    },
  },
  description: 'Folder to modify (except Name, Class,ModificationDate and ArchivalDate)',
  required: true,
}
export const ModifyFolderGroupRequestBody = {
  content: { 'application/json': { schema: type({ 'Right?': "'read' | 'write'" }) } },
  description: 'Group to modify to add folder access',
  required: true,
}
export const ModifyGroupRequestBody = {
  content: { 'application/json': { schema: type({ 'EndDate?': 'string', 'Name?': 'string' }) } },
  description: 'Group to modify',
  required: true,
}
export const ModifyInsuranceRequestBody = {
  content: {
    'application/json': {
      schema: type({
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
    },
  },
  description: 'Insurance to modify (except name, class and archivaldate)',
  required: true,
}
export const ModifyInvoiceRequestBody = {
  content: {
    'application/json': {
      schema: type({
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
      schema: type({
        'About?': 'string',
        'Amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'Category?':
          "'debt spreading' | 'bank loan' | 'current account' | 'overdraft agreement' | 'leasing' | 'obligation'",
        'Comment?': 'string',
        'Designation?': 'string',
        'DueAmount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'End?': 'string',
        'Home?': 'boolean',
        'Keywords?': 'string[]',
        'Level?': "'confidential' | 'regular' | 'public'",
        'MonthsNumber?': 'number',
        'Rate?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'Start?': 'string',
        'TotalCost?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      }),
    },
  },
  description: 'Loan to modify (except name, class and archivaldate)',
  required: true,
}
export const ModifyMessageRequestBody = {
  content: {
    'application/json': {
      schema: type({
        'Level?': "'confidential' | 'regular'",
        'MessageDate?': 'string',
        'Notify?': type({ 'How?': "'std' | 'mail' | 'sms'", 'MemberIds?': 'string[]' }),
        'Text?': 'string',
      }),
    },
  },
  description: 'Message to modify (except Author and ModificationAuthor)',
  required: true,
}
export const ModifyMobileProfileRequestBody = {
  content: {
    'application/json': {
      schema: type(type({ 'Mobile?': 'string' })).or(
        type({ 'Mobile?': 'string', 'Password?': 'string', 'SMSCode?': 'string' }),
      ),
    },
  },
  description: 'Mobile to modify',
  required: true,
}
export const ModifyOtherTaxRequestBody = {
  content: {
    'application/json': {
      schema: type({
        'Amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'DeclarationDate?': 'string',
        'Reference?': 'string',
      }),
    },
  },
  description: 'A  Tax Declaration to modify',
}
export const ModifyPasswordRequestBody = {
  content: {
    'application/json': {
      schema: type({
        'Comment?': 'string',
        'Designation?': 'string',
        'Ident?': 'string',
        'Link?': 'string',
        'Password?': 'string',
      }),
    },
  },
  description: 'Password to modify',
  required: true,
}
export const ModifyPayrollRequestBody = {
  content: {
    'application/json': {
      schema: type({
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
    },
  },
  description: 'A payroll to modify',
}
export const ModifyPayslipRequestBody = {
  content: {
    'application/json': {
      schema: type({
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
    },
  },
  description: 'A payslip to modify',
}
export const ModifyPersonRequestBody = {
  content: {
    'application/json': {
      schema: type({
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
    },
  },
  description: 'Person to modify',
  required: true,
}
export const ModifyPlayerRequestBody = {
  content: {
    'application/json': {
      schema: type({
        'ClientManagement?': "'no' | 'manager' | 'adn'",
        'IsAdmin?': 'boolean',
        Player: "'guest' | 'owner' | 'manager' | 'assistant' | 'collaborator'",
        'PlayerEnd?': 'string',
      }),
    },
  },
  description: 'Person to modify',
  required: true,
}
export const ModifyPortfolioRequestBody = {
  content: {
    'application/json': {
      schema: type({
        'Apply?': 'boolean',
        'Groups?':
          "'tax' | 'wealth management' | 'social' | 'social manager' | 'purchases' | 'sales' | 'legal' | 'accounting'",
        'IsAdmin?': 'boolean',
        'Role?': "'collaborator' | 'assistant' | 'empty'",
      }),
    },
  },
  description: 'Portfolio to modify',
  required: true,
}
export const ModifyProfessionalVehicleRequestBody = {
  content: {
    'application/json': {
      schema: type({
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
    },
  },
  description: 'Professional vehicle to modify (except name, class and archivaldate)',
  required: true,
}
export const ModifyProfileRequestBody = {
  content: {
    'application/json': {
      schema: type({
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
    },
    'multipart/form-data': {
      schema: type({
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
    },
  },
  description: 'Profile to add',
  required: true,
}
export const ModifyProviderRequestBody = {
  content: {
    'application/json': {
      schema: type({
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
    },
  },
  description: 'Provider to modify (except name, class and archivaldate)',
  required: true,
}
export const ModifyReqStatusRequestBody = {
  content: {
    'application/json': { schema: type({ 'Status?': "'waiting' | 'ended' | 'validated'" }) },
  },
  description: 'Status to modify',
  required: true,
}
export const ModifySocialContractRequestBody = {
  content: {
    'application/json': {
      schema: type({
        'ContractDate?': 'string',
        'ContractDuration?': 'string',
        'ContractualChange?': 'string',
        'Position?': 'string',
        'WageDevelopments?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
      }),
    },
  },
  description: 'A social contract to modify',
}
export const ModifySocialDeclarationRequestBody = {
  content: {
    'application/json': {
      schema: type({
        'Amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'DeclarationDate?': 'string',
      }),
    },
  },
  description: 'A  Social Declaration to modify',
}
export const ModifySocialRegimeRequestBody = {
  content: {
    'application/json': {
      schema: type({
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
    },
  },
  description: 'Social Regime to modify (except name, class and archivaldate)',
  required: true,
}
export const ModifySpaceRequestBody = {
  content: {
    'application/json': {
      schema: type({
        'Logo?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
        'Name?': 'string',
        'TemplateSpaceId?': 'string',
      }),
    },
  },
  description: 'Space to modify (except private)',
  required: true,
}
export const ModifyTaxContractRequestBody = {
  content: {
    'application/json': {
      schema: type({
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
    },
  },
  description: 'Tax contract to modify (except name, class and archivaldate)',
  required: true,
}
export const ModifyVATDeclarationRequestBody = {
  content: {
    'application/json': {
      schema: type({
        'Begin?': 'string',
        'CollectedVAT?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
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
    },
  },
  description: 'A VAT Declaration to modify',
}
export const OtherTaxRequestBody = {
  content: {
    'application/json': {
      schema: type(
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
    },
    'multipart/form-data': {
      schema: type({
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
    },
  },
  description:
    'Other tax declaration to add (either (Reference,DocumentId) either (File,Name,Content64Encoded,Title,Reference) is mandatory)',
  required: true,
}
export const PSpaceRequestBody = {
  content: {
    'application/json': {
      schema: type({
        'Groups?': "'tax' | 'wealth management' | 'legal'",
        'Role?': "'collaborator' | 'manager'",
      }),
    },
  },
  description: 'role and groups to apply to the managed private space',
  required: true,
}
export const PasswordRequestBody = {
  content: {
    'application/json': {
      schema: type({
        'Comment?': 'string',
        'Designation?': 'string',
        'Ident?': 'string',
        'Link?': 'string',
        'Password?': 'string',
      }),
    },
  },
  description: 'Password to write',
  required: true,
}
export const PaySlipRequestBody = {
  content: {
    'application/json': {
      schema: type(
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
          'Vacation?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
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
          'Vacation?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
          'VariableGrossAmount?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
        }),
      ),
    },
    'multipart/form-data': {
      schema: type({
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
        'NetAmount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'Title?': 'string',
        'TotalGrossAmount?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'Vacation?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'VariableGrossAmount?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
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
      schema: type(
        type(PaySlipSchema).and(
          type({ 'File?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }) }),
        ),
      ).array(),
    },
    'multipart/form-data': {
      schema: type(type(PaySlipSchema).and(type({ 'File?': 'File' }))).array(),
    },
  },
  description: 'Payslips to add',
  required: true,
}
export const PayrollRequestBody = {
  content: {
    'application/json': {
      schema: type(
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
    },
    'multipart/form-data': {
      schema: type({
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
        'NetAmount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'Title?': 'string',
        'TotalGrossAmount?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
      }),
    },
  },
  description: 'Payroll to add or to generate',
  required: true,
}
export const PersonRequestBody = {
  content: {
    'application/json': {
      schema: type({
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
    },
  },
  description: 'Person to add',
  required: true,
}
export const PortfolioRequestBody = {
  content: {
    'application/json': {
      schema: type({
        'About?': 'string',
        'ArchivalDate?': 'string',
        'Designation?': 'string',
        'Home?': 'boolean',
        'Keywords?': 'string[]',
        'Level?': "'confidential' | 'regular' | 'public'",
        'Name?': 'string',
      }),
    },
  },
  description: 'Portfolio to add (except Class and Name)',
  required: false,
}
export const ProfessionalVehicleRequestBody = {
  content: {
    'application/json': {
      schema: type({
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
    },
  },
  description: 'Professional vehicle to add',
  required: true,
}
export const ProfileRequestBody = {
  content: {
    'application/json': {
      schema: type({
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
    },
    'multipart/form-data': {
      schema: type({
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
    },
  },
  description: 'Profile to add',
  required: true,
}
export const ProviderRequestBody = {
  content: {
    'application/json': {
      schema: type({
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
    },
  },
  description: 'Provider to add (except name, class and archivaldate)',
  required: true,
}
export const RegistrationRequestBody = {
  content: { 'application/json': { schema: type({ 'Code?': 'string', 'Secret?': 'string' }) } },
  description: 'code and secret to accept the invitation',
  required: true,
}
export const RequiredDocumentRequestBody = {
  content: {
    'application/json': {
      schema: type({ 'File?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }) }),
    },
    'multipart/form-data': { schema: type({ 'File?': 'File', 'Name?': 'string' }) },
  },
  description: 'Required Document to add',
  required: true,
}
export const SendInvitationRequestBody = {
  content: {
    'application/json': {
      schema: type({
        'Contact?': 'string',
        'Message?': 'string',
        'Signature?': 'string',
        'Subject?': 'string',
      }),
    },
  },
  description: 'content of invitation message to send',
  required: true,
}
export const SocialContractRequestBody = {
  content: {
    'application/json': {
      schema: type(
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
    },
    'multipart/form-data': {
      schema: type({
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
    },
  },
  description:
    'Social contract to add (either DocumentId either (File,Name,Content64Encoded,Title) is mandatory)',
  required: true,
}
export const SocialDeclarationRequestBody = {
  content: {
    'application/json': {
      schema: type(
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
    },
    'multipart/form-data': {
      schema: type({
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
    },
  },
  description:
    'Social declaration to add (either (Reference,DocumentId) either (File,Name,Content64Encoded,Title,Reference) is mandatory)',
  required: true,
}
export const SocialRegimeRequestBody = {
  content: {
    'application/json': {
      schema: type({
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
    },
  },
  description: 'SocialRegime to add (except name, class and archivaldate)',
  required: true,
}
export const SpaceRequestBody = {
  content: {
    'application/json': {
      schema: type({
        'LegalStatut?': 'string',
        'Logo?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
        'Name?': 'string',
        'RegistrationNumber?': 'string',
        'TemplateSpaceId?': 'string',
        'Type?': "'enterprise' | 'company' | 'association'",
      }),
    },
  },
  description: 'Space to add (except private)',
  required: true,
}
export const StatusRequestBody = {
  content: {
    'application/json': {
      schema: type({ 'Code?': 'string', 'Comment?': 'string', 'Label?': 'string' }),
    },
  },
  description: 'Status to add or replace',
  required: true,
}
export const TaxContractRequestBody = {
  content: {
    'application/json': {
      schema: type({
        'About?': 'string',
        'Comment?': 'string',
        'Designation?': 'string',
        'End?': 'string',
        'Home?': 'boolean',
        'Keywords?': 'string[]',
        'Level?': "'confidential' | 'regular' | 'public'",
        'Start?': 'string',
      }),
    },
  },
  description: 'Tax contract to add',
  required: true,
}
export const VATDeclarationRequestBody = {
  content: {
    'application/json': {
      schema: type(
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
    },
    'multipart/form-data': {
      schema: type({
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
        'CreditVAT?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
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
        'PayableVAT?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'TaxableTurnover?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'Title?': 'string',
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
      schema: type({
        'Author?': 'string',
        'Code?': 'string',
        'Comment?': 'string',
        'Date?': 'string',
        'File?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
        'Title?': 'string',
      }),
    },
    'multipart/form-data': {
      schema: type({
        'Author?': 'string',
        'Code?': 'string',
        'Comment?': 'string',
        'Date?': 'string',
        'File?': 'File',
        'Title?': 'string',
      }),
    },
  },
  description: 'Version to add',
  required: true,
}
export const ZipRequestBody = {
  content: { 'application/json': { schema: type({ 'DocumentId?': 'string[]' }) } },
  description: 'Documents to archive',
  required: true,
}

export const AccountingResponse = {
  content: { 'application/json': { schema: type(AccountingSchema).array() } },
  description: 'A list of accountings document of the folder',
}
export const AccountingYearResponse = {
  content: {
    'application/json': {
      schema: type(type(AccountingYearSchema).and(type({ 'Id?': 'string' }))).array(),
    },
  },
  description: 'A list of accounting years',
}
export const AccountingsJournalResponse = {
  content: {
    'application/json': {
      schema: type(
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
    },
  },
  description: 'A list of accountings document (journal)',
}
export const BankResponse = {
  content: { 'application/json': { schema: type(BankSchema).array() } },
  description: 'A list of bank folders',
}
export const BankStatementResponse = {
  content: { 'application/json': { schema: type(BankStatementSchema).array() } },
  description: 'A list of bank statements of the folder bank',
}
export const BusinessGroupResponse = {
  content: { 'application/json': { schema: type(BusinessGroupSchema).array() } },
  description: 'A list of groups',
}
export const CollectiveDecisionResponse = {
  content: {
    'application/json': {
      schema: type(type(CollectiveDecisionSchema).and(type({ 'Id?': 'string' }))).array(),
    },
  },
  description: 'A list of collective decisions',
}
export const CompanyEntityResponse = {
  content: { 'application/json': { schema: type(CompanyEntitySchema).array() } },
  description: 'A list of company entities',
}
export const ContractResponse = {
  content: { 'application/json': { schema: type(ContractSchema).array() } },
  description: 'A list of contracts folders',
}
export const ContractingCustomerResponse = {
  content: {
    'application/json': {
      schema: type(
        type(CustomerSchema).and(
          type({ 'Contracting?': type({ 'Id?': 'string', 'Type?': 'string' }) }),
        ),
      ).array(),
    },
  },
  description: 'A list of customer folders',
}
export const ContractingPartnerResponse = {
  content: {
    'application/json': {
      schema: type(
        type({ 'Class?': "'CompanyEntity' | 'Person'", 'Id?': 'string', 'Role?': 'string' }),
      ).array(),
    },
  },
  description: 'A list of contracting partners',
}
export const ContractingSpaceResponse = {
  content: { 'application/json': { schema: type({ 'SpaceId?': 'string' }) } },
  description: 'Id of contracting space',
}
export const ContractualRelationshipResponse = {
  content: { 'application/json': { schema: type(ContractualRelationshipSchema).array() } },
  description: 'A list of other contract folders',
}
export const ContractualDocumentResponse = {
  content: { 'application/json': { schema: type(ContractualDocumentSchema).array() } },
  description: 'A list of documents of the folder',
}
export const CorporateTaxDeclarationResponse = {
  content: { 'application/json': { schema: type(CorporateTaxDeclarationSchema).array() } },
  description: 'A list of Corporate Tax declarations',
}
export const CurrentDocumentResponse = {
  content: {
    'application/json': {
      schema: type({
        'Author?': 'string',
        'Class?': 'string[]',
        'Code?': 'string',
        'Comment?': 'string',
        'Date?': 'string',
        'Extension?': 'string',
        'Id?': 'string',
        'Title?': 'string',
      }),
    },
  },
  description: 'current version of the document',
}
export const CustomerResponse = {
  content: { 'application/json': { schema: type(CustomerSchema).array() } },
  description: 'A list of customer folders',
}
export const DeliveriesJournalResponse = {
  content: {
    'application/json': {
      schema: type(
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
    },
  },
  description: 'A list of document (journal)',
}
export const DetailsResponse = {
  content: {
    'application/json': {
      schema: type(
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
    },
  },
  description: 'A list of contact details of a person',
}
export const DocumentResponse = {
  content: { 'application/json': { schema: type(DocumentSchema).array() } },
  description: 'A list of documents of the folder',
}
export const DocumentDataResponse = {
  content: {
    'application/json': {
      schema: type(type(DocumentSchema).and(type({ 'Extend?': type({}) }))).array(),
    },
  },
  description: 'A list of documents of the folder',
}
export const DocumentSearchResponse = {
  content: {
    'application/json': {
      schema: type(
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
    },
  },
  description: 'A list of documents returned by the search',
}
export const EmployeeResponse = {
  content: { 'application/json': { schema: type(EmployeeSchema).array() } },
  description: 'A list of employees folders',
}
export const EmployerResponse = {
  content: { 'application/json': { schema: type(EmployerSchema).array() } },
  description: 'A list of employers folders',
}
export const ExpenseProofResponse = {
  content: { 'application/json': { schema: type(ExpenseProofSchema).array() } },
  description:
    'A list of expense proof of the folder (if the folder is social the PersonId is also returned)',
}
export const ExpenseReportResponse = {
  content: { 'application/json': { schema: type(ExpenseReportSchema).array() } },
  description:
    'A list of expense reports of the folder (if the folder is social the PersonId is also returned)',
}
export const FolderResponse = {
  content: { 'application/json': { schema: type(FolderSchema).array() } },
  description: 'A list of folders',
}
export const FollowUpResponse = {
  content: { 'application/json': { schema: FollowUpSchema } },
  description: 'the folder of a person',
}
export const GroupResponse = {
  content: { 'application/json': { schema: type(GroupSchema).array() } },
  description: 'A list of groups',
}
export const InsuranceResponse = {
  content: { 'application/json': { schema: type(InsuranceSchema).array() } },
  description: 'A list of insurance folders',
}
export const InvoiceResponse = {
  content: { 'application/json': { schema: type(InvoiceSchema).array() } },
  description:
    'A list of invoices of the folder  (if the folder is the root folder (Customers of Providers) the FolderId, the Designation and the Contracting  of the contract are also returned)',
}
export const LegalEntityFollowResponse = {
  content: {
    'application/json': {
      schema: type({ 'Class?': "'CompanyEntity' | 'Person'", 'Id?': 'string' }),
    },
  },
  description: 'legal entity of the folder',
}
export const LoanResponse = {
  content: { 'application/json': { schema: type(LoanSchema).array() } },
  description: 'A list of loan folders',
}
export const LogsResponse = {
  content: { 'application/json': { schema: type({ 'Enabled?': 'boolean' }) } },
  description: 'State of activation of the logs',
}
export const MailingResponse = {
  content: { 'application/json': { schema: type({ 'PageNb?': 'number', 'Price?': 'string' }) } },
  description: 'A list of documents of the folder',
}
export const MenusResponse = {
  content: {
    'application/json': {
      schema: type({
        'Folders?': type(type({ 'Id?': 'string', 'Name?': 'string' })).array(),
        'Workbooks?': 'string[]',
      }),
    },
  },
  description: 'menus of the hub',
}
export const MessageResponse = {
  content: { 'application/json': { schema: type(MessageSchema).array() } },
  description: 'A list of messages',
}
export const NSDResponse = {
  content: {
    'application/json': {
      schema: type(type(PayrollSchema).and(type({ 'PayrollId?': 'string' }))).array(),
    },
  },
  description: 'A list of nominative social declarations of the folder social',
}
export const OneAccessResponse = {
  content: { 'application/json': { schema: type(AccessSchema).and(FolderSchema) } },
  description: 'An access to a folder',
}
export const OneAccessDocumentResponse = {
  content: {
    'application/json': {
      schema: type({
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
    },
  },
  description: 'accesses of one document (without folder date)',
}
export const OneAccountingResponse = {
  content: {
    'application/json': {
      schema: type({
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
      schema: type(type(BusinessGroupSchema).and(type({ 'Id?': 'string' }))).and(
        type({ 'ModificationDate?': 'string' }),
      ),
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
      schema: type(CustomerSchema).and(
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
    },
  },
  description: 'A customer folder',
}
export const OneDocumentResponse = {
  content: {
    '*/*': { schema: type({ 'File?': 'File' }) },
    'application/json': {
      schema: type({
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
    },
    'multipart/form-data': {
      schema: type({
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
    },
  },
  description: 'content of one document (without folder date)',
}
export const OneDocumentFoldersResponse = {
  content: {
    'application/json': {
      schema: type({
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
      schema: type(type(FolderSchema).and(type({ 'Id?': 'string' }))).and(
        type({ 'ModificationDate?': 'string' }),
      ),
    },
  },
  description: 'A folder',
}
export const OneGroupResponse = {
  content: {
    'application/json': {
      schema: type(GroupSchema).and(
        type({
          'Accesses?': type({ 'Id?': 'string', 'Name?': 'string', 'Right?': "'read' | 'write'" }),
          'Persons?': type({ 'MemberId?': 'string' }),
        }),
      ),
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
      schema: type(type(MessageSchema).and(type({ 'Id?': 'string' }))).and(
        type({ 'ModificationDate?': 'string' }),
      ),
    },
  },
  description: 'A message',
}
export const OneNSDResponse = {
  content: {
    'application/json': { schema: type(PayrollSchema).and(type({ 'PayrollId?': 'string' })) },
  },
  description: 'A nominative social declaration of the folder social',
}
export const OnePasswordResponse = {
  content: { 'application/json': { schema: type(PasswordSchema).and(type({ 'Id?': 'string' })) } },
  description: 'A password',
}
export const OnePersonResponse = {
  content: {
    'application/json': {
      schema: type(
        type(type(PersonSchema).and(type({ 'Id?': 'string' }))).and(
          type({ 'ModificationDate?': 'string' }),
        ),
      ).and(type({ 'MemberId?': 'string' })),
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
      schema: type({
        'Id?': 'string',
        'ModificationDate?': 'string',
        'Name?': 'string',
        'Type?': "'private' | 'enterprise' | 'company' | 'association'",
      }),
    },
  },
  description: 'A space',
}
export const OneSpaceWithExtendResponse = {
  content: {
    'application/json': {
      schema: type({
        'Extend?': type({}),
        'Id?': 'string',
        'ModificationDate?': 'string',
        'Name?': 'string',
        'Type?': "'private' | 'enterprise' | 'company' | 'association'",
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
  content: { 'application/json': { schema: type(OtherTaxSchema).array() } },
  description: 'A list of other taxes declarations',
}
export const PartialProfileResponse = {
  content: {
    'application/json': {
      schema: type({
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
    },
  },
  description: 'the status of the member',
}
export const PasswordResponse = {
  content: {
    'application/json': {
      schema: type(type(PasswordSchema).and(type({ 'Id?': 'string' }))).array(),
    },
  },
  description: 'A list of passwords',
}
export const PaySlipResponse = {
  content: { 'application/json': { schema: type(PaySlipSchema).array() } },
  description: 'A list of payslips of the folder employee',
}
export const PayrollResponse = {
  content: { 'application/json': { schema: type(PayrollSchema).array() } },
  description: 'A list of payrolls of the folder social',
}
export const PersonResponse = {
  content: { 'application/json': { schema: type(PersonSchema).array() } },
  description: 'A list of persons',
}
export const PersonAccessResponse = {
  content: {
    'application/json': {
      schema: type(
        type({
          'Active?': 'string',
          'IsAdmin?': 'string',
          'MemberId?': 'string',
          'Name?': 'string',
          'Role?': 'string',
        }),
      ).array(),
    },
  },
  description: 'the access of a person to a customer contract folder',
}
export const PortfoliosResponse = {
  content: {
    'application/json': {
      schema: type(type(PortfolioSchema).and(type({ 'Id?': 'string' }))).array(),
    },
  },
  description: 'A list of portfolios',
}
export const ProfessionalVehicleResponse = {
  content: {
    'application/json': {
      schema: type(type(ProfessionalVehicleSchema).and(type({ 'Id?': 'string' }))).array(),
    },
  },
  description: 'A list of professional Vehicles',
}
export const ProfileResponse = {
  content: {
    'application/json': {
      schema: type({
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
    },
    'multipart/form-data': {
      schema: type({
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
    },
  },
  description: 'the status of the member',
}
export const ProviderResponse = {
  content: { 'application/json': { schema: type(ProviderSchema).array() } },
  description: 'A list of provider folders',
}
export const RegistrationResponse = {
  content: {
    'application/json': {
      schema: type(type({ 'Message?': 'string' })).or(type({ 'url?': 'string' })),
    },
  },
  description: 'the method to get the validation code or the registration link',
}
export const RequiredDocumentResponse = {
  content: {
    'application/json': {
      schema: type(
        type({
          'Comment?': 'string',
          'Date?': 'string',
          'DocIds?': 'string[]',
          'Id?': 'string',
          'Name?': 'string',
          'Status?': "'waiting' | 'validated' | 'ended'",
        }),
      ).array(),
    },
  },
  description: 'A list of required documents',
}
export const SearchResponse = {
  content: {
    'application/json': {
      schema: type({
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
    },
  },
  description: 'result object of search',
}
export const SectionResponse = {
  content: {
    'application/json': {
      schema: type(type(SectionSchema).and(type({ 'Type?': 'string' }))).array(),
    },
  },
  description: 'A list of sections of the folder',
}
export const SessionResponse = {
  content: { 'application/json': { schema: SessionSchema } },
  description: 'A session',
}
export const SocialContractResponse = {
  content: { 'application/json': { schema: type(SocialContractSchema).array() } },
  description: 'A list of social contracts of the folder employee',
}
export const SocialDeclarationResponse = {
  content: { 'application/json': { schema: type(SocialDeclarationSchema).array() } },
  description: 'A list of social declarations',
}
export const SocialRegimeResponse = {
  content: { 'application/json': { schema: type(SocialRegimeSchema).array() } },
  description: 'A list of social regime folders',
}
export const SpaceResponse = {
  content: {
    'application/json': {
      schema: type(
        type({
          'Id?': 'string',
          'ModificationDate?': 'string',
          'Name?': 'string',
          'RegistrationNumber?': 'string',
          'Type?': "'private' | 'enterprise' | 'company' | 'association'",
        }),
      ).array(),
    },
  },
  description: 'A list of Spaces',
}
export const SpaceMenusResponse = {
  content: {
    'application/json': {
      schema: type({
        'Menus?': type(type({ 'Class?': 'string', 'Id?': 'string', 'Name?': 'string' })).array(),
        'SpaceId?': 'string',
        'SpaceName?': 'string',
      }),
    },
  },
  description: 'menus tree of the hub/box',
}
export const SpaceMenusAllResponse = {
  content: {
    'application/json': {
      schema: type({
        'BusinessGroup?': type({ 'Id?': 'string', 'Name?': 'string' }),
        'Menus?': type(type({ 'Class?': 'string', 'Id?': 'string', 'Name?': 'string' })).array(),
        'SpaceId?': 'string',
        'SpaceName?': 'string',
      }),
    },
  },
  description: 'menus tree of the hub',
}
export const SpaceOneMenusResponse = {
  content: {
    'application/json': {
      schema: type({
        'Label?': 'string',
        'MenuId?': 'string',
        'Pictogram?': 'string',
        'SubMenus?': type(
          type({ 'Label?': 'string', 'MenuId?': 'string', 'Pictogram?': 'string' }),
        ).array(),
      }),
    },
  },
  description: 'menu tree of the hub/box',
}
export const SpacesInvoicingResponse = {
  content: { 'application/json': { schema: type(SpacesInvoicingSchema).array() } },
  description: 'A list of csv invoicings',
}
export const StatusResponse = {
  content: {
    'application/json': {
      schema: type(type({ 'Code?': 'string', 'Comment?': 'string', 'Label?': 'string' })).array(),
    },
  },
  description: 'A list of status of',
}
export const SumInvoiceResponse = {
  content: {
    'application/json': {
      schema: type({ 'BeforeVAT?': 'number', 'InclVAT?': 'number', 'VAT?': 'number' }),
    },
  },
  description: 'Sum of the invoices of the folder',
}
export const TaxContractResponse = {
  content: {
    'application/json': {
      schema: type(type(TaxContractSchema).and(type({ 'Id?': 'string' }))).array(),
    },
  },
  description: 'A list of tax contracts',
}
export const TriggersResponse = {
  content: { 'application/json': { schema: type(TriggerSchema).array() } },
  description: 'A list of triggers',
}
export const VATDeclarationResponse = {
  content: { 'application/json': { schema: type(VATDeclarationSchema).array() } },
  description: 'A list of VAT declarations',
}

export const getBoxMenusHandler = defineHandler({
  response: {
    '~standard': type({
      'Menus?': type(type({ 'Class?': 'string', 'Id?': 'string', 'Name?': 'string' })).array(),
      'SpaceId?': 'string',
      'SpaceName?': 'string',
    })['~standard'],
  },
})

export const getBusinessGroupsHandler = defineHandler({
  query: { '~standard': type({ 'Name?': 'string' })['~standard'] },
  response: { '~standard': type(BusinessGroupSchema).array()['~standard'] },
})

export const postBusinessGroupsHandler = defineHandler({
  json: { '~standard': type({ 'Name?': 'string' })['~standard'] },
  response: { '~standard': type({ 'Id?': 'string' })['~standard'] },
})

export const patchBusinessGroupsHandler = defineHandler({
  json: { '~standard': type({ 'Name?': 'string' })['~standard'] },
})

export const getBusinessGroupsAllHandler = defineHandler({
  query: { '~standard': type({ 'Name?': 'string' })['~standard'] },
  response: { '~standard': type(BusinessGroupSchema).array()['~standard'] },
})

export const getBusinessGroupsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: {
    '~standard': type(type(BusinessGroupSchema).and(type({ 'Id?': 'string' }))).and(
      type({ 'ModificationDate?': 'string' }),
    )['~standard'],
  },
})

export const getBusinessGroupsIdSpacesHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'Name?': 'string',
      'Type?': "'private' | 'enterprise' | 'company' | 'association'",
      'RegistrationNumber?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        'Id?': 'string',
        'ModificationDate?': 'string',
        'Name?': 'string',
        'RegistrationNumber?': 'string',
        'Type?': "'private' | 'enterprise' | 'company' | 'association'",
      }),
    ).array()['~standard'],
  },
})

export const deleteBusinessGroupsIdSpacesSpaceIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
})

export const postBusinessGroupsIdSpacesSpaceIdLegalEntitiesPersonIdCustomersFolderIdGuestInSpaceHandler =
  defineHandler({
    param: {
      '~standard': type({
        id: 'string',
        spaceId: 'string',
        personId: 'string',
        folderId: 'string',
      })['~standard'],
    },
    json: {
      '~standard': type({
        'Groups?': "'tax' | 'wealth management' | 'legal'",
        'Role?': "'collaborator' | 'manager'",
      })['~standard'],
    },
    response: { '~standard': type({ 'Id?': 'string' })['~standard'] },
  })

export const postBusinessGroupsIdSpacesSpaceIdLegalEntitiesPersonIdCustomersFolderIdSpacesHandler =
  defineHandler({
    param: {
      '~standard': type({
        id: 'string',
        spaceId: 'string',
        personId: 'string',
        folderId: 'string',
      })['~standard'],
    },
    json: {
      '~standard': type({
        'Logo?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
        'Name?': 'string',
        'TemplateSpaceId?': 'string',
        'Type?': "'enterprise' | 'company' | 'association'",
      })['~standard'],
    },
    response: { '~standard': type({ 'Id?': 'string' })['~standard'] },
  })

export const getHubBusinessGroupsIdMenusHandler = defineHandler({
  param: { '~standard': type({ Id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'Menus?': type(type({ 'Class?': 'string', 'Id?': 'string', 'Name?': 'string' })).array(),
      'SpaceId?': 'string',
      'SpaceName?': 'string',
    })['~standard'],
  },
})

export const postHubDocumentsHandler = defineHandler({
  form: {
    '~standard': type({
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
    })['~standard'],
  },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': type({ 'Id?': 'string' })['~standard'] },
})

export const getHubMenusHandler = defineHandler({
  response: {
    '~standard': type({
      'Menus?': type(type({ 'Class?': 'string', 'Id?': 'string', 'Name?': 'string' })).array(),
      'SpaceId?': 'string',
      'SpaceName?': 'string',
    })['~standard'],
  },
})

export const getHubMenusAllHandler = defineHandler({
  response: {
    '~standard': type({
      'BusinessGroup?': type({ 'Id?': 'string', 'Name?': 'string' }),
      'Menus?': type(type({ 'Class?': 'string', 'Id?': 'string', 'Name?': 'string' })).array(),
      'SpaceId?': 'string',
      'SpaceName?': 'string',
    })['~standard'],
  },
})

export const postHubPayslipsHandler = defineHandler({
  form: {
    '~standard': type({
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
    })['~standard'],
  },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': type({ 'Id?': 'string' })['~standard'] },
})

export const postHubSpacesSpaceIdDocumentsHandler = defineHandler({
  param: { '~standard': type({ spaceId: 'string' })['~standard'] },
  form: {
    '~standard': type({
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
    })['~standard'],
  },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': type({ 'Id?': 'string' })['~standard'] },
})

export const getHubSpacesSpaceIdMenusHandler = defineHandler({
  param: { '~standard': type({ spaceId: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'Folders?': type(type({ 'Id?': 'string', 'Name?': 'string' })).array(),
      'Workbooks?': 'string[]',
    })['~standard'],
  },
})

export const postHubSpacesSpaceIdPayslipsHandler = defineHandler({
  param: { '~standard': type({ spaceId: 'string' })['~standard'] },
  form: {
    '~standard': type({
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
    })['~standard'],
  },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': type({ 'Id?': 'string' })['~standard'] },
})

export const getMenusHandler = defineHandler({
  response: {
    '~standard': type({
      'Label?': 'string',
      'MenuId?': 'string',
      'Pictogram?': 'string',
      'SubMenus?': type(
        type({ 'Label?': 'string', 'MenuId?': 'string', 'Pictogram?': 'string' }),
      ).array(),
    })['~standard'],
  },
})

export const postMenusMenuIdDocumentsHandler = defineHandler({
  param: { '~standard': type({ menuId: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'Author?': 'string',
      'Comment?': 'string',
      'Date?': 'string',
      File: 'File',
      Title: 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'Author?': 'string',
      'Comment?': 'string',
      'Date?': 'string',
      File: type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
      Title: 'string',
    })['~standard'],
  },
  response: { '~standard': type({ 'Report?': type({}) })['~standard'] },
})

export const getProfileHandler = defineHandler({
  query: { '~standard': type({ 'Contract?': 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const postProfileHandler = defineHandler({
  form: {
    '~standard': type({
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
    })['~standard'],
  },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const patchProfileHandler = defineHandler({
  form: {
    '~standard': type({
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
    })['~standard'],
  },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const patchProfileEmailHandler = defineHandler({
  json: {
    '~standard': type(type({ 'Email?': 'string' })).or(
      type({ 'Email?': 'string', 'EmailCode?': 'string', 'SMSCode?': 'string' }),
    )['~standard'],
  },
})

export const getProfileIdFileHandler = defineHandler({
  query: { '~standard': type({ 'Contract?': 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const patchProfileMobileHandler = defineHandler({
  json: {
    '~standard': type(type({ 'Mobile?': 'string' })).or(
      type({ 'Mobile?': 'string', 'Password?': 'string', 'SMSCode?': 'string' }),
    )['~standard'],
  },
})

export const getRegistrationHandler = defineHandler({
  query: { '~standard': type({ Code: 'string' })['~standard'] },
  response: {
    '~standard': type(type({ 'Message?': 'string' })).or(type({ 'url?': 'string' }))['~standard'],
  },
})

export const postRegistrationHandler = defineHandler({
  json: { '~standard': type({ 'Code?': 'string', 'Secret?': 'string' })['~standard'] },
  response: {
    '~standard': type({ 'Private?': type({ 'FolderId?': 'string', 'SpaceId?': 'string' }) })[
      '~standard'
    ],
  },
})

export const getSessionHandler = defineHandler({
  response: { '~standard': SessionSchema['~standard'] },
})

export const getSpacesHandler = defineHandler({
  query: {
    '~standard': type({
      'Name?': 'string',
      'Type?': "'private' | 'enterprise' | 'company' | 'association'",
      'RegistrationNumber?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        'Id?': 'string',
        'ModificationDate?': 'string',
        'Name?': 'string',
        'RegistrationNumber?': 'string',
        'Type?': "'private' | 'enterprise' | 'company' | 'association'",
      }),
    ).array()['~standard'],
  },
})

export const postSpacesHandler = defineHandler({
  json: {
    '~standard': type({
      'LegalStatut?': 'string',
      'Logo?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
      'Name?': 'string',
      'RegistrationNumber?': 'string',
      'TemplateSpaceId?': 'string',
      'Type?': "'enterprise' | 'company' | 'association'",
    })['~standard'],
  },
  response: { '~standard': type({ 'Id?': 'string' })['~standard'] },
})

export const getSpacesAllHandler = defineHandler({
  query: {
    '~standard': type({
      'Name?': 'string',
      'Type?': "'private' | 'enterprise' | 'company' | 'association'",
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        'Id?': 'string',
        'ModificationDate?': 'string',
        'Name?': 'string',
        'RegistrationNumber?': 'string',
        'Type?': "'private' | 'enterprise' | 'company' | 'association'",
      }),
    ).array()['~standard'],
  },
})

export const getSpacesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'Id?': 'string',
      'ModificationDate?': 'string',
      'Name?': 'string',
      'Type?': "'private' | 'enterprise' | 'company' | 'association'",
    })['~standard'],
  },
})

export const deleteSpacesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const patchSpacesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'Logo?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
      'Name?': 'string',
      'TemplateSpaceId?': 'string',
    })['~standard'],
  },
})

export const getSpacesIdAccountingYearHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'End?': 'string', 'EffectiveDate?': 'string' })['~standard'] },
  response: {
    '~standard': type(type(AccountingYearSchema).and(type({ 'Id?': 'string' }))).array()[
      '~standard'
    ],
  },
})

export const postSpacesIdAccountingYearHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': type({ 'Id?': 'string' })['~standard'] },
})

export const getSpacesIdCollectiveDecisionHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'Date?': 'string',
      'Event?': 'string',
      'Range?': 'string',
      'HasCompanyRegistrationCertificate?': "'true' | 'false'",
      'HasStatus?': "'true' | 'false'",
      'HasSireneRegister?': "'true' | 'false'",
      'HasMinutes?': "'true' | 'false'",
    })['~standard'],
  },
  response: {
    '~standard': type(type(CollectiveDecisionSchema).and(type({ 'Id?': 'string' }))).array()[
      '~standard'
    ],
  },
})

export const postSpacesIdCollectiveDecisionHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': type({ 'Id?': 'string' })['~standard'] },
})

export const getSpacesIdCompanyEntitiesHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'Name?': 'string',
      'LegalName?': 'string',
      'RegistrationNumber?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(CompanyEntitySchema).array()['~standard'] },
})

export const postSpacesIdCompanyEntitiesHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'ApeCode?': 'string',
      'ArchivalDate?': 'string',
      'Comment?': 'string',
      'LegalName?': 'string',
      'LegalStatut?': 'string',
      'Name?': 'string',
      'RegistrationNumber?': 'string',
      'Type?': 'string',
      'VatNumber?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({ 'Id?': 'string' })['~standard'] },
})

export const getSpacesIdCompanyEntitiesAllHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'Name?': 'string', 'RegistrationNumber?': 'string' })['~standard'] },
  response: { '~standard': type(CompanyEntitySchema).array()['~standard'] },
})

export const getSpacesIdCompanyEntitiesCompanyIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string', companyId: 'string' })['~standard'] },
  response: { '~standard': CompanyEntitySchema['~standard'] },
})

export const patchSpacesIdCompanyEntitiesCompanyIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string', companyId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'ApeCode?': 'string',
      'ArchivalDate?': 'string',
      'Comment?': 'string',
      'LegalName?': 'string',
      'LegalStatut?': 'string',
      'Name?': 'string',
      'RegistrationNumber?': 'string',
      'Type?': 'string',
      'VatNumber?': 'string',
    })['~standard'],
  },
})

export const getSpacesIdCompanyEntitiesPersonIdDetailsHandler = defineHandler({
  param: { '~standard': type({ id: 'string', personId: 'string' })['~standard'] },
  response: {
    '~standard': type(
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
    ).array()['~standard'],
  },
})

export const postSpacesIdCompanyEntitiesPersonIdDetailsHandler = defineHandler({
  param: { '~standard': type({ id: 'string', personId: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const deleteSpacesIdCompanyEntitiesPersonIdDetailsDesignationHandler = defineHandler({
  param: {
    '~standard': type({ id: 'string', personId: 'string', designation: 'string' })['~standard'],
  },
})

export const postSpacesIdDocumentsDownloadHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': type({ 'DocumentId?': 'string[]' })['~standard'] },
  response: { '~standard': type({ 'ZipFile?': 'string' })['~standard'] },
})

export const getSpacesIdFoldersFolderIdPersonsMemberIdHandler = defineHandler({
  param: {
    '~standard': type({ id: 'string', memberId: 'string', folderId: 'string' })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        'Active?': 'string',
        'IsAdmin?': 'string',
        'MemberId?': 'string',
        'Name?': 'string',
        'Role?': 'string',
      }),
    ).array()['~standard'],
  },
})

export const patchSpacesIdFoldersFolderIdPersonsMemberIdHandler = defineHandler({
  param: {
    '~standard': type({ id: 'string', memberId: 'string', folderId: 'string' })['~standard'],
  },
  json: {
    '~standard': type({
      'Groups?':
        "'tax' | 'wealth management' | 'social' | 'social manager' | 'purchases' | 'sales' | 'legal' | 'accounting'",
      'IsAdmin?': 'boolean',
      'Role?': "'collaborator' | 'assistant' | 'empty'",
    })['~standard'],
  },
})

export const patchSpacesIdFoldersFolderIdPersonsMemberIdActiveaccessHandler = defineHandler({
  param: {
    '~standard': type({ id: 'string', memberId: 'string', folderId: 'string' })['~standard'],
  },
})

export const patchSpacesIdFoldersFolderIdPersonsMemberIdUnactiveaccessHandler = defineHandler({
  param: {
    '~standard': type({ id: 'string', memberId: 'string', folderId: 'string' })['~standard'],
  },
})

export const postSpacesIdFoldersFolderIdPersonsPersonIdGuestInSpaceHandler = defineHandler({
  param: {
    '~standard': type({ folderId: 'string', personId: 'string', id: 'string' })['~standard'],
  },
  json: { '~standard': InvitationPersonSchema['~standard'] },
})

export const getSpacesIdGroupsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'Name?': 'string' })['~standard'] },
  response: { '~standard': type(GroupSchema).array()['~standard'] },
})

export const postSpacesIdGroupsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': type({ 'EndDate?': 'string', 'Name?': 'string' })['~standard'] },
  response: { '~standard': type({ 'Id?': 'string' })['~standard'] },
})

export const getSpacesIdGroupsAllHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'Name?': 'string' })['~standard'] },
  response: { '~standard': type(GroupSchema).array()['~standard'] },
})

export const getSpacesIdGroupsGroupIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string', groupId: 'string' })['~standard'] },
  response: {
    '~standard': type(GroupSchema).and(
      type({
        'Accesses?': type({ 'Id?': 'string', 'Name?': 'string', 'Right?': "'read' | 'write'" }),
        'Persons?': type({ 'MemberId?': 'string' }),
      }),
    )['~standard'],
  },
})

export const patchSpacesIdGroupsGroupIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string', groupId: 'string' })['~standard'] },
  json: { '~standard': type({ 'EndDate?': 'string', 'Name?': 'string' })['~standard'] },
})

export const deleteSpacesIdGroupsGroupIdFoldersFolderIdHandler = defineHandler({
  param: {
    '~standard': type({ id: 'string', groupId: 'string', folderId: 'string' })['~standard'],
  },
})

export const patchSpacesIdGroupsGroupIdFoldersFolderIdHandler = defineHandler({
  param: {
    '~standard': type({ id: 'string', groupId: 'string', folderId: 'string' })['~standard'],
  },
  json: { '~standard': type({ 'Right?': "'read' | 'write'" })['~standard'] },
})

export const deleteSpacesIdGroupsGroupIdPersonsMemberIdHandler = defineHandler({
  param: {
    '~standard': type({ id: 'string', groupId: 'string', memberId: 'string' })['~standard'],
  },
})

export const patchSpacesIdGroupsGroupIdPersonsMemberIdHandler = defineHandler({
  param: {
    '~standard': type({ id: 'string', groupId: 'string', memberId: 'string' })['~standard'],
  },
})

export const getSpacesIdLegalHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': LegalSchema['~standard'] },
})

export const patchSpacesIdLegalHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': LegalSchema['~standard'] },
})

export const getSpacesIdLogoHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': SpaceSchema['~standard'] },
})

export const getSpacesIdPersonsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'Function?': 'string',
      'Range?': 'string',
      'Name?': 'string',
      'Validated?': "'true' | 'false'",
      'Email?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(PersonSchema).array()['~standard'] },
})

export const postSpacesIdPersonsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': type({ 'Id?': 'string' })['~standard'] },
})

export const getSpacesIdPersonsAllHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'Name?': 'string',
      'Function?': 'string',
      'Range?': 'string',
      'Validated?': "'true' | 'false'",
      'Email?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(PersonSchema).array()['~standard'] },
})

export const patchSpacesIdPersonsMemberIdPlayerHandler = defineHandler({
  param: { '~standard': type({ id: 'string', memberId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'ClientManagement?': "'no' | 'manager' | 'adn'",
      'IsAdmin?': 'boolean',
      Player: "'guest' | 'owner' | 'manager' | 'assistant' | 'collaborator'",
      'PlayerEnd?': 'string',
    })['~standard'],
  },
})

export const getSpacesIdPersonsPersonIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string', personId: 'string' })['~standard'] },
  response: {
    '~standard': type(
      type(type(PersonSchema).and(type({ 'Id?': 'string' }))).and(
        type({ 'ModificationDate?': 'string' }),
      ),
    ).and(type({ 'MemberId?': 'string' }))['~standard'],
  },
})

export const deleteSpacesIdPersonsPersonIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string', personId: 'string' })['~standard'] },
})

export const patchSpacesIdPersonsPersonIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string', personId: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getSpacesIdPersonsPersonIdDetailsHandler = defineHandler({
  param: { '~standard': type({ id: 'string', personId: 'string' })['~standard'] },
  response: {
    '~standard': type(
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
    ).array()['~standard'],
  },
})

export const postSpacesIdPersonsPersonIdDetailsHandler = defineHandler({
  param: { '~standard': type({ id: 'string', personId: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const deleteSpacesIdPersonsPersonIdDetailsDesignationHandler = defineHandler({
  param: {
    '~standard': type({ id: 'string', personId: 'string', designation: 'string' })['~standard'],
  },
})

export const getSpacesIdPersonsPersonIdFoldersHandler = defineHandler({
  param: { '~standard': type({ id: 'string', personId: 'string' })['~standard'] },
  query: { '~standard': type({ 'Range?': 'string' })['~standard'] },
  response: { '~standard': type(FolderSchema).array()['~standard'] },
})

export const getSpacesIdPersonsPersonIdGroupsHandler = defineHandler({
  param: { '~standard': type({ id: 'string', personId: 'string' })['~standard'] },
  response: { '~standard': type(GroupSchema).array()['~standard'] },
})

export const getSpacesIdPersonsPersonIdPortfoliosHandler = defineHandler({
  param: { '~standard': type({ id: 'string', personId: 'string' })['~standard'] },
  response: {
    '~standard': type(type(PortfolioSchema).and(type({ 'Id?': 'string' }))).array()['~standard'],
  },
})

export const postSpacesIdPersonsPersonIdPortfoliosHandler = defineHandler({
  param: { '~standard': type({ id: 'string', personId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'About?': 'string',
      'ArchivalDate?': 'string',
      'Designation?': 'string',
      'Home?': 'boolean',
      'Keywords?': 'string[]',
      'Level?': "'confidential' | 'regular' | 'public'",
      'Name?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({ 'Id?': 'string' })['~standard'] },
})

export const patchSpacesIdPortfoliosPortfolioIdPersonsMemberIdHandler = defineHandler({
  param: {
    '~standard': type({ id: 'string', memberId: 'string', portfolioId: 'string' })['~standard'],
  },
  json: {
    '~standard': type({
      'Apply?': 'boolean',
      'Groups?':
        "'tax' | 'wealth management' | 'social' | 'social manager' | 'purchases' | 'sales' | 'legal' | 'accounting'",
      'IsAdmin?': 'boolean',
      'Role?': "'collaborator' | 'assistant' | 'empty'",
    })['~standard'],
  },
})

export const getSpacesIdProfessionalVehiclesHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'Designation?': 'string' })['~standard'] },
  response: {
    '~standard': type(type(ProfessionalVehicleSchema).and(type({ 'Id?': 'string' }))).array()[
      '~standard'
    ],
  },
})

export const postSpacesIdProfessionalVehiclesHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': type({ 'Id?': 'string' })['~standard'] },
})

export const getSpacesIdSettingsNf203LogsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': type({ 'Enabled?': 'boolean' })['~standard'] },
})

export const postSpacesIdSettingsNf203LogsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': type({ 'Enabled?': 'boolean' })['~standard'] },
})

export const getSpacesIdStatusHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({ 'Code?': 'string', 'Comment?': 'string', 'Label?': 'string' }),
    ).array()['~standard'],
  },
})

export const postSpacesIdStatusHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({ 'Code?': 'string', 'Comment?': 'string', 'Label?': 'string' })['~standard'],
  },
})

export const deleteSpacesIdStatusCodeHandler = defineHandler({
  param: { '~standard': type({ id: 'string', code: 'string' })['~standard'] },
})

export const getSpacesIdTaxContractsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: {
    '~standard': type(type(TaxContractSchema).and(type({ 'Id?': 'string' }))).array()['~standard'],
  },
})

export const postSpacesIdTaxContractsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'About?': 'string',
      'Comment?': 'string',
      'Designation?': 'string',
      'End?': 'string',
      'Home?': 'boolean',
      'Keywords?': 'string[]',
      'Level?': "'confidential' | 'regular' | 'public'",
      'Start?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({ 'Id?': 'string' })['~standard'] },
})

export const getSpacesIdTriggersHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': type(TriggerSchema).array()['~standard'] },
})

export const postSpacesIdTriggersNameHandler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
})

export const deleteSpacesIdTriggersNameHandler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
})

export const deleteSpacesSpaceIdCommonFoldersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
})

export const patchSpacesSpaceIdCommonFoldersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'About?': 'string',
      'ArchivalDate?': 'string',
      'Home?': 'boolean',
      'Keywords?': 'string[]',
      'Level?': "'confidential' | 'regular' | 'public'",
      'Name?': 'string',
    })['~standard'],
  },
})

export const getSpacesSpaceIdCompanyEntitiesIdFollowUpsHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  response: { '~standard': type(FolderSchema).array()['~standard'] },
})

export const getSpacesSpaceIdCustomersHandler = defineHandler({
  param: { '~standard': type({ spaceId: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'CustomerNumber?': 'string', 'WithContractingPartner?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': type(CustomerSchema).array()['~standard'] },
})

export const getSpacesSpaceIdCustomersAllHandler = defineHandler({
  param: { '~standard': type({ spaceId: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'CustomerNumber?': 'string', 'WithContractingPartner?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': type(CustomerSchema).array()['~standard'] },
})

export const getSpacesSpaceIdDocumentsHandler = defineHandler({
  param: { '~standard': type({ spaceId: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'FullText?': 'string', 'Range?': 'string', 'Class?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type(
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
    ).array()['~standard'],
  },
})

export const patchSpacesSpaceIdDocumentsDocumentIdHandler = defineHandler({
  param: { '~standard': type({ spaceId: 'string', documentId: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getSpacesSpaceIdDocumentsDocumentIdExtendHandler = defineHandler({
  param: { '~standard': type({ documentId: 'string', spaceId: 'string' })['~standard'] },
  response: {
    '~standard': type(type(DocumentSchema).and(type({ 'Extend?': type({}) }))).array()['~standard'],
  },
})

export const postSpacesSpaceIdDocumentsDocumentIdExtendHandler = defineHandler({
  param: { '~standard': type({ documentId: 'string', spaceId: 'string' })['~standard'] },
  json: { '~standard': type({})['~standard'] },
  response: { '~standard': type({ 'Id?': 'string' })['~standard'] },
})

export const getSpacesSpaceIdDocumentsDocumentIdFoldersHandler = defineHandler({
  param: { '~standard': type({ documentId: 'string', spaceId: 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const postSpacesSpaceIdDocumentsDocumentIdMailingHandler = defineHandler({
  param: { '~standard': type({ documentId: 'string', spaceId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'Address?': type({
        'City?': 'string',
        'Complement?': 'string',
        'Country?': 'string',
        'Street?': 'string',
        'ZipCode?': 'string',
      }),
      'Name?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({ 'PageNb?': 'number', 'Price?': 'string' })['~standard'] },
})

export const getSpacesSpaceIdDocumentsDocumentIdMailingpriceHandler = defineHandler({
  param: { '~standard': type({ documentId: 'string', spaceId: 'string' })['~standard'] },
  response: { '~standard': type({ 'PageNb?': 'number', 'Price?': 'string' })['~standard'] },
})

export const getSpacesSpaceIdDocumentsDocumentIdVersionsHandler = defineHandler({
  param: { '~standard': type({ documentId: 'string', spaceId: 'string' })['~standard'] },
  response: { '~standard': type(DocumentSchema).array()['~standard'] },
})

export const postSpacesSpaceIdDocumentsDocumentIdVersionsHandler = defineHandler({
  param: { '~standard': type({ documentId: 'string', spaceId: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'Author?': 'string',
      'Code?': 'string',
      'Comment?': 'string',
      'Date?': 'string',
      'File?': 'File',
      'Title?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'Author?': 'string',
      'Code?': 'string',
      'Comment?': 'string',
      'Date?': 'string',
      'File?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
      'Title?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({ 'Id?': 'string' })['~standard'] },
})

export const getSpacesSpaceIdDocumentsDocumentIdVersionsCurrentHandler = defineHandler({
  param: { '~standard': type({ documentId: 'string', spaceId: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'Author?': 'string',
      'Class?': 'string[]',
      'Code?': 'string',
      'Comment?': 'string',
      'Date?': 'string',
      'Extension?': 'string',
      'Id?': 'string',
      'Title?': 'string',
    })['~standard'],
  },
})

export const getSpacesSpaceIdDocumentsIdAccessHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getSpacesSpaceIdDocumentsIdAccountingHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getSpacesSpaceIdDocumentsIdDownloadHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'Author?': 'string',
      'Class?': 'string[]',
      'Code?': 'string',
      'Comment?': 'string',
      'Date?': 'string',
      'Extension?': 'string',
      'File?': type({ 'Content64Encoded?': 'string' }),
      'Id?': 'string',
      'Title?': 'string',
    })['~standard'],
  },
})

export const getSpacesSpaceIdEmployeesHandler = defineHandler({
  param: { '~standard': type({ spaceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'SSNumber?': 'string',
      'EmployeeNumber?': 'string',
      'WithContractingPartner?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(EmployeeSchema).array()['~standard'] },
})

export const getSpacesSpaceIdEmployeesAllHandler = defineHandler({
  param: { '~standard': type({ spaceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'SSNumber?': 'string',
      'EmployeeNumber?': 'string',
      'WithContractingPartner?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(EmployeeSchema).array()['~standard'] },
})

export const getSpacesSpaceIdEmployersHandler = defineHandler({
  param: { '~standard': type({ spaceId: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'EmployeeNumber?': 'string', 'WithContractingPartner?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': type(EmployeeSchema).array()['~standard'] },
})

export const getSpacesSpaceIdEmployersAllHandler = defineHandler({
  param: { '~standard': type({ spaceId: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'EmployeeNumber?': 'string', 'WithContractingPartner?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': type(EmployeeSchema).array()['~standard'] },
})

export const getSpacesSpaceIdExtendHandler = defineHandler({
  param: { '~standard': type({ spaceId: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'Extend?': type({}),
      'Id?': 'string',
      'ModificationDate?': 'string',
      'Name?': 'string',
      'Type?': "'private' | 'enterprise' | 'company' | 'association'",
    })['~standard'],
  },
})

export const postSpacesSpaceIdExtendHandler = defineHandler({
  param: { '~standard': type({ spaceId: 'string' })['~standard'] },
  json: { '~standard': type({})['~standard'] },
  response: { '~standard': type({ 'Id?': 'string' })['~standard'] },
})

export const getSpacesSpaceIdFoldersHandler = defineHandler({
  param: { '~standard': type({ spaceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'Name?': 'string',
      'Keywords?': 'string',
      'RootFolders?': "'all'",
      'Range?': 'string',
      'Class?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(FolderSchema).array()['~standard'] },
})

export const getSpacesSpaceIdFoldersAllHandler = defineHandler({
  param: { '~standard': type({ spaceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'Name?': 'string',
      'Range?': 'string',
      'Keywords?': 'string',
      'Class?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(FolderSchema).array()['~standard'] },
})

export const deleteSpacesSpaceIdFoldersFolderIdBankStatementsDocumentIdHandler = defineHandler({
  param: {
    '~standard': type({ spaceId: 'string', folderId: 'string', documentId: 'string' })['~standard'],
  },
})

export const patchSpacesSpaceIdFoldersFolderIdBankStatementsDocumentIdHandler = defineHandler({
  param: {
    '~standard': type({ spaceId: 'string', folderId: 'string', documentId: 'string' })['~standard'],
  },
  json: {
    '~standard': type({ 'Balance?': 'number', 'Number?': 'number', 'StatementDate?': 'string' })[
      '~standard'
    ],
  },
})

export const deleteSpacesSpaceIdFoldersFolderIdContractualDocumentsDocumentIdHandler =
  defineHandler({
    param: {
      '~standard': type({ spaceId: 'string', folderId: 'string', documentId: 'string' })[
        '~standard'
      ],
    },
  })

export const patchSpacesSpaceIdFoldersFolderIdContractualDocumentsDocumentIdHandler = defineHandler(
  {
    param: {
      '~standard': type({ spaceId: 'string', folderId: 'string', documentId: 'string' })[
        '~standard'
      ],
    },
    json: {
      '~standard': type({
        'Amount?': 'string',
        'Designation?': 'string',
        'Reference?': 'string',
        'StartDate?': 'string',
        'Type?':
          "'contract' | 'engagement-letter' | 'amendment' | 'purchase-order' | 'delivery-order' | 'quotation' | 'other'",
      })['~standard'],
    },
  },
)

export const deleteSpacesSpaceIdFoldersFolderIdCorporateTaxDeclarationsDocumentIdHandler =
  defineHandler({
    param: {
      '~standard': type({ spaceId: 'string', folderId: 'string', documentId: 'string' })[
        '~standard'
      ],
    },
  })

export const patchSpacesSpaceIdFoldersFolderIdCorporateTaxDeclarationsDocumentIdHandler =
  defineHandler({
    param: {
      '~standard': type({ spaceId: 'string', folderId: 'string', documentId: 'string' })[
        '~standard'
      ],
    },
    json: {
      '~standard': type({
        'Amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'DeclarationDate?': 'string',
        'Order?':
          "'1st advance' | '2nd advance' | '3rd advance' | '4th advance' | 'regularization'",
        'Rate?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'TaxBase?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      })['~standard'],
    },
  })

export const deleteSpacesSpaceIdFoldersFolderIdExpenseProofsDocumentIdHandler = defineHandler({
  param: {
    '~standard': type({ spaceId: 'string', folderId: 'string', documentId: 'string' })['~standard'],
  },
})

export const patchSpacesSpaceIdFoldersFolderIdExpenseProofsDocumentIdHandler = defineHandler({
  param: {
    '~standard': type({ spaceId: 'string', folderId: 'string', documentId: 'string' })['~standard'],
  },
  json: {
    '~standard': type({
      'Account?': "'CAB' | 'IKM' | 'PRK' | 'TXI' | 'VOY' | 'PTT' | 'FHR' | 'DIV' | 'RES'",
      'ArchivalDate?': 'string',
      'BeforeVAT?': 'number',
      'ExpenseDate?': 'string',
      'ExpenseReportId?': 'string',
      'Provider?': 'string',
      'Reason?': 'string',
      'Status?': "'R' | 'V' | 'W'",
      'VAT?': 'number',
    })['~standard'],
  },
})

export const deleteSpacesSpaceIdFoldersFolderIdExpenseReportsDocumentIdHandler = defineHandler({
  param: {
    '~standard': type({ spaceId: 'string', folderId: 'string', documentId: 'string' })['~standard'],
  },
})

export const patchSpacesSpaceIdFoldersFolderIdExpenseReportsDocumentIdHandler = defineHandler({
  param: {
    '~standard': type({ spaceId: 'string', folderId: 'string', documentId: 'string' })['~standard'],
  },
  json: {
    '~standard': type({
      'BeforeVAT?': 'number',
      'ExpenseDate?': 'string',
      'InclVAT?': 'number',
      'ProcessingDate?': 'string',
      'VAT?': 'number',
    })['~standard'],
  },
})

export const deleteSpacesSpaceIdFoldersFolderIdInvoicesDocumentIdHandler = defineHandler({
  param: {
    '~standard': type({ spaceId: 'string', folderId: 'string', documentId: 'string' })['~standard'],
  },
})

export const patchSpacesSpaceIdFoldersFolderIdInvoicesDocumentIdHandler = defineHandler({
  param: {
    '~standard': type({ spaceId: 'string', folderId: 'string', documentId: 'string' })['~standard'],
  },
  json: {
    '~standard': type({
      'BeforeVAT?': 'number',
      'DueDate?': 'string',
      'InclVAT?': 'number',
      'InvoiceDate?': 'string',
      'Number?': 'string',
      'PaymentDate?': 'string',
      'Type?':
        "'commercial-invoice' | 'credit-note' | 'amending-invoice' | 'self-billing' | 'credit-self-billing' | 'down-payment-invoice' | 'informations-invoice'",
      'VAT?': 'number',
    })['~standard'],
  },
})

export const getSpacesSpaceIdFoldersFolderIdNominativeSocialDeclarationsDocumentIdHandler =
  defineHandler({
    param: {
      '~standard': type({ spaceId: 'string', folderId: 'string', documentId: 'string' })[
        '~standard'
      ],
    },
    response: {
      '~standard': type(PayrollSchema).and(type({ 'PayrollId?': 'string' }))['~standard'],
    },
  })

export const deleteSpacesSpaceIdFoldersFolderIdOtherTaxesDocumentIdHandler = defineHandler({
  param: {
    '~standard': type({ spaceId: 'string', folderId: 'string', documentId: 'string' })['~standard'],
  },
})

export const patchSpacesSpaceIdFoldersFolderIdOtherTaxesDocumentIdHandler = defineHandler({
  param: {
    '~standard': type({ spaceId: 'string', folderId: 'string', documentId: 'string' })['~standard'],
  },
  json: {
    '~standard': type({
      'Amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      'DeclarationDate?': 'string',
      'Reference?': 'string',
    })['~standard'],
  },
})

export const deleteSpacesSpaceIdFoldersFolderIdPayrollsDocumentIdHandler = defineHandler({
  param: {
    '~standard': type({ spaceId: 'string', folderId: 'string', documentId: 'string' })['~standard'],
  },
})

export const patchSpacesSpaceIdFoldersFolderIdPayrollsDocumentIdHandler = defineHandler({
  param: {
    '~standard': type({ spaceId: 'string', folderId: 'string', documentId: 'string' })['~standard'],
  },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const postSpacesSpaceIdFoldersFolderIdPayrollsDocumentIdRefreshHandler = defineHandler({
  param: {
    '~standard': type({ spaceId: 'string', folderId: 'string', documentId: 'string' })['~standard'],
  },
  response: { '~standard': type({ 'Id?': 'string' })['~standard'] },
})

export const deleteSpacesSpaceIdFoldersFolderIdPayslipsDocumentIdHandler = defineHandler({
  param: {
    '~standard': type({ spaceId: 'string', folderId: 'string', documentId: 'string' })['~standard'],
  },
})

export const patchSpacesSpaceIdFoldersFolderIdPayslipsDocumentIdHandler = defineHandler({
  param: {
    '~standard': type({ spaceId: 'string', folderId: 'string', documentId: 'string' })['~standard'],
  },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const deleteSpacesSpaceIdFoldersFolderIdSocialContractsDocumentIdHandler = defineHandler({
  param: {
    '~standard': type({ spaceId: 'string', folderId: 'string', documentId: 'string' })['~standard'],
  },
})

export const patchSpacesSpaceIdFoldersFolderIdSocialContractsDocumentIdHandler = defineHandler({
  param: {
    '~standard': type({ spaceId: 'string', folderId: 'string', documentId: 'string' })['~standard'],
  },
  json: {
    '~standard': type({
      'ContractDate?': 'string',
      'ContractDuration?': 'string',
      'ContractualChange?': 'string',
      'Position?': 'string',
      'WageDevelopments?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38),
    })['~standard'],
  },
})

export const deleteSpacesSpaceIdFoldersFolderIdSocialDeclarationsDocumentIdHandler = defineHandler({
  param: {
    '~standard': type({ spaceId: 'string', folderId: 'string', documentId: 'string' })['~standard'],
  },
})

export const patchSpacesSpaceIdFoldersFolderIdSocialDeclarationsDocumentIdHandler = defineHandler({
  param: {
    '~standard': type({ spaceId: 'string', folderId: 'string', documentId: 'string' })['~standard'],
  },
  json: {
    '~standard': type({
      'Amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      'DeclarationDate?': 'string',
    })['~standard'],
  },
})

export const deleteSpacesSpaceIdFoldersFolderIdVatDeclarationsDocumentIdHandler = defineHandler({
  param: {
    '~standard': type({ spaceId: 'string', folderId: 'string', documentId: 'string' })['~standard'],
  },
})

export const patchSpacesSpaceIdFoldersFolderIdVatDeclarationsDocumentIdHandler = defineHandler({
  param: {
    '~standard': type({ spaceId: 'string', folderId: 'string', documentId: 'string' })['~standard'],
  },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getSpacesSpaceIdFoldersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  response: {
    '~standard': type(type(FolderSchema).and(type({ 'Id?': 'string' }))).and(
      type({ 'ModificationDate?': 'string' }),
    )['~standard'],
  },
})

export const patchSpacesSpaceIdFoldersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'About?': 'string',
      'Home?': 'boolean',
      'Keywords?': 'string[]',
      'Level?': "'confidential' | 'regular' | 'public'",
    })['~standard'],
  },
})

export const deleteSpacesSpaceIdFoldersIdAccountingYearHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
})

export const patchSpacesSpaceIdFoldersIdAccountingYearHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getSpacesSpaceIdFoldersIdAccountingsHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'Date?': 'string',
      'FolderDate?': 'string',
      'Title?': 'string',
      'Workbook?': 'string',
      'Class?': 'string',
      'AccountedOn?': 'string',
      'WithFolders?': 'string',
      'Range?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(AccountingSchema).array()['~standard'] },
})

export const getSpacesSpaceIdFoldersIdAccountingsJournalHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'DeliveryDate?': 'string',
      'AccountingDate?': 'string',
      'Number?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Workbook?': 'string',
      'YearMonth?': 'string',
      'Class?': 'string',
      'Code?': 'string',
      'TargetFolderName?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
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
    ).array()['~standard'],
  },
})

export const getSpacesSpaceIdFoldersIdBankHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  response: { '~standard': BankSchema['~standard'] },
})

export const deleteSpacesSpaceIdFoldersIdBankHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
})

export const patchSpacesSpaceIdFoldersIdBankHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'About?': 'string',
      'Comment?': 'string',
      'ContractReference?': 'string',
      'Designation?': 'string',
      'End?': 'string',
      'Home?': 'boolean',
      'Keywords?': 'string[]',
      'Level?': "'confidential' | 'regular' | 'public'",
      'Start?': 'string',
    })['~standard'],
  },
})

export const getSpacesSpaceIdFoldersIdBankStatementsHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'Date?': 'string', 'Number?': 'string', 'Range?': 'string' })['~standard'],
  },
  response: { '~standard': type(BankStatementSchema).array()['~standard'] },
})

export const postSpacesSpaceIdFoldersIdBankStatementsHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'Accounting?': type({
        'AccountedOn?': 'string',
        'Workbook?':
          "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
        'YearMonth?': 'string',
      }),
      'Author?': 'string',
      'Balance?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'Code?': 'string',
      'Comment?': 'string',
      'Date?': 'string',
      'File?': 'File',
      'Number?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'StatementDate?': 'string',
      'Title?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type(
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
    )['~standard'],
  },
  response: { '~standard': type({ 'Id?': 'string' })['~standard'] },
})

export const patchSpacesSpaceIdFoldersIdCollectiveDecisionHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getSpacesSpaceIdFoldersIdCommonFoldersHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  query: { '~standard': type({ 'Name?': 'string', 'Keywords?': 'string' })['~standard'] },
  response: { '~standard': type(FolderSchema).array()['~standard'] },
})

export const postSpacesSpaceIdFoldersIdCommonFoldersHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'About?': 'string',
      'ArchivalDate?': 'string',
      'Home?': 'boolean',
      'Keywords?': 'string[]',
      'Level?': "'confidential' | 'regular' | 'public'",
      'Name?': 'string',
      'Rights?': 'boolean',
    })['~standard'],
  },
  response: { '~standard': type({ 'Id?': 'string' })['~standard'] },
})

export const getSpacesSpaceIdFoldersIdCommonFoldersAllHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  query: { '~standard': type({ 'Name?': 'string', 'Keywords?': 'string' })['~standard'] },
  response: { '~standard': type(FolderSchema).array()['~standard'] },
})

export const getSpacesSpaceIdFoldersIdContractingPartnerHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({ 'Class?': "'CompanyEntity' | 'Person'", 'Id?': 'string', 'Role?': 'string' }),
    ).array()['~standard'],
  },
})

export const getSpacesSpaceIdFoldersIdContractingPartnerSpaceHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({ 'Class?': "'CompanyEntity' | 'Person'", 'Id?': 'string', 'Role?': 'string' }),
    ).array()['~standard'],
  },
})

export const getSpacesSpaceIdFoldersIdContractualDocumentsHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'Date?': 'string',
      'FolderDate?': 'string',
      'Type?':
        "'contract' | 'engagement-letter' | 'amendment' | 'purchase-order' | 'delivery-order' | 'quotation' | 'other'",
      'Range?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(ContractualDocumentSchema).array()['~standard'] },
})

export const postSpacesSpaceIdFoldersIdContractualDocumentsHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  form: {
    '~standard': type({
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
    })['~standard'],
  },
  json: {
    '~standard': type(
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
    )['~standard'],
  },
  response: { '~standard': type({ 'Id?': 'string' })['~standard'] },
})

export const getSpacesSpaceIdFoldersIdContractualRelationshipHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  response: { '~standard': ContractualRelationshipSchema['~standard'] },
})

export const getSpacesSpaceIdFoldersIdCoporateTaxDeclarationsHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  query: { '~standard': type({ 'Date?': 'string', 'Range?': 'string' })['~standard'] },
  response: { '~standard': type(CorporateTaxDeclarationSchema).array()['~standard'] },
})

export const postSpacesSpaceIdFoldersIdCoporateTaxDeclarationsHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'Accounting?': type({
        'AccountedOn?': 'string',
        'Workbook?':
          "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
        'YearMonth?': 'string',
      }),
      'Amount?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'Author?': 'string',
      'Code?': 'string',
      'Comment?': 'string',
      'Date?': 'string',
      'DeclarationDate?': 'string',
      'File?': 'File',
      'Order?': "'1st advance' | '2nd advance' | '3rd advance' | '4th advance' | 'regularization'",
      'Rate?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'TaxBase?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'Title?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type(
      type({
        'Amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'DeclarationDate?': 'string',
        'DocumentId?': 'string',
        'Order?':
          "'1st advance' | '2nd advance' | '3rd advance' | '4th advance' | 'regularization'",
        'Rate?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'TaxBase?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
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
        'TaxBase?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'Title?': 'string',
      }),
    )['~standard'],
  },
  response: { '~standard': type({ 'Id?': 'string' })['~standard'] },
})

export const getSpacesSpaceIdFoldersIdCustomerHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  response: {
    '~standard': type(CustomerSchema).and(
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
    )['~standard'],
  },
})

export const deleteSpacesSpaceIdFoldersIdCustomerHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
})

export const patchSpacesSpaceIdFoldersIdCustomerHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getSpacesSpaceIdFoldersIdDeliveriesJournalHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'DeliveryDate?': 'string',
      'AccountingDate?': 'string',
      'Number?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Class?': 'string',
      'TargetFolderName?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        'Author?': 'string',
        'Class?': 'string',
        'DeleteDate?': 'string',
        'DeliveryDate?': 'string',
        'Id?': 'string',
        'Number?': 'number.integer',
        'TargetFolder?': type({ 'Id?': 'string', 'Name?': 'string' }),
      }),
    ).array()['~standard'],
  },
})

export const getSpacesSpaceIdFoldersIdDocumentsHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'Date?': 'string',
      'Title?': 'string',
      'FolderDate?': 'string',
      'Class?': 'string',
      'Range?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(DocumentSchema).array()['~standard'] },
})

export const postSpacesSpaceIdFoldersIdDocumentsHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  form: {
    '~standard': type({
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
    })['~standard'],
  },
  json: {
    '~standard': type(type({ 'DocumentId?': 'string' })).or(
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
    )['~standard'],
  },
  response: { '~standard': type({ 'Id?': 'string' })['~standard'] },
})

export const patchSpacesSpaceIdFoldersIdDocumentsDocumentIdDetachHandler = defineHandler({
  param: {
    '~standard': type({ id: 'string', spaceId: 'string', documentId: 'string' })['~standard'],
  },
})

export const getSpacesSpaceIdFoldersIdEmployeeHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  response: { '~standard': EmployeeSchema['~standard'] },
})

export const deleteSpacesSpaceIdFoldersIdEmployeeHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
})

export const patchSpacesSpaceIdFoldersIdEmployeeHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getSpacesSpaceIdFoldersIdExpenseProofsHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'Date?': 'string',
      'FolderDate?': 'string',
      'Status?': "'R' | 'W' | 'V'",
      'NoExpenseReport?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'Range?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(ExpenseProofSchema).array()['~standard'] },
})

export const postSpacesSpaceIdFoldersIdExpenseProofsHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'Account?': "'CAB' | 'IKM' | 'PRK' | 'TXI' | 'VOY' | 'PTT' | 'FHR' | 'DIV' | 'RES'",
      'Accounting?': type({
        'AccountedOn?': 'string',
        'Workbook?':
          "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
        'YearMonth?': 'string',
      }),
      'ArchivalDate?': 'string',
      'Author?': 'string',
      'BeforeVAT?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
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
      'VAT?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type(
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
    )['~standard'],
  },
  response: { '~standard': type({ 'Id?': 'string' })['~standard'] },
})

export const getSpacesSpaceIdFoldersIdExpenseReportsHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'Date?': 'string',
      'FolderDate?': 'string',
      'WithExtend?': "'true' | 'false'",
      'Range?': 'string',
      'ProcessingDate?': 'string',
      'ExpenseDate?': 'unknown',
      'SortOrder?': "'asc' | 'desc'",
      'SortName?': "'ExpenseDate' | 'InclVAT' | 'Title'",
    })['~standard'],
  },
  response: { '~standard': type(ExpenseReportSchema).array()['~standard'] },
})

export const postSpacesSpaceIdFoldersIdExpenseReportsHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'Accounting?': type({
        'AccountedOn?': 'string',
        'Workbook?':
          "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
        'YearMonth?': 'string',
      }),
      'Author?': 'string',
      'BeforeVAT?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'Code?': 'string',
      'Comment?': 'string',
      'Date?': 'string',
      'ExpenseDate?': 'string',
      'File?': 'File',
      'InclVAT?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'ProcessingDate?': 'string',
      'Title?': 'string',
      'VAT?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type(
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
    )['~standard'],
  },
  response: { '~standard': type({ 'Id?': 'string' })['~standard'] },
})

export const getSpacesSpaceIdFoldersIdExpenseReportsExpenseReportIdExpenseProofsHandler =
  defineHandler({
    param: {
      '~standard': type({ id: 'string', spaceId: 'string', expenseReportId: 'string' })[
        '~standard'
      ],
    },
    query: {
      '~standard': type({
        'Date?': 'string',
        'Status?': "'R' | 'W' | 'V'",
        'FolderDate?': 'string',
      })['~standard'],
    },
    response: { '~standard': type(ExpenseProofSchema).array()['~standard'] },
  })

export const getSpacesSpaceIdFoldersIdInsuranceHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  response: { '~standard': InsuranceSchema['~standard'] },
})

export const deleteSpacesSpaceIdFoldersIdInsuranceHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
})

export const patchSpacesSpaceIdFoldersIdInsuranceHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getSpacesSpaceIdFoldersIdInvoicesHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'Title?': 'string',
      'Date?': 'string',
      'Number?': 'string',
      'InclVAT?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'BeforeVAT?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'DueDate?': 'string',
      'PaymentDate?': 'string',
      'InvoiceDate?': 'string',
      'FolderDate?': 'string',
      'AccountedOn?': 'string',
      'WithExtend?': 'string',
      'Extend?': 'string',
      'Range?': 'string',
      'SortOrder?': "'asc' | 'desc'",
      'SortName?':
        "'DueDate' | 'PaymentDate' | 'InvoiceDate' | 'InclVAT' | 'Contracting' | 'Title'",
    })['~standard'],
  },
  response: { '~standard': type(InvoiceSchema).array()['~standard'] },
})

export const postSpacesSpaceIdFoldersIdInvoicesHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'Accounting?': type({
        'AccountedOn?': 'string',
        'Workbook?':
          "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
        'YearMonth?': 'string',
      }),
      'Author?': 'string',
      'BeforeVAT?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'Code?': 'string',
      'Comment?': 'string',
      'Date?': 'string',
      'DueDate?': 'string',
      'File?': 'File',
      'InclVAT?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'InvoiceDate?': 'string',
      'Number?': 'string',
      'PaymentDate?': 'string',
      'Title?': 'string',
      'Type?':
        "'commercial-invoice' | 'credit-note' | 'amending-invoice' | 'self-billing' | 'credit-self-billing' | 'down-payment-invoice' | 'informations-invoice'",
      'VAT?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type(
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
    )['~standard'],
  },
  response: { '~standard': type({ 'Id?': 'string' })['~standard'] },
})

export const getSpacesSpaceIdFoldersIdLegalEntityHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  response: {
    '~standard': type({ 'Class?': "'CompanyEntity' | 'Person'", 'Id?': 'string' })['~standard'],
  },
})

export const getSpacesSpaceIdFoldersIdLoanHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  response: { '~standard': LoanSchema['~standard'] },
})

export const deleteSpacesSpaceIdFoldersIdLoanHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
})

export const patchSpacesSpaceIdFoldersIdLoanHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'About?': 'string',
      'Amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      'Category?':
        "'debt spreading' | 'bank loan' | 'current account' | 'overdraft agreement' | 'leasing' | 'obligation'",
      'Comment?': 'string',
      'Designation?': 'string',
      'DueAmount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      'End?': 'string',
      'Home?': 'boolean',
      'Keywords?': 'string[]',
      'Level?': "'confidential' | 'regular' | 'public'",
      'MonthsNumber?': 'number',
      'Rate?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      'Start?': 'string',
      'TotalCost?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
    })['~standard'],
  },
})

export const getSpacesSpaceIdFoldersIdMessagesHandler = defineHandler({
  param: { '~standard': type({ spaceId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'Text?': 'string', 'Range?': 'string', 'MessageDate?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': type(MessageSchema).array()['~standard'] },
})

export const postSpacesSpaceIdFoldersIdMessagesHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'Level?': "'confidential' | 'regular'",
      'MessageDate?': 'string',
      'Notify?': type({ 'How?': "'std' | 'mail' | 'sms'", 'MemberIds?': 'string[]' }),
      'Text?': 'string',
    })['~standard'],
  },
})

export const getSpacesSpaceIdFoldersIdMessagesMessageIdHandler = defineHandler({
  param: {
    '~standard': type({ id: 'string', spaceId: 'string', messageId: 'string' })['~standard'],
  },
  response: {
    '~standard': type(type(MessageSchema).and(type({ 'Id?': 'string' }))).and(
      type({ 'ModificationDate?': 'string' }),
    )['~standard'],
  },
})

export const patchSpacesSpaceIdFoldersIdMessagesMessageIdHandler = defineHandler({
  param: {
    '~standard': type({ id: 'string', spaceId: 'string', messageId: 'string' })['~standard'],
  },
  json: {
    '~standard': type({
      'Level?': "'confidential' | 'regular'",
      'MessageDate?': 'string',
      'Notify?': type({ 'How?': "'std' | 'mail' | 'sms'", 'MemberIds?': 'string[]' }),
      'Text?': 'string',
    })['~standard'],
  },
})

export const getSpacesSpaceIdFoldersIdNominativeSocialDeclarationsHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  query: { '~standard': type({ 'Date?': 'string', 'Range?': 'string' })['~standard'] },
  response: {
    '~standard': type(type(PayrollSchema).and(type({ 'PayrollId?': 'string' }))).array()[
      '~standard'
    ],
  },
})

export const getSpacesSpaceIdFoldersIdOtherTaxesHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  query: { '~standard': type({ 'Date?': 'string', 'Range?': 'string' })['~standard'] },
  response: { '~standard': type(OtherTaxSchema).array()['~standard'] },
})

export const postSpacesSpaceIdFoldersIdOtherTaxesHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'Accounting?': type({
        'AccountedOn?': 'string',
        'Workbook?':
          "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
        'YearMonth?': 'string',
      }),
      'Amount?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'Author?': 'string',
      'Code?': 'string',
      'Comment?': 'string',
      'Date?': 'string',
      'DeclarationDate?': 'string',
      'File?': 'File',
      'Reference?': 'string',
      'Title?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type(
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
    )['~standard'],
  },
  response: { '~standard': type({ 'Id?': 'string' })['~standard'] },
})

export const getSpacesSpaceIdFoldersIdPasswordsHandler = defineHandler({
  param: { '~standard': type({ spaceId: 'string', id: 'string' })['~standard'] },
  response: {
    '~standard': type(type(PasswordSchema).and(type({ 'Id?': 'string' }))).array()['~standard'],
  },
})

export const postSpacesSpaceIdFoldersIdPasswordsHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'Comment?': 'string',
      'Designation?': 'string',
      'Ident?': 'string',
      'Link?': 'string',
      'Password?': 'string',
    })['~standard'],
  },
})

export const getSpacesSpaceIdFoldersIdPasswordsPasswordIdHandler = defineHandler({
  param: {
    '~standard': type({ id: 'string', spaceId: 'string', passwordId: 'string' })['~standard'],
  },
  response: { '~standard': type(PasswordSchema).and(type({ 'Id?': 'string' }))['~standard'] },
})

export const deleteSpacesSpaceIdFoldersIdPasswordsPasswordIdHandler = defineHandler({
  param: {
    '~standard': type({ id: 'string', spaceId: 'string', passwordId: 'string' })['~standard'],
  },
})

export const patchSpacesSpaceIdFoldersIdPasswordsPasswordIdHandler = defineHandler({
  param: {
    '~standard': type({ id: 'string', spaceId: 'string', passwordId: 'string' })['~standard'],
  },
  json: {
    '~standard': type({
      'Comment?': 'string',
      'Designation?': 'string',
      'Ident?': 'string',
      'Link?': 'string',
      'Password?': 'string',
    })['~standard'],
  },
})

export const getSpacesSpaceIdFoldersIdPayrollsHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'Date?': 'string',
      'Begin?': 'string',
      'End?': 'string',
      'Range?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(PayrollSchema).array()['~standard'] },
})

export const postSpacesSpaceIdFoldersIdPayrollsHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  form: {
    '~standard': type({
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
      'EmployeeContributions?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'EmployerContributions?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'End?': 'string',
      'File?': 'File',
      'NetAmount?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'Title?': 'string',
      'TotalGrossAmount?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
    })['~standard'],
  },
  json: {
    '~standard': type(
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
        'NetAmount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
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
        'NetAmount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'Title?': 'string',
        'TotalGrossAmount?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
      }),
    )['~standard'],
  },
  response: { '~standard': type({ 'Id?': 'string' })['~standard'] },
})

export const postSpacesSpaceIdFoldersIdPayrollsPayrollIdNominativeSocialDeclarationHandler =
  defineHandler({
    param: {
      '~standard': type({ id: 'string', spaceId: 'string', payrollId: 'string' })['~standard'],
    },
    form: {
      '~standard': type({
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
      })['~standard'],
    },
    json: {
      '~standard': type(type({ 'DocumentId?': 'string' })).or(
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
      )['~standard'],
    },
    response: { '~standard': type({ 'Id?': 'string' })['~standard'] },
  })

export const deleteSpacesSpaceIdFoldersIdPayrollsPayrollIdNominativeSocialDeclarationHandler =
  defineHandler({
    param: {
      '~standard': type({ id: 'string', spaceId: 'string', payrollId: 'string' })['~standard'],
    },
  })

export const getSpacesSpaceIdFoldersIdPayslipsHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  query: { '~standard': type({ 'Date?': 'string', 'Range?': 'string' })['~standard'] },
  response: { '~standard': type(PaySlipSchema).array()['~standard'] },
})

export const postSpacesSpaceIdFoldersIdPayslipsHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  form: {
    '~standard': type({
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
      'EmployeeContributions?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'EmployerContributions?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'End?': 'string',
      'File?': 'File',
      'FixedGrossAmount?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'NetAmount?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'Title?': 'string',
      'TotalGrossAmount?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'Vacation?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'VariableGrossAmount?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
    })['~standard'],
  },
  json: {
    '~standard': type(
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
        'NetAmount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'TotalGrossAmount?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'Vacation?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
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
        'NetAmount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'Title?': 'string',
        'TotalGrossAmount?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'Vacation?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'VariableGrossAmount?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
      }),
    )['~standard'],
  },
  response: { '~standard': type({ 'Id?': 'string' })['~standard'] },
})

export const deleteSpacesSpaceIdFoldersIdPortfolioPortfolioIdHandler = defineHandler({
  param: {
    '~standard': type({ id: 'string', spaceId: 'string', portfolioId: 'string' })['~standard'],
  },
})

export const deleteSpacesSpaceIdFoldersIdProfessionalVehicleHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
})

export const patchSpacesSpaceIdFoldersIdProfessionalVehicleHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getSpacesSpaceIdFoldersIdProviderHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  response: { '~standard': ProviderSchema['~standard'] },
})

export const deleteSpacesSpaceIdFoldersIdProviderHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
})

export const patchSpacesSpaceIdFoldersIdProviderHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'About?': 'string',
      'Comment?': 'string',
      'Designation?': 'string',
      'End?': 'string',
      'Home?': 'boolean',
      'Keywords?': 'string[]',
      'Level?': "'confidential' | 'regular' | 'public'",
      'ProviderNumber?': 'string',
      'Start?': 'string',
    })['~standard'],
  },
})

export const getSpacesSpaceIdFoldersIdRequiredDocumentsHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({
        'Comment?': 'string',
        'Date?': 'string',
        'DocIds?': 'string[]',
        'Id?': 'string',
        'Name?': 'string',
        'Status?': "'waiting' | 'validated' | 'ended'",
      }),
    ).array()['~standard'],
  },
})

export const postSpacesSpaceIdFoldersIdRequiredDocumentsRequireddocumentidHandler = defineHandler({
  param: {
    '~standard': type({ id: 'string', spaceId: 'string', requireddocumentid: 'string' })[
      '~standard'
    ],
  },
  form: { '~standard': type({ 'File?': 'File', 'Name?': 'string' })['~standard'] },
  json: {
    '~standard': type({ 'File?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }) })[
      '~standard'
    ],
  },
  response: { '~standard': type({ 'Id?': 'string' })['~standard'] },
})

export const patchSpacesSpaceIdFoldersIdRequiredDocumentsRequireddocumentidHandler = defineHandler({
  param: {
    '~standard': type({ id: 'string', spaceId: 'string', requireddocumentid: 'string' })[
      '~standard'
    ],
  },
  json: { '~standard': type({ 'Status?': "'waiting' | 'ended' | 'validated'" })['~standard'] },
})

export const deleteSpacesSpaceIdFoldersIdRequiredDocumentsRequireddocumentidDocumentsDocumentIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        id: 'string',
        spaceId: 'string',
        requireddocumentid: 'string',
        documentId: 'string',
      })['~standard'],
    },
  })

export const getSpacesSpaceIdFoldersIdSectionsHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  response: {
    '~standard': type(type(SectionSchema).and(type({ 'Type?': 'string' }))).array()['~standard'],
  },
})

export const getSpacesSpaceIdFoldersIdSocialContractsHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  query: { '~standard': type({ 'Date?': 'string', 'Range?': 'string' })['~standard'] },
  response: { '~standard': type(SocialContractSchema).array()['~standard'] },
})

export const postSpacesSpaceIdFoldersIdSocialContractsHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  form: {
    '~standard': type({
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
      'WageDevelopments?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
    })['~standard'],
  },
  json: {
    '~standard': type(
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
    )['~standard'],
  },
  response: { '~standard': type({ 'Id?': 'string' })['~standard'] },
})

export const getSpacesSpaceIdFoldersIdSocialDeclarationsHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  query: { '~standard': type({ 'Date?': 'string', 'Range?': 'string' })['~standard'] },
  response: { '~standard': type(SocialDeclarationSchema).array()['~standard'] },
})

export const postSpacesSpaceIdFoldersIdSocialDeclarationsHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'Accounting?': type({
        'AccountedOn?': 'string',
        'Workbook?':
          "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
        'YearMonth?': 'string',
      }),
      'Amount?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'Author?': 'string',
      'Code?': 'string',
      'Comment?': 'string',
      'Date?': 'string',
      'DeclarationDate?': 'string',
      'File?': 'File',
      'Title?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type(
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
    )['~standard'],
  },
  response: { '~standard': type({ 'Id?': 'string' })['~standard'] },
})

export const getSpacesSpaceIdFoldersIdSocialRegimesHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  response: { '~standard': SocialRegimeSchema['~standard'] },
})

export const deleteSpacesSpaceIdFoldersIdSocialRegimesHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
})

export const patchSpacesSpaceIdFoldersIdSocialRegimesHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getSpacesSpaceIdFoldersIdSumInvoicesHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'Number?': 'string',
      'InclVat?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'BeforeVAT?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'DueDate?': 'string',
      'PaymentDate?': 'string',
      'InvoiceDate?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({ 'BeforeVAT?': 'number', 'InclVAT?': 'number', 'VAT?': 'number' })[
      '~standard'
    ],
  },
})

export const deleteSpacesSpaceIdFoldersIdTaxContractHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
})

export const patchSpacesSpaceIdFoldersIdTaxContractHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'About?': 'string',
      'ArchivalDate?': 'string',
      'Comment?': 'string',
      'Designation?': 'string',
      'End?': 'string',
      'Home?': 'boolean',
      'Keywords?': 'string[]',
      'Level?': "'confidential' | 'regular' | 'public'",
      'Start?': 'string',
    })['~standard'],
  },
})

export const getSpacesSpaceIdFoldersIdVatDeclarationsHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  query: { '~standard': type({ 'Date?': 'string', 'Range?': 'string' })['~standard'] },
  response: { '~standard': type(VATDeclarationSchema).array()['~standard'] },
})

export const postSpacesSpaceIdFoldersIdVatDeclarationsHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'Accounting?': type({
        'AccountedOn?': 'string',
        'Workbook?':
          "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
        'YearMonth?': 'string',
      }),
      'Author?': 'string',
      'Begin?': 'string',
      'Code?': 'string',
      'CollectedVAT?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'Comment?': 'string',
      'CreditVAT?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'Date?': 'string',
      'DeductibleVAT?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'End?': 'string',
      'ExemptTurnover?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'File?': 'File',
      'Number?': 'string',
      'PayableVAT?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'TaxableTurnover?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'Title?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type(
      type({
        'Begin?': 'string',
        'CollectedVAT?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'CreditVAT?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'DeductibleVAT?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'DocumentId?': 'string',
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
        'CreditVAT?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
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
        'PayableVAT?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'TaxableTurnover?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'Title?': 'string',
      }),
    )['~standard'],
  },
  response: { '~standard': type({ 'Id?': 'string' })['~standard'] },
})

export const getSpacesSpaceIdFoldersIdDocumentClassHandler = defineHandler({
  param: {
    '~standard': type({ id: 'string', spaceId: 'string', documentClass: 'string' })['~standard'],
  },
  response: { '~standard': type(DocumentSchema).array()['~standard'] },
})

export const postSpacesSpaceIdFoldersIdDocumentClassHandler = defineHandler({
  param: {
    '~standard': type({ id: 'string', spaceId: 'string', documentClass: 'string' })['~standard'],
  },
  form: {
    '~standard': type({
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
    })['~standard'],
  },
  json: {
    '~standard': type(type({ 'DocumentId?': 'string' })).or(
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
    )['~standard'],
  },
  response: { '~standard': type({ 'Id?': 'string' })['~standard'] },
})

export const deleteSpacesSpaceIdFoldersIdDocumentClassHandler = defineHandler({
  param: {
    '~standard': type({ spaceId: 'string', id: 'string', documentClass: 'string' })['~standard'],
  },
})

export const getSpacesSpaceIdLegalEntitiesIdBanksHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  response: { '~standard': type(BankSchema).array()['~standard'] },
})

export const postSpacesSpaceIdLegalEntitiesIdBanksHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'About?': 'string',
      'Comment?': 'string',
      'ContractReference?': 'string',
      'Designation?': 'string',
      'End?': 'string',
      'Home?': 'boolean',
      'Keywords?': 'string[]',
      'Level?': "'confidential' | 'regular' | 'public'",
      'Start?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({ 'Id?': 'string' })['~standard'] },
})

export const getSpacesSpaceIdLegalEntitiesIdBanksAllHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  response: { '~standard': type(BankSchema).array()['~standard'] },
})

export const getSpacesSpaceIdLegalEntitiesIdContractsHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  response: { '~standard': type(ContractSchema).array()['~standard'] },
})

export const getSpacesSpaceIdLegalEntitiesIdContractualRelationshipsHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  response: { '~standard': type(ContractualRelationshipSchema).array()['~standard'] },
})

export const getSpacesSpaceIdLegalEntitiesIdContractualRelationshipsAllHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  response: { '~standard': type(ContractualRelationshipSchema).array()['~standard'] },
})

export const getSpacesSpaceIdLegalEntitiesIdCustomersHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  response: { '~standard': type(CustomerSchema).array()['~standard'] },
})

export const postSpacesSpaceIdLegalEntitiesIdCustomersHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': type({ 'Id?': 'string' })['~standard'] },
})

export const getSpacesSpaceIdLegalEntitiesIdCustomersAllHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  response: { '~standard': type(CustomerSchema).array()['~standard'] },
})

export const getSpacesSpaceIdLegalEntitiesIdInsurancesHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  response: { '~standard': type(InsuranceSchema).array()['~standard'] },
})

export const postSpacesSpaceIdLegalEntitiesIdInsurancesHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': type({ 'Id?': 'string' })['~standard'] },
})

export const getSpacesSpaceIdLegalEntitiesIdInsurancesAllHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  response: { '~standard': type(InsuranceSchema).array()['~standard'] },
})

export const getSpacesSpaceIdLegalEntitiesIdLoansHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  response: { '~standard': type(LoanSchema).array()['~standard'] },
})

export const postSpacesSpaceIdLegalEntitiesIdLoansHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'About?': 'string',
      'Amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      'Category?':
        "'debt spreading' | 'bank loan' | 'current account' | 'overdraft agreement' | 'leasing' | 'obligation'",
      'Comment?': 'string',
      'Designation?': 'string',
      'DueAmount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      'End?': 'string',
      'Home?': 'boolean',
      'Keywords?': 'string[]',
      'Level?': "'confidential' | 'regular' | 'public'",
      'MonthsNumber?': 'number',
      'Rate?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      'Start?': 'string',
      'TotalCost?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
    })['~standard'],
  },
  response: { '~standard': type({ 'Id?': 'string' })['~standard'] },
})

export const getSpacesSpaceIdLegalEntitiesIdLoansAllHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  response: { '~standard': type(LoanSchema).array()['~standard'] },
})

export const getSpacesSpaceIdLegalEntitiesIdProvidersHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  response: { '~standard': type(ProviderSchema).array()['~standard'] },
})

export const postSpacesSpaceIdLegalEntitiesIdProvidersHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'About?': 'string',
      'Comment?': 'string',
      'Designation?': 'string',
      'End?': 'string',
      'Home?': 'boolean',
      'Keywords?': 'string[]',
      'Level?': "'confidential' | 'regular' | 'public'",
      'ProviderNumber?': 'string',
      'Start?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({ 'Id?': 'string' })['~standard'] },
})

export const getSpacesSpaceIdLegalEntitiesIdProvidersAllHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  response: { '~standard': type(ProviderSchema).array()['~standard'] },
})

export const getSpacesSpaceIdLegalEntitiesIdSocialRegimesHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  response: { '~standard': type(SocialRegimeSchema).array()['~standard'] },
})

export const postSpacesSpaceIdLegalEntitiesIdSocialRegimesHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': type({ 'Id?': 'string' })['~standard'] },
})

export const getSpacesSpaceIdLegalEntitiesIdSocialRegimesAllHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  response: { '~standard': type(SocialRegimeSchema).array()['~standard'] },
})

export const getSpacesSpaceIdLoansHandler = defineHandler({
  param: { '~standard': type({ spaceId: 'string' })['~standard'] },
  response: { '~standard': type(LoanSchema).array()['~standard'] },
})

export const getSpacesSpaceIdLoansAllHandler = defineHandler({
  param: { '~standard': type({ spaceId: 'string' })['~standard'] },
  response: { '~standard': type(LoanSchema).array()['~standard'] },
})

export const postSpacesSpaceIdPersonsIdCallForDocumentHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  json: { '~standard': CallForDocumentSchema['~standard'] },
  response: { '~standard': type({ 'Id?': 'string' })['~standard'] },
})

export const patchSpacesSpaceIdPersonsIdCallForDocumentHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  json: { '~standard': ModifyCollectSchema['~standard'] },
})

export const getSpacesSpaceIdPersonsIdEmployeesHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  response: { '~standard': type(EmployeeSchema).array()['~standard'] },
})

export const postSpacesSpaceIdPersonsIdEmployeesHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': type({ 'Id?': 'string' })['~standard'] },
})

export const getSpacesSpaceIdPersonsIdEmployeesAllHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  response: { '~standard': type(EmployeeSchema).array()['~standard'] },
})

export const getSpacesSpaceIdPersonsIdExchangeHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  response: {
    '~standard': type(type(FolderSchema).and(type({ 'Id?': 'string' }))).and(
      type({ 'ModificationDate?': 'string' }),
    )['~standard'],
  },
})

export const getSpacesSpaceIdPersonsIdFollowUpsHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  response: { '~standard': FollowUpSchema['~standard'] },
})

export const postSpacesSpaceIdPersonsIdGuestInSpaceHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  json: { '~standard': GuestInSpaceSchema['~standard'] },
})

export const deleteSpacesSpaceIdPersonsIdGuestInSpaceHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
})

export const patchSpacesSpaceIdPersonsIdGuestInSpaceHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  json: { '~standard': ModifyInvitationSchema['~standard'] },
})

export const getSpacesSpaceIdPersonsIdInvitationHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
})

export const postSpacesSpaceIdPersonsIdInvitationHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'ClientManagement?': "'no' | 'manager' | 'adn'",
      'EmployeeAccess?': 'boolean',
      'Folders?': type(type({ 'Id?': 'string', 'Right?': "'read' | 'write'" })).array(),
      'GroupIds?': 'string[]',
      'IsAdmin?': 'boolean',
      'Player?': "'guest' | 'owner' | 'manager' | 'assistant' | 'collaborator'",
      'PlayerEnd?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({ 'Id?': 'string' })['~standard'] },
})

export const deleteSpacesSpaceIdPersonsIdInvitationHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
})

export const patchSpacesSpaceIdPersonsIdInvitationHandler = defineHandler({
  param: { '~standard': type({ id: 'string', spaceId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'ClientManagement?': "'no' | 'manager' | 'adn'",
      'EmployeeAccess?': 'boolean',
      'Folders?': type(type({ 'Id?': 'string', 'Right?': "'read' | 'write'" })).array(),
      'GroupIds?': 'string[]',
      'IsAdmin?': 'boolean',
      'Player?': "'guest' | 'owner' | 'manager' | 'assistant' | 'collaborator'",
      'PlayerEnd?': 'string',
    })['~standard'],
  },
})

export const postSpacesSpaceIdPersonsIdInvitationInvitationIdSendHandler = defineHandler({
  param: {
    '~standard': type({ id: 'string', invitationId: 'string', spaceId: 'string' })['~standard'],
  },
  json: {
    '~standard': type({
      'Contact?': 'string',
      'Message?': 'string',
      'Signature?': 'string',
      'Subject?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({ 'Id?': 'string' })['~standard'] },
})

export const getSpacesSpaceIdPersonsMemberIdFoldersIdHandler = defineHandler({
  param: {
    '~standard': type({ id: 'string', spaceId: 'string', memberId: 'string' })['~standard'],
  },
  response: { '~standard': type(AccessSchema).and(FolderSchema)['~standard'] },
})

export const patchSpacesSpaceIdPersonsMemberIdFoldersIdHandler = defineHandler({
  param: {
    '~standard': type({ id: 'string', spaceId: 'string', memberId: 'string' })['~standard'],
  },
  json: {
    '~standard': type(type({ 'Right?': "'write' | 'read' | 'none'" })).and(
      type({
        'About?': 'string',
        'Home?': 'boolean',
        'Keywords?': 'string[]',
        'Level?': "'confidential' | 'regular' | 'public'",
      }),
    )['~standard'],
  },
})

export const getSpacesSpaceIdProvidersHandler = defineHandler({
  param: { '~standard': type({ spaceId: 'string' })['~standard'] },
  query: { '~standard': type({ 'WithContractingPartner?': 'string' })['~standard'] },
  response: { '~standard': type(ProviderSchema).array()['~standard'] },
})

export const getSpacesSpaceIdProvidersAllHandler = defineHandler({
  param: { '~standard': type({ spaceId: 'string' })['~standard'] },
  query: { '~standard': type({ 'WithContractingPartner?': 'string' })['~standard'] },
  response: { '~standard': type(ProviderSchema).array()['~standard'] },
})

export const getSpacesSpaceIdSearchHandler = defineHandler({
  param: { '~standard': type({ spaceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'Query?': 'string',
      'Range?': 'string',
      'QueryContext?': type({
        'Class?': "'Folder' | 'Document' | 'Message'",
        'Filters?': type({
          'DocumentClass?': 'string',
          'ExcludedFolders?': type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
          'IncludedFolders?': type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        }),
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getSpacesSpaceIdSocialRegimesHandler = defineHandler({
  param: { '~standard': type({ spaceId: 'string' })['~standard'] },
  query: { '~standard': type({ 'WithContractingPartner?': 'string' })['~standard'] },
  response: { '~standard': type(SocialRegimeSchema).array()['~standard'] },
})

export const getSpacesSpaceIdSocialRegimesAllHandler = defineHandler({
  param: { '~standard': type({ spaceId: 'string' })['~standard'] },
  query: { '~standard': type({ 'WithContractingPartner?': 'string' })['~standard'] },
  response: { '~standard': type(SocialRegimeSchema).array()['~standard'] },
})

export const getSpacesSpaceIdSpacesInvoicingsHandler = defineHandler({
  param: { '~standard': type({ spaceId: 'string' })['~standard'] },
  query: { '~standard': type({ 'Date?': 'string' })['~standard'] },
  response: { '~standard': type(SpacesInvoicingSchema).array()['~standard'] },
})
