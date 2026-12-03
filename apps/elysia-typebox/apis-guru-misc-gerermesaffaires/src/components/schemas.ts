import { t } from 'elysia'

export const AccessSchema = t.Object({
  Id: t.Optional(t.String({ example: 'T45IHFA' })),
  Right: t.Optional(
    t.UnionEnum(['write', 'read', 'none'], { example: 'write', default: undefined }),
  ),
})

export const DocumentSchema = t.Object({
  Author: t.Optional(t.String({ example: 'Antoine Dupond' })),
  Class: t.Optional(t.Array(t.String({ example: ['Contract', 'Invoice'] }))),
  Code: t.Optional(t.String({ example: 'COD' })),
  Comment: t.Optional(t.String({ example: 'my document' })),
  Date: t.Optional(t.String({ example: '20161203' })),
  Extension: t.Optional(t.String({ example: 'pdf' })),
  FolderDate: t.Optional(t.String({ example: '20161203020506' })),
  Id: t.Optional(t.String({ example: 'P45IHFA' })),
  Title: t.Optional(t.String({ example: 'Facture décembre' })),
})

export const AccountingSchema = t.Intersect([
  DocumentSchema,
  t.Object({
    Accounting: t.Optional(
      t.Object({
        AccountedOn: t.Optional(t.String({ example: '20181202' })),
        Workbook: t.Optional(
          t.UnionEnum(
            [
              'customer',
              'provider',
              'bank',
              'cashWoucher',
              'fiscal',
              'insurance',
              'social',
              'other',
              'permanent',
            ],
            { example: 'fiscal', default: undefined },
          ),
        ),
        YearMonth: t.Optional(t.String({ example: 201802 })),
      }),
    ),
  }),
])

export const FolderSchema = t.Object({
  About: t.Optional(t.String({ example: '<b> Mon premier dossier </b>' })),
  ArchivalDate: t.Optional(t.String({ example: '20160203' })),
  Class: t.Optional(t.String({ example: 'social' })),
  Home: t.Optional(t.Boolean({ example: 'yes' })),
  Id: t.Optional(t.String({ example: 'T45IHFA' })),
  Keywords: t.Optional(t.Array(t.String(), { example: ['paris', 'comptabilité'] })),
  Level: t.Optional(
    t.UnionEnum(['confidential', 'regular', 'public'], {
      example: 'confidential',
      default: undefined,
    }),
  ),
  ModificationDate: t.Optional(t.String({ example: '20190325125042' })),
  Name: t.Optional(t.String({ example: 'Dupond' })),
  Parent: t.Optional(t.String({ example: 'TIOPHNA' })),
})

export const AccountingYearSchema = t.Intersect([
  FolderSchema,
  t.Object({
    Comment: t.Optional(t.String({ example: 'ogm of the company' })),
    End: t.Optional(t.String({ example: '20181231' })),
    NetIncome: t.Optional(t.Number({ example: 52634.36 })),
    NetPosition: t.Optional(t.Number({ example: 14580.36 })),
    Start: t.Optional(t.String({ example: '20171231' })),
    Tax: t.Optional(t.Number({ example: 45698.36 })),
    TaxableIncome: t.Optional(t.Number({ example: 869523.36 })),
    Turnover: t.Optional(t.Number({ example: 1025.36 })),
  }),
])

export const ContractSchema = t.Intersect([
  FolderSchema,
  t.Object({
    Comment: t.Optional(t.String({ example: 'pieces company' })),
    End: t.Optional(t.String({ example: '20190101' })),
    Start: t.Optional(t.String({ example: '20180630' })),
  }),
])

export const BankSchema = t.Intersect([
  ContractSchema,
  t.Object({
    ContractReference: t.Optional(t.String({ example: '13587449420F' })),
    Designation: t.Optional(t.String({ example: 'banque prêt entreprise' })),
  }),
])

export const BankStatementSchema = t.Intersect([
  DocumentSchema,
  t.Object({
    AccountedOn: t.Optional(t.String({ example: 20201231 })),
    Balance: t.Optional(t.Number({ format: 'number', example: 1352.63 })),
    Number: t.Optional(t.Number({ format: 'string', example: '10015848' })),
    StatementDate: t.Optional(t.String({ example: '20160801' })),
  }),
])

export const BusinessGroupSchema = t.Object({
  Id: t.Optional(t.String({ example: 'P45IHFA' })),
  ModificationDate: t.Optional(t.String({ example: '20190325125042' })),
  Name: t.Optional(t.String({ example: 'Client Durand' })),
})

export const CallForDocumentSchema = t.Object({
  Categories: t.Optional(t.Array(t.String(), { example: ['ID', 'Invoices'] })),
  ClientManagement: t.Optional(t.UnionEnum(['no', 'manager', 'adn'], { default: undefined })),
  Comment: t.Optional(t.String({ example: 'first invitation' })),
  Contact: t.Optional(t.String({ example: 'Dupond' })),
  IsAdmin: t.Optional(t.Boolean({ example: true })),
  Message: t.Optional(
    t.String({ example: "<p> Bienvenue dans l'espace de l'entreprise SOCIETE </p>" }),
  ),
  Player: t.Optional(
    t.UnionEnum(['guest', 'owner', 'manager', 'assistant', 'collaborator'], {
      example: 'guest',
      default: undefined,
    }),
  ),
  PlayerEnd: t.Optional(t.String({ example: '20190601' })),
  Signature: t.Optional(t.String({ example: 'cordialement' })),
  Subject: t.Optional(t.String({ example: 'invitation sur le coffre' })),
})

export const CollectiveDecisionSchema = t.Intersect([
  FolderSchema,
  t.Object({
    Comment: t.Optional(t.String({ example: 'ogm of the company' })),
    Date: t.Optional(t.String({ example: '20180202' })),
    DividendDistributions: t.Optional(t.Number({ example: 1025.36 })),
    DividendDistributionsDate: t.Optional(t.String({ example: '20180203' })),
    Event: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { example: 'EGM', default: undefined },
      ),
    ),
  }),
])

export const LegalEntitySchema = t.Object({
  ArchivalDate: t.Optional(t.String({ example: '20160203' })),
  Comment: t.Optional(t.String({ example: 'my brother' })),
  Id: t.Optional(t.String({ example: 'T45IHFA' })),
  ModificationDate: t.Optional(t.String({ example: '20190325125042' })),
  Name: t.Optional(t.String({ example: 'Dupond' })),
})

export const CompanyEntitySchema = t.Intersect([
  LegalEntitySchema,
  t.Object({
    ApeCode: t.Optional(t.String({ example: '420F' })),
    LegalName: t.Optional(t.String({ example: 'Mon entreprise Dupond' })),
    LegalStatut: t.Optional(t.String({ example: 'SAS' })),
    RegistrationNumber: t.Optional(t.String({ example: '236542158' })),
    Type: t.Optional(t.String({ example: 'EPT' })),
    VatNumber: t.Optional(t.String({ example: '46546847864' })),
  }),
])

export const ContractualRelationshipSchema = t.Intersect([
  ContractSchema,
  t.Object({
    ContractReference: t.Optional(t.String({ example: '13587449420F' })),
    Designation: t.Optional(t.String({ example: 'autre contrat' })),
  }),
])

export const ContractualDocumentSchema = t.Intersect([
  DocumentSchema,
  t.Object({
    Amount: t.Optional(t.String({ example: '1001.36' })),
    Designation: t.Optional(t.String({ example: 'contrat client' })),
    Reference: t.Optional(t.String({ example: '151465AFHIA' })),
    StartDate: t.Optional(t.String({ example: '20181128' })),
    Type: t.Optional(
      t.UnionEnum(
        [
          'contract',
          'engagement-letter',
          'amendment',
          'purchase-order',
          'delivery-order',
          'quotation',
          'other',
        ],
        { example: 'quotation', default: undefined },
      ),
    ),
  }),
])

export const CorporateTaxDeclarationSchema = t.Intersect([
  DocumentSchema,
  t.Object({
    Amount: t.Optional(t.Number({ format: 'float', example: 132.63 })),
    DeclarationDate: t.Optional(t.String({ example: '20160801' })),
    Order: t.Optional(
      t.UnionEnum(['1st advance', '2nd advance', '3rd advance', '4th advance', 'regularization'], {
        example: '1st advance',
        default: undefined,
      }),
    ),
    Rate: t.Optional(t.Number({ format: 'float', example: 10.63 })),
    TaxBase: t.Optional(t.Number({ format: 'float', example: 123.36 })),
  }),
])

export const CustomerSchema = t.Intersect([
  ContractSchema,
  t.Object({
    CustomerNumber: t.Optional(t.String({ example: '13587449420F' })),
    Designation: t.Optional(t.String({ example: 'client pièces détachées' })),
  }),
])

export const EmployeeSchema = t.Intersect([
  ContractSchema,
  t.Object({
    ContractType: t.Optional(t.String({ example: '01' })),
    EmployeeNumber: t.Optional(t.String({ example: '13587FAZCD420F' })),
    Function: t.Optional(t.String({ example: 'commercial' })),
    PostalMail: t.Optional(t.Boolean({ example: true })),
    SSNumber: t.Optional(t.String({ example: '1542012365985215' })),
  }),
])

export const EmployerSchema = t.Intersect([
  ContractSchema,
  t.Object({
    EmployeeNumber: t.Optional(t.String({ example: '13587FAZCD420F' })),
    Function: t.Optional(t.String({ example: 'commercial' })),
    SSNumber: t.Optional(t.String({ example: '1542012365985215' })),
  }),
])

export const ExchangeSchema = FolderSchema

export const ExpenseProofSchema = t.Intersect([
  DocumentSchema,
  t.Object({
    Account: t.Optional(
      t.UnionEnum(['CAB', 'IKM', 'PRK', 'TXI', 'VOY', 'PTT', 'FHR', 'DIV', 'RES'], {
        example: 'CAB',
        default: undefined,
      }),
    ),
    ArchivalDate: t.Optional(t.String({ example: 20211231 })),
    ExpenseDate: t.Optional(t.String({ example: '20200202' })),
    InclVAT: t.Optional(t.Number({ example: 1000 })),
    Provider: t.Optional(t.String({ example: 'G7' })),
    Reason: t.Optional(t.String({ example: 'taxi' })),
    Status: t.Optional(t.UnionEnum(['R', 'V', 'W'], { example: 'R', default: undefined })),
    VAT: t.Optional(t.Number({ example: 19.5 })),
  }),
])

export const ExpenseReportSchema = t.Intersect([
  DocumentSchema,
  t.Object({
    BeforeVAT: t.Optional(t.Number({ example: 1000 })),
    ExpenseDate: t.Optional(t.String({ example: '20200202' })),
    InclVAT: t.Optional(t.Number({ example: 1200 })),
    ProcessingDate: t.Optional(t.String({ example: '20200203' })),
    VAT: t.Optional(t.Number({ example: 19.5 })),
  }),
])

export const FollowUpSchema = t.Intersect([
  FolderSchema,
  t.Object({
    ClientManagement: t.Optional(t.UnionEnum(['manager', 'adn', 'null'], { default: undefined })),
    Invitation: t.Optional(
      t.Object({
        Comment: t.Optional(t.String({ example: 'salarié invité' })),
        PlayerEnd: t.Optional(t.String({ example: '20190203' })),
        Status: t.Optional(
          t.Union(
            [
              t.Null(),
              t.Literal('on'),
              t.Literal('refused'),
              t.Literal('accepted'),
              t.Literal('finished'),
              t.Literal('expired'),
              t.Literal('waiting for validation'),
            ],
            { example: 'accepted' },
          ),
        ),
      }),
    ),
    Player: t.Optional(
      t.UnionEnum(['guest', 'manager', 'collaborator', 'owner', 'assistant'], {
        example: 'manager',
        default: undefined,
      }),
    ),
  }),
])

export const GroupSchema = t.Object({
  EndDate: t.Optional(t.String({ example: '20160203' })),
  Id: t.Optional(t.String({ example: 'T45IHFA' })),
  Name: t.Optional(t.String({ example: 'RH' })),
})

export const GuestInSpaceSchema = t.Object({
  ClientManagement: t.Optional(t.UnionEnum(['no', 'manager', 'adn'], { default: undefined })),
  Comment: t.Optional(t.String({ example: 'first invitation' })),
  Contact: t.Optional(t.String({ example: 'Dupond' })),
  Folders: t.Optional(
    t.Array(
      t.Object({
        Id: t.Optional(t.String({ example: 'PK8481482' })),
        Right: t.Optional(t.UnionEnum(['read', 'write'], { example: 'read', default: undefined })),
      }),
    ),
  ),
  GroupIds: t.Optional(t.Array(t.String({ example: ['PJFIA84', 'PHAJHFJHA'] }))),
  IsAdmin: t.Optional(t.Boolean({ example: true })),
  MemberId: t.Optional(t.String({ example: 'PAIHIHFA79TFA' })),
  Message: t.Optional(
    t.String({ example: "<p> Bienvenue dans l'espace de l'entreprise SOCIETE </p>" }),
  ),
  Player: t.Optional(
    t.UnionEnum(['guest', 'owner', 'manager', 'assistant', 'collaborator'], {
      example: 'guest',
      default: undefined,
    }),
  ),
  PlayerEnd: t.Optional(t.String({ example: '20190601' })),
  Signature: t.Optional(t.String({ example: 'cordialement' })),
  Subject: t.Optional(t.String({ example: 'invitation sur le coffre' })),
})

export const InsuranceSchema = t.Intersect([
  ContractSchema,
  t.Object({
    CustomerNumber: t.Optional(t.String({ example: '13587449420F' })),
    Designation: t.Optional(t.String({ example: 'assurance civile' })),
    PolicyNumber: t.Optional(t.String({ example: '13587449420F' })),
  }),
])

export const InvitationSchema = t.Object({
  ClientManagement: t.Optional(t.UnionEnum(['no', 'manager', 'adn'], { default: undefined })),
  CodeMethod: t.Optional(
    t.Union([
      t.Object({
        Code: t.Optional(t.String({ example: '1234' })),
        Type: t.Optional(t.Literal('manual')),
      }),
      t.Object({ Month: t.Optional(t.String()), Type: t.Optional(t.Literal('payslip')) }),
      t.Object({ Type: t.Optional(t.Literal('SMS')) }),
    ]),
  ),
  EmployeeAccess: t.Optional(t.Boolean({ example: true })),
  Folders: t.Optional(
    t.Array(
      t.Object({
        Id: t.Optional(t.String({ example: 'PK8481482' })),
        Name: t.Optional(t.String({ example: 'Social' })),
        Right: t.Optional(t.UnionEnum(['read', 'write'], { example: 'read', default: undefined })),
      }),
    ),
  ),
  GroupIds: t.Optional(t.Array(t.String({ example: ['PJFIA84', 'PHAJHFJHA'] }))),
  Groups: t.Optional(
    t.Array(
      t.Object({
        EndDate: t.Optional(t.String({ example: '20230202' })),
        Id: t.Optional(t.String({ example: 'PK8481482' })),
        Name: t.Optional(t.String({ example: 'Mon Groupe' })),
      }),
    ),
  ),
  IsAdmin: t.Optional(t.Boolean({ example: true })),
  LinkMethod: t.Optional(
    t.Object({
      Type: t.Optional(t.UnionEnum(['Postal', 'Email'], { example: 'Postal', default: undefined })),
    }),
  ),
  Player: t.Optional(
    t.UnionEnum(['guest', 'owner', 'manager', 'assistant', 'collaborator'], {
      example: 'guest',
      default: undefined,
    }),
  ),
  PlayerEnd: t.Optional(t.String({ example: '20190601' })),
  Status: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { example: 'accepted', default: undefined },
    ),
  ),
})

export const InvitationPersonSchema = t.Object({
  PersonId: t.Optional(t.String({ example: 'PAIHIHFA79TFA' })),
})

export const InvoiceSchema = t.Intersect([
  DocumentSchema,
  t.Object({
    AccountedOn: t.Optional(t.String({ example: 20201231 })),
    BeforeVAT: t.Optional(t.Number({ example: 1000 })),
    DueDate: t.Optional(t.String({ example: 20190130 })),
    InclVAT: t.Optional(t.Number({ example: 1200 })),
    InvoiceDate: t.Optional(t.String({ example: '20200202' })),
    Number: t.Optional(t.String({ example: '036459879874' })),
    PaymentDate: t.Optional(t.String({ example: 20190131 })),
    Type: t.Optional(
      t.UnionEnum(
        [
          'commercial-invoice',
          'credit-note',
          'amending-invoice',
          'self-billing',
          'credit-self-billing',
          'down-payment-invoice',
          'informations-invoice',
        ],
        { example: 'commercial-invoice', default: undefined },
      ),
    ),
    VAT: t.Optional(t.Number({ example: 19.5 })),
  }),
])

export const LegalSchema = t.Object({
  IdentificationNumber: t.Optional(t.String({ example: '548' })),
  RegistrationDate: t.Optional(t.String({ example: '20190325' })),
  RegistrationNumber: t.Optional(t.String({ example: '123456' })),
  VATNumber: t.Optional(t.String({ example: '123' })),
})

export const LoanSchema = t.Intersect([
  ContractSchema,
  t.Object({
    Amount: t.Optional(t.Number({ format: 'float', example: 1000 })),
    Category: t.Optional(
      t.UnionEnum(
        [
          'debt spreading',
          'bank loan',
          'current account',
          'overdraft agreement',
          'leasing',
          'obligation',
        ],
        { example: 'debt spreading', default: undefined },
      ),
    ),
    Designation: t.Optional(t.String({ example: 'emprunt entreprise' })),
    DueAmount: t.Optional(t.Number({ format: 'float', example: 1000.6 })),
    MonthsNumber: t.Optional(t.Number({ example: 12 })),
    Rate: t.Optional(t.Number({ format: 'float', example: 2.5 })),
    TotalCost: t.Optional(t.Number({ format: 'float', example: 10200 })),
  }),
])

export const MessageSchema = t.Object({
  Author: t.Optional(t.String({ example: 'PKPOFJA7655TFA' })),
  Id: t.Optional(t.String({ example: 'T45IHFA' })),
  Level: t.Optional(
    t.UnionEnum(['confidential', 'regular'], { example: 'confidential', default: undefined }),
  ),
  MessageDate: t.Optional(t.String({ example: '20160203' })),
  ModificationAuthor: t.Optional(t.String({ example: 'P8Y80FAVUV24' })),
  ModificationDate: t.Optional(t.String({ example: '20190325125042' })),
  Text: t.Optional(t.String({ example: '<p> hello world </p>' })),
})

export const ModifyCollectSchema = t.Object({
  Categories: t.Optional(t.Array(t.String({ example: ['ID', 'Invoices'] }))),
  ClientManagement: t.Optional(t.UnionEnum(['no', 'manager', 'adn'], { default: undefined })),
  IsAdmin: t.Optional(t.Boolean({ example: true })),
  Player: t.Optional(
    t.UnionEnum(['guest', 'owner', 'manager', 'assistant', 'collaborator'], {
      example: 'guest',
      default: undefined,
    }),
  ),
  PlayerEnd: t.Optional(t.String({ example: '20190601' })),
})

export const ModifyInvitationSchema = t.Object({
  ClientManagement: t.Optional(t.UnionEnum(['no', 'manager', 'adn'], { default: undefined })),
  Folders: t.Optional(
    t.Array(
      t.Object({
        Id: t.Optional(t.String({ example: 'PK8481482' })),
        Right: t.Optional(t.UnionEnum(['read', 'write'], { example: 'read', default: undefined })),
      }),
    ),
  ),
  GroupIds: t.Optional(t.Array(t.String({ example: ['PJFIA84', 'PHAJHFJHA'] }))),
  IsAdmin: t.Optional(t.Boolean({ example: true })),
  Player: t.Optional(
    t.UnionEnum(['guest', 'owner', 'manager', 'assistant', 'collaborator'], {
      example: 'guest',
      default: undefined,
    }),
  ),
  PlayerEnd: t.Optional(t.String({ example: '20190601' })),
})

export const OtherTaxSchema = t.Intersect([
  DocumentSchema,
  t.Object({
    Amount: t.Optional(t.Number({ format: 'float', example: 132.63 })),
    DeclarationDate: t.Optional(t.String({ example: '20160801' })),
    Reference: t.Optional(t.String({ example: 'décla CFE' })),
  }),
])

export const PasswordSchema = t.Object({
  Comment: t.Optional(t.String({ example: 'mon compte google' })),
  Designation: t.Optional(t.String({ example: 'compte google' })),
  Ident: t.Optional(t.String({ example: 'test' })),
  Link: t.Optional(t.String({ example: 'https://www.google.fr' })),
  Password: t.Optional(t.String({ example: 'azerty' })),
})

export const PaySlipSchema = t.Intersect([
  DocumentSchema,
  t.Object({
    Begin: t.Optional(t.String({ example: '20160801' })),
    EmployeeContributions: t.Optional(t.Number({ format: 'float', example: 2000.5 })),
    EmployerContributions: t.Optional(t.Number({ format: 'float', example: 400.5 })),
    End: t.Optional(t.String({ example: '20160831' })),
    FixedGrossAmount: t.Optional(t.Number({ format: 'float', example: 1352.63 })),
    NetAmount: t.Optional(t.Number({ format: 'float', example: 1005.63 })),
    TotalGrossAmount: t.Optional(t.Number({ format: 'float', example: 1548.63 })),
    Vacation: t.Optional(t.Number({ format: 'float', example: 20.5 })),
    VariableGrossAmount: t.Optional(t.Number({ format: 'float', example: 132.63 })),
  }),
])

export const PayrollSchema = t.Intersect([
  DocumentSchema,
  t.Object({
    Begin: t.Optional(t.String({ example: '20160801' })),
    EmployeeContributions: t.Optional(t.Number({ format: 'float', example: 1352.63 })),
    EmployerContributions: t.Optional(t.Number({ format: 'float', example: 132.63 })),
    End: t.Optional(t.String({ example: '20160831' })),
    NetAmount: t.Optional(t.Number({ format: 'float', example: 1005.63 })),
    TotalGrossAmount: t.Optional(t.Number({ format: 'float', example: 1548.63 })),
  }),
])

export const PersonSchema = t.Intersect([
  LegalEntitySchema,
  t.Object({
    Address: t.Optional(
      t.Object({
        City: t.Optional(t.String({ example: 'Paris' })),
        Complement: t.Optional(t.String({ example: 'batiment A' })),
        Country: t.Optional(t.String({ example: 'France' })),
        Street: t.Optional(t.String({ example: '2, rue du chateau' })),
        ZipCode: t.Optional(t.String({ example: '75001' })),
      }),
    ),
    Birth: t.Optional(
      t.Object({
        Date: t.Optional(t.Integer({ maximum: 9007199254740991, example: 19671231 })),
        Place: t.Optional(t.String({ example: 'Lille' })),
      }),
    ),
    Email: t.Optional(t.String({ example: 'bertrand@monmail.com' })),
    FirstName: t.Optional(t.String({ example: 'Bertrand' })),
    Function: t.Optional(t.Array(t.String(), { example: ['employee', 'provider'] })),
    MemberId: t.Optional(t.String({ example: 'P1A6FD090A' })),
    Mobile: t.Optional(t.String({ example: '+33606060606' })),
    Sex: t.Optional(t.UnionEnum(['male', 'female'], { example: 'male', default: undefined })),
    Validated: t.Optional(t.UnionEnum(['true', 'false'], { example: 'true', default: undefined })),
  }),
])

export const PortfolioSchema = t.Intersect([
  FolderSchema,
  t.Object({ Designation: t.Optional(t.String({ example: 'My Portfolio' })) }),
])

export const ProfessionalPropertiesSchema = t.Intersect([
  FolderSchema,
  t.Object({
    Comment: t.Optional(t.String({ example: 'Peugeot Lyon' })),
    DateIn: t.Optional(t.String({ example: '20201802' })),
    DateOut: t.Optional(t.String({ example: '20201802' })),
    Designation: t.Optional(t.String({ example: 'peugeot siège' })),
    Value: t.Optional(t.Number({ example: 1500.23 })),
  }),
])

export const ProfessionalVehicleSchema = t.Intersect([
  ProfessionalPropertiesSchema,
  t.Object({
    Brand: t.Optional(t.String({ example: 'Renault' })),
    CompanyTax: t.Optional(t.Boolean({ example: true })),
    Model: t.Optional(t.String({ example: 'Clio' })),
    RegistrationDate: t.Optional(t.String({ example: '20181231' })),
    RegistrationNumber: t.Optional(t.String({ example: 'AA001AA' })),
    Type: t.Optional(t.String({ example: 'car' })),
  }),
])

export const ProviderSchema = t.Intersect([
  ContractSchema,
  t.Object({
    About: t.Optional(t.String({ example: '<b> Mon premier fournisseur </b>' })),
    Designation: t.Optional(t.String({ example: 'fournisseur pièces détachées' })),
    ProviderNumber: t.Optional(t.String({ example: '13587449420F' })),
  }),
])

export const SectionSchema = t.Object({
  Keywords: t.Optional(t.Array(t.String({ example: ['paris', 'comptabilité'] }))),
  Name: t.Optional(t.String({ example: 'Journal' })),
  State: t.Optional(
    t.UnionEnum(['folded', 'unfolded', 'hidden'], { example: 'folded', default: undefined }),
  ),
  Type: t.Optional(
    t.UnionEnum(
      [
        'about',
        'notes',
        'documents',
        'tasks',
        'codes',
        'subfolders',
        'contacts',
        'any other specific type',
      ],
      { example: 'notes', default: undefined },
    ),
  ),
})

export const SessionSchema = t.Object({
  MemberId: t.Optional(t.String({ example: 'PIFIAJHNFA972BUBF' })),
  Scope: t.Optional(t.String({ example: 'collaborator' })),
})

export const SocialContractSchema = t.Intersect([
  DocumentSchema,
  t.Object({
    ContractDate: t.Optional(t.String({ example: '20190202' })),
    ContractDuration: t.Optional(t.String({ example: '6 mois' })),
    ContractualChange: t.Optional(t.String({ example: 'augmentation' })),
    Position: t.Optional(t.String({ example: 'cadre' })),
    WageDevelopments: t.Optional(t.Number({ format: 'float', example: 1548.63 })),
  }),
])

export const SocialDeclarationSchema = t.Intersect([
  DocumentSchema,
  t.Object({
    Amount: t.Optional(t.Number({ format: 'float', example: 132.63 })),
    DeclarationDate: t.Optional(t.String({ example: '20160801' })),
  }),
])

export const SocialRegimeSchema = t.Intersect([
  ContractSchema,
  t.Object({
    About: t.Optional(t.String({ example: '<b> Mon premier fournisseur </b>' })),
    Designation: t.Optional(t.String({ example: 'fournisseur pièces détachées' })),
    Periodicity: t.Optional(
      t.UnionEnum(['monthly', 'quarterly', 'half-yearly', 'annual', 'null'], {
        example: 'monthly',
        default: undefined,
      }),
    ),
    Type: t.Optional(
      t.UnionEnum(['mandatory', 'optional', 'null'], { example: 'mandatory', default: undefined }),
    ),
  }),
])

export const SpaceSchema = t.Object({
  Id: t.Optional(t.String({ example: 'P12345' })),
  Logo: t.Optional(
    t.Object({
      Content64Encoded: t.Optional(t.String({ example: 'PHNUOAFAFOPFAF' })),
      Extension: t.Optional(t.String({ example: 'png' })),
    }),
  ),
  ModificationDate: t.Optional(t.String({ example: '20190325125042' })),
  Name: t.Optional(t.String({ example: 'Mon Entreprise' })),
  Type: t.Optional(
    t.UnionEnum(['private', 'enterprise', 'company', 'association'], {
      example: 'company',
      default: undefined,
    }),
  ),
})

export const SpacesInvoicingSchema = t.Intersect([
  DocumentSchema,
  t.Object({ InvoiceNumber: t.Optional(t.String({ example: 'A123' })) }),
])

export const TaxContractSchema = t.Intersect([
  FolderSchema,
  t.Object({
    Comment: t.Optional(t.String({ example: 'ogm of the company' })),
    Designation: t.Optional(t.String({ example: 'année 2019' })),
    End: t.Optional(t.String({ example: '20181231' })),
    Start: t.Optional(t.String({ example: '20171231' })),
  }),
])

export const TriggerSchema = t.Object({
  Date: t.Optional(t.String()),
  Event: t.Optional(t.UnionEnum(['person', 'collect', 'document'], { default: undefined })),
})

export const VATDeclarationSchema = t.Intersect([
  DocumentSchema,
  t.Object({
    Begin: t.Optional(t.String({ example: '20160801' })),
    CollectedVAT: t.Optional(t.Number({ format: 'float', example: 1548.63 })),
    CreditVAT: t.Optional(t.Number({ format: 'float', example: 400.5 })),
    DeductibleVAT: t.Optional(t.Number({ format: 'float', example: 20.5 })),
    End: t.Optional(t.String({ example: '20160831' })),
    ExemptTurnover: t.Optional(t.Number({ format: 'float', example: 132.63 })),
    Number: t.Optional(t.String({ example: '153126' })),
    PayableVAT: t.Optional(t.Number({ format: 'float', example: 2000.5 })),
    TaxableTurnover: t.Optional(t.Number({ format: 'float', example: 1352.63 })),
  }),
])
