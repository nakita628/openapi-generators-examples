import { t } from 'elysia'
import { LegalSchema, PaySlipSchema } from './schemas'

export const AccountingYearRequestBodySchema = t.Object({
  About: t.Optional(t.String({ example: '<b> Mon premier dossier </b>' })),
  Comment: t.Optional(t.String({ example: 'ogm of the company' })),
  End: t.Optional(t.String({ example: '20181231' })),
  Home: t.Optional(t.Boolean({ example: 'yes' })),
  Keywords: t.Optional(t.Array(t.String(), { example: ['paris', 'comptabilité'] })),
  Level: t.Optional(
    t.UnionEnum(['confidential', 'regular', 'public'], {
      example: 'confidential',
      default: undefined,
    }),
  ),
  NetIncome: t.Optional(t.Number({ example: 52634.36 })),
  NetPosition: t.Optional(t.Number({ example: 14580.36 })),
  Start: t.Optional(t.String({ example: '20180101' })),
  Tax: t.Optional(t.Number({ example: 45698.36 })),
  TaxableIncome: t.Optional(t.Number({ example: 869523.36 })),
  Turnover: t.Optional(t.Number({ example: 1025.36 })),
})

export const BSpaceRequestBodySchema = t.Object({
  Logo: t.Optional(
    t.Object({
      Content64Encoded: t.Optional(t.String({ example: 'NIFHAZFA07GA=' })),
      Name: t.Optional(t.String({ example: 'toto.png' })),
    }),
  ),
  Name: t.Optional(t.String({ example: 'Mon Entreprise' })),
  TemplateSpaceId: t.Optional(t.String({ example: 'PKOJOFOFKAOKF' })),
  Type: t.Optional(
    t.UnionEnum(['enterprise', 'company', 'association'], {
      example: 'company',
      default: undefined,
    }),
  ),
})

export const BankRequestBodySchema = t.Object({
  About: t.Optional(t.String({ example: '<b> Mon premier dossier </b>' })),
  Comment: t.Optional(t.String({ example: 'pieces company' })),
  ContractReference: t.Optional(t.String({ example: '13587449420F' })),
  Designation: t.Optional(t.String({ example: 'client pièces détachées' })),
  End: t.Optional(t.String({ example: '20190101' })),
  Home: t.Optional(t.Boolean({ example: 'yes' })),
  Keywords: t.Optional(t.Array(t.String(), { example: ['paris', 'comptabilité'] })),
  Level: t.Optional(
    t.UnionEnum(['confidential', 'regular', 'public'], {
      example: 'confidential',
      default: undefined,
    }),
  ),
  Start: t.Optional(t.String({ example: '20180630' })),
})

export const BankStatementRequestBodySchema = t.Union([
  t.Object({
    Balance: t.Optional(t.Number({ format: 'number', example: 1352.63 })),
    DocumentId: t.Optional(t.String({ example: 'PBUFBAUBF1531' })),
    Number: t.Optional(t.Number({ format: 'string', example: '10015848' })),
    StatementDate: t.Optional(t.String({ example: '20160801' })),
  }),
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
        YearMonth: t.Optional(t.String({ example: 201902 })),
      }),
    ),
    Author: t.Optional(t.String({ example: 'Antoine Dupond' })),
    Balance: t.Optional(t.Number({ format: 'number', example: 1352.63 })),
    Code: t.Optional(t.String({ example: 'COD' })),
    Comment: t.Optional(t.String({ example: 'my document' })),
    Date: t.Optional(t.String({ example: '20161203' })),
    File: t.Optional(
      t.Object({
        Content64Encoded: t.Optional(t.String({ example: 'gjgjJ9FJA829H9HA18B' })),
        Name: t.Optional(t.String({ example: 'MonDocument.pdf' })),
      }),
    ),
    Number: t.Optional(t.Number({ format: 'string', example: '10015848' })),
    StatementDate: t.Optional(t.String({ example: '20160801' })),
    Title: t.Optional(t.String({ example: 'Facture décembre' })),
  }),
])

export const BusinessGroupRequestBodySchema = t.Object({
  Name: t.Optional(t.String({ example: 'Client Durand' })),
})

export const CollectiveDecisionRequestBodySchema = t.Object({
  About: t.Optional(t.String({ example: '<b> Mon premier dossier </b>' })),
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
      {
        example: 'EGM',
        description:
          "for space type 'company' enums allowed are  'EGM','CGM','OGM','ConstituentAssembly','SolePartner','OtherEvent','Office','ExecutiveCommittee','Consulting','Board','PartnersMeeting' and for space type 'association' enums allowed are 'EGM','CGM','OGM','Other','Office','ExecutiveCommittee'",
        default: undefined,
      },
    ),
  ),
  Home: t.Optional(t.Boolean({ example: 'yes' })),
  Keywords: t.Optional(t.Array(t.String(), { example: ['paris', 'comptabilité'] })),
  Level: t.Optional(
    t.UnionEnum(['confidential', 'regular', 'public'], {
      example: 'confidential',
      default: undefined,
    }),
  ),
})

export const CommonFolderRequestBodySchema = t.Object({
  About: t.Optional(t.String({ example: '<b> Mon premier dossier </b>' })),
  ArchivalDate: t.Optional(t.String({ example: '20160203' })),
  Home: t.Optional(t.Boolean({ example: 'yes' })),
  Keywords: t.Optional(t.Array(t.String(), { example: ['paris', 'comptabilité'] })),
  Level: t.Optional(
    t.UnionEnum(['confidential', 'regular', 'public'], {
      example: 'confidential',
      default: undefined,
    }),
  ),
  Name: t.Optional(t.String({ example: 'Dupond' })),
  Rights: t.Optional(t.Boolean({ example: true })),
})

export const CompanyEntityRequestBodySchema = t.Object({
  ApeCode: t.Optional(t.String({ example: '420F' })),
  ArchivalDate: t.Optional(t.String({ example: '20160203' })),
  Comment: t.Optional(t.String({ example: 'my brother' })),
  LegalName: t.Optional(t.String({ example: 'Mon entreprise Dupond' })),
  LegalStatut: t.Optional(t.String({ example: 'SAS' })),
  Name: t.Optional(t.String({ example: 'Dupond' })),
  RegistrationNumber: t.Optional(t.String({ example: '236542158' })),
  Type: t.Optional(t.String({ example: 'EPT' })),
  VatNumber: t.Optional(t.String({ example: '46546847864' })),
})

export const ContractualDocumentRequestBodySchema = t.Union([
  t.Object({
    Amount: t.Optional(t.String({ example: '1001.36' })),
    Designation: t.Optional(t.String({ example: 'contrat client' })),
    DocumentId: t.Optional(t.String({ example: 'PBUFBAUBF1531' })),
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
        YearMonth: t.Optional(t.String({ example: 201902 })),
      }),
    ),
    Amount: t.Optional(t.String({ example: '1001.36' })),
    Author: t.Optional(t.String({ example: 'Antoine Dupond' })),
    Code: t.Optional(t.String({ example: 'COD' })),
    Comment: t.Optional(t.String({ example: 'my document' })),
    Date: t.Optional(t.String({ example: '20161203' })),
    Designation: t.Optional(t.String({ example: 'contrat client' })),
    File: t.Optional(
      t.Object({
        Content64Encoded: t.Optional(t.String({ example: 'gjgjJ9FJA829H9HA18B' })),
        Name: t.Optional(t.String({ example: 'MonDocument.pdf' })),
      }),
    ),
    Reference: t.Optional(t.String({ example: '151465AFHIA' })),
    StartDate: t.Optional(t.String({ example: '20181128' })),
    Title: t.Optional(t.String({ example: 'Facture décembre' })),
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

export const CorporateTaxDeclarationRequestBodySchema = t.Union([
  t.Object({
    Amount: t.Optional(t.Number({ format: 'float', example: 132.63 })),
    DeclarationDate: t.Optional(t.String({ example: '20160801' })),
    DocumentId: t.Optional(t.String({ example: 'PBUFBAUBF1531' })),
    Order: t.Optional(
      t.UnionEnum(['1st advance', '2nd advance', '3rd advance', '4th advance', 'regularization'], {
        example: '1st advance',
        default: undefined,
      }),
    ),
    Rate: t.Optional(t.Number({ format: 'float', example: 10.63 })),
    TaxBase: t.Optional(t.Number({ format: 'float', example: 123.36 })),
  }),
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
        YearMonth: t.Optional(t.String({ example: 201902 })),
      }),
    ),
    Amount: t.Optional(t.Number({ format: 'float', example: 132.63 })),
    Author: t.Optional(t.String({ example: 'Antoine Dupond' })),
    Code: t.Optional(t.String({ example: 'COD' })),
    Comment: t.Optional(t.String({ example: 'my document' })),
    Date: t.Optional(t.String({ example: '20161203' })),
    DeclarationDate: t.Optional(t.String({ example: '20160801' })),
    File: t.Optional(
      t.Object({
        Content64Encoded: t.Optional(t.String({ example: 'gjgjJ9FJA829H9HA18B' })),
        Name: t.Optional(t.String({ example: 'MonDocument.pdf' })),
      }),
    ),
    Order: t.Optional(
      t.UnionEnum(['1st advance', '2nd advance', '3rd advance', '4th advance', 'regularization'], {
        example: '1st advance',
        default: undefined,
      }),
    ),
    Rate: t.Optional(t.Number({ format: 'float', example: 10.63 })),
    TaxBase: t.Optional(t.Number({ format: 'float', example: 123.36 })),
    Title: t.Optional(t.String({ example: 'Facture décembre' })),
  }),
])

export const CreateInvitationRequestBodySchema = t.Object({
  ClientManagement: t.Optional(t.UnionEnum(['no', 'manager', 'adn'], { default: undefined })),
  EmployeeAccess: t.Optional(t.Boolean({ example: true })),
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

export const CustomerRequestBodySchema = t.Object({
  About: t.Optional(t.String({ example: '<b> Mon premier dossier </b>' })),
  Comment: t.Optional(t.String({ example: 'pieces company' })),
  CustomerNumber: t.Optional(t.String({ example: '13587449420F' })),
  Designation: t.Optional(t.String({ example: 'client pièces détachées' })),
  End: t.Optional(t.String({ example: '20190101' })),
  Home: t.Optional(t.Boolean({ example: 'yes' })),
  Keywords: t.Optional(t.Array(t.String(), { example: ['paris', 'comptabilité'] })),
  Level: t.Optional(
    t.UnionEnum(['confidential', 'regular', 'public'], {
      example: 'confidential',
      default: undefined,
    }),
  ),
  PortfolioId: t.Optional(t.String({ example: 'T1OJFOAZ7449420F' })),
  Start: t.Optional(t.String({ example: '20180630' })),
})

export const DetailsRequestBodySchema = t.Object({
  Address: t.Optional(
    t.Object({
      City: t.Optional(t.String({ example: 'Paris' })),
      Complement: t.Optional(t.String({ example: 'batiment A' })),
      Country: t.Optional(t.String({ example: 'France' })),
      Street: t.Optional(t.String({ example: '2, rue du chateau' })),
      ZipCode: t.Optional(t.String({ example: '75001' })),
    }),
  ),
  Designation: t.Optional(t.String({ example: 'Office' })),
  Email: t.Optional(t.Array(t.String({ example: ['bertrand@monmail.com'] }))),
  Phone: t.Optional(t.Array(t.String({ example: ['+33606060606'] }))),
})

export const DocumentRequestBodySchema = t.Union([
  t.Object({ DocumentId: t.Optional(t.String({ example: 'PBUFBAUBF1531' })) }),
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
        YearMonth: t.Optional(t.String({ example: 201902 })),
      }),
    ),
    Author: t.Optional(t.String({ example: 'Antoine Dupond' })),
    Code: t.Optional(t.String({ example: 'COD' })),
    Comment: t.Optional(t.String({ example: 'my document' })),
    Date: t.Optional(t.String({ example: '20161203' })),
    File: t.Optional(
      t.Object({
        Content64Encoded: t.Optional(t.String({ example: 'gjgjJ9FJA829H9HA18B' })),
        Name: t.Optional(t.String({ example: 'MonDocument.pdf' })),
      }),
    ),
    Title: t.Optional(t.String({ example: 'Facture décembre' })),
  }),
])

export const DocumentsRequestBodySchema = t.Object({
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
      YearMonth: t.Optional(t.String({ example: 201902 })),
    }),
  ),
  Author: t.Optional(t.String({ example: 'Antoine Dupond' })),
  Code: t.Optional(t.String({ example: 'COD' })),
  Comment: t.Optional(t.String({ example: 'my document' })),
  Date: t.Optional(t.String({ example: '20161203' })),
  File: t.Object({
    Content64Encoded: t.Optional(t.String({ example: 'gjgjJ9FJA829H9HA18B' })),
    Name: t.Optional(t.String({ example: 'Mon Document' })),
  }),
  Title: t.String({ example: 'Facture décembre' }),
})

export const EmployeeRequestBodySchema = t.Object({
  About: t.Optional(t.String({ example: '<b> Mon premier dossier </b>' })),
  Comment: t.Optional(t.String({ example: 'pieces company' })),
  ContractType: t.Optional(t.String({ example: '01' })),
  EmployeeNumber: t.Optional(t.String({ example: '13587FAZCD420F' })),
  End: t.Optional(t.String({ example: '20190101' })),
  Function: t.Optional(t.String({ example: 'commercial' })),
  Home: t.Optional(t.Boolean({ example: 'yes' })),
  Keywords: t.Optional(t.Array(t.String(), { example: ['paris', 'comptabilité'] })),
  Level: t.Optional(
    t.UnionEnum(['confidential', 'regular', 'public'], {
      example: 'confidential',
      default: undefined,
    }),
  ),
  PostalMail: t.Optional(t.Boolean({ example: true })),
  SSNumber: t.Optional(t.String({ example: '1542012365985215' })),
  Start: t.Optional(t.String({ example: '20180630' })),
})

export const ExpenseProofRequestBodySchema = t.Union([
  t.Object({
    Account: t.Optional(
      t.UnionEnum(['CAB', 'IKM', 'PRK', 'TXI', 'VOY', 'PTT', 'FHR', 'DIV', 'RES'], {
        example: 'CAB',
        default: undefined,
      }),
    ),
    ArchivalDate: t.Optional(t.String({ example: 20211231 })),
    BeforeVAT: t.Optional(t.Number({ example: 1000 })),
    DocumentId: t.Optional(t.String({ example: 'PBUFBAUBF1531' })),
    ExpenseDate: t.Optional(t.String({ example: '20200202' })),
    ExpenseReportId: t.Optional(t.String({ example: 'PFOIAHF874984' })),
    Provider: t.Optional(t.String({ example: 'G7' })),
    Reason: t.Optional(t.String({ example: 'taxi' })),
    Status: t.Optional(t.UnionEnum(['R', 'V', 'W'], { example: 'R', default: undefined })),
    VAT: t.Optional(t.Number({ example: 19.5 })),
  }),
  t.Object({
    Account: t.Optional(
      t.UnionEnum(['CAB', 'IKM', 'PRK', 'TXI', 'VOY', 'PTT', 'FHR', 'DIV', 'RES'], {
        example: 'CAB',
        default: undefined,
      }),
    ),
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
        YearMonth: t.Optional(t.String({ example: 201902 })),
      }),
    ),
    ArchivalDate: t.Optional(t.String({ example: 20211231 })),
    Author: t.Optional(t.String({ example: 'Antoine Dupond' })),
    BeforeVAT: t.Optional(t.Number({ example: 1000 })),
    Code: t.Optional(t.String({ example: 'COD' })),
    Comment: t.Optional(t.String({ example: 'my document' })),
    Date: t.Optional(t.String({ example: '20161203' })),
    ExpenseDate: t.Optional(t.String({ example: '20200202' })),
    ExpenseReportId: t.Optional(t.String({ example: 'PFOIAHF874984' })),
    File: t.Optional(
      t.Object({
        Content64Encoded: t.Optional(t.String({ example: 'gjgjJ9FJA829H9HA18B' })),
        Name: t.Optional(t.String({ example: 'MonDocument.pdf' })),
      }),
    ),
    Provider: t.Optional(t.String({ example: 'G7' })),
    Reason: t.Optional(t.String({ example: 'taxi' })),
    Status: t.Optional(t.UnionEnum(['R', 'V', 'W'], { example: 'R', default: undefined })),
    Title: t.Optional(t.String({ example: 'Facture décembre' })),
    VAT: t.Optional(t.Number({ example: 19.5 })),
  }),
])

export const ExpenseReportRequestBodySchema = t.Union([
  t.Object({
    BeforeVAT: t.Optional(t.Number({ example: 1000 })),
    Date: t.Optional(t.String({ example: '20161203' })),
    DocumentId: t.Optional(t.String({ example: 'PBUFBAUBF1531' })),
    ExpenseDate: t.Optional(t.String({ example: '20200202' })),
    InclVAT: t.Optional(t.Number({ example: 1200 })),
    ProcessingDate: t.Optional(t.String({ example: '20200203' })),
    VAT: t.Optional(t.Number({ example: 19.5 })),
  }),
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
        YearMonth: t.Optional(t.String({ example: 201902 })),
      }),
    ),
    Author: t.Optional(t.String({ example: 'Antoine Dupond' })),
    BeforeVAT: t.Optional(t.Number({ example: 1000 })),
    Code: t.Optional(t.String({ example: 'COD' })),
    Comment: t.Optional(t.String({ example: 'my document' })),
    Date: t.Optional(t.String({ example: '20161203' })),
    ExpenseDate: t.Optional(t.String({ example: '20200202' })),
    File: t.Optional(
      t.Object({
        Content64Encoded: t.Optional(t.String({ example: 'gjgjJ9FJA829H9HA18B' })),
        Name: t.Optional(t.String({ example: 'MonDocument.pdf' })),
      }),
    ),
    InclVAT: t.Optional(t.Number({ example: 1200 })),
    ProcessingDate: t.Optional(t.String({ example: '20200203' })),
    Title: t.Optional(t.String({ example: 'Facture décembre' })),
    VAT: t.Optional(t.Number({ example: 19.5 })),
  }),
])

export const FolderRequestBodySchema = t.Object({
  About: t.Optional(t.String({ example: '<b> Mon premier dossier </b>' })),
  ArchivalDate: t.Optional(t.String({ example: '20160203' })),
  Home: t.Optional(t.Boolean({ example: 'yes' })),
  Keywords: t.Optional(t.Array(t.String(), { example: ['paris', 'comptabilité'] })),
  Level: t.Optional(
    t.UnionEnum(['confidential', 'regular', 'public'], {
      example: 'confidential',
      default: undefined,
    }),
  ),
  Name: t.Optional(t.String({ example: 'Dupond' })),
})

export const GroupRequestBodySchema = t.Object({
  EndDate: t.Optional(t.String({ example: '20160203' })),
  Name: t.Optional(t.String({ example: 'RH' })),
})

export const HubDocumentsRequestBodySchema = t.Object({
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
      YearMonth: t.Optional(t.String({ example: 201902 })),
    }),
  ),
  AddContractAllowed: t.Optional(t.Boolean({ example: true })),
  Author: t.Optional(t.String({ example: 'Antoine Dupond' })),
  Comment: t.Optional(t.String({ example: 'my document' })),
  Date: t.Optional(t.String({ example: '20161203' })),
  File: t.Object({
    Content64Encoded: t.Optional(t.String({ example: 'gjgjJ9FJA829H9HA18B' })),
    Name: t.Optional(t.String({ example: 'Mon Document' })),
  }),
  Title: t.String({ example: 'Facture décembre' }),
})

export const InsuranceRequestBodySchema = t.Object({
  About: t.Optional(t.String({ example: '<b> Mon premier dossier </b>' })),
  Comment: t.Optional(t.String({ example: 'pieces company' })),
  CustomerNumber: t.Optional(t.String({ example: '13587449420F' })),
  Designation: t.Optional(t.String({ example: 'client pièces détachées' })),
  End: t.Optional(t.String({ example: '20190101' })),
  Home: t.Optional(t.Boolean({ example: 'yes' })),
  Keywords: t.Optional(t.Array(t.String(), { example: ['paris', 'comptabilité'] })),
  Level: t.Optional(
    t.UnionEnum(['confidential', 'regular', 'public'], {
      example: 'confidential',
      default: undefined,
    }),
  ),
  PolicyNumber: t.Optional(t.String({ example: '1358' })),
  Start: t.Optional(t.String({ example: '20180630' })),
})

export const InvoiceRequestBodySchema = t.Union([
  t.Object({
    BeforeVAT: t.Optional(t.Number({ example: 1000 })),
    Date: t.Optional(t.String({ example: '20161203' })),
    DocumentId: t.Optional(t.String({ example: 'PBUFBAUBF1531' })),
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
        YearMonth: t.Optional(t.String({ example: 201902 })),
      }),
    ),
    Author: t.Optional(t.String({ example: 'Antoine Dupond' })),
    BeforeVAT: t.Optional(t.Number({ example: 1000 })),
    Code: t.Optional(t.String({ example: 'COD' })),
    Comment: t.Optional(t.String({ example: 'my document' })),
    Date: t.Optional(t.String({ example: '20161203' })),
    DueDate: t.Optional(t.String({ example: 20190130 })),
    File: t.Optional(
      t.Object({
        Content64Encoded: t.Optional(t.String({ example: 'gjgjJ9FJA829H9HA18B' })),
        Name: t.Optional(t.String({ example: 'MonDocument.pdf' })),
      }),
    ),
    InclVAT: t.Optional(t.Number({ example: 1200 })),
    InvoiceDate: t.Optional(t.String({ example: '20200202' })),
    Number: t.Optional(t.String({ example: '036459879874' })),
    PaymentDate: t.Optional(t.String({ example: 20190131 })),
    Title: t.Optional(t.String({ example: 'Facture décembre' })),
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

export const LoanRequestBodySchema = t.Object({
  About: t.Optional(t.String({ example: '<b> Mon premier dossier </b>' })),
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
  Comment: t.Optional(t.String({ example: 'pieces company' })),
  Designation: t.Optional(t.String({ example: 'emprunt entreprise' })),
  DueAmount: t.Optional(t.Number({ format: 'float', example: 1000.6 })),
  End: t.Optional(t.String({ example: '20190101' })),
  Home: t.Optional(t.Boolean({ example: 'yes' })),
  Keywords: t.Optional(t.Array(t.String(), { example: ['paris', 'comptabilité'] })),
  Level: t.Optional(
    t.UnionEnum(['confidential', 'regular', 'public'], {
      example: 'confidential',
      default: undefined,
    }),
  ),
  MonthsNumber: t.Optional(t.Number({ example: 12 })),
  Rate: t.Optional(t.Number({ format: 'float', example: 2.5 })),
  Start: t.Optional(t.String({ example: '20180630' })),
  TotalCost: t.Optional(t.Number({ format: 'float', example: 10200 })),
})

export const LogsRequestBodySchema = t.Object({ Enabled: t.Optional(t.Boolean({ example: true })) })

export const MailingDocumentRequestBodySchema = t.Object({
  Address: t.Optional(
    t.Object({
      City: t.Optional(t.String({ example: 'Paris' })),
      Complement: t.Optional(t.String({ example: 'batiment A' })),
      Country: t.Optional(t.String({ example: 'France' })),
      Street: t.Optional(t.String({ example: '2, rue du chateau' })),
      ZipCode: t.Optional(t.String({ example: '75001' })),
    }),
  ),
  Name: t.Optional(t.String({ example: 'Société Dupond' })),
})

export const MenuDocumentsRequestBodySchema = t.Object({
  Author: t.Optional(t.String({ example: 'Antoine Dupond' })),
  Comment: t.Optional(t.String({ example: 'my document' })),
  Date: t.Optional(t.String({ example: '20161203' })),
  File: t.Object({
    Content64Encoded: t.Optional(t.String({ example: 'gjgjJ9FJA829H9HA18B' })),
    Name: t.Optional(t.String({ example: 'Mon Document' })),
  }),
  Title: t.String({ example: 'Facture décembre' }),
})

export const MessageRequestBodySchema = t.Object({
  Level: t.Optional(
    t.UnionEnum(['confidential', 'regular'], { example: 'confidential', default: undefined }),
  ),
  MessageDate: t.Optional(t.String({ example: '20160203' })),
  Notify: t.Optional(
    t.Object({
      How: t.Optional(t.UnionEnum(['std', 'mail', 'sms'], { example: 'sms', default: undefined })),
      MemberIds: t.Optional(t.Array(t.String({ example: ['PJOFJAFJAOJ', 'PJFJAPJF'] }))),
    }),
  ),
  Text: t.Optional(t.String({ example: '<p> hello world </p>' })),
})

export const ModifyAccessRequestBodySchema = t.Intersect([
  t.Object({
    Right: t.Optional(
      t.UnionEnum(['write', 'read', 'none'], { example: 'write', default: undefined }),
    ),
  }),
  t.Object({
    About: t.Optional(t.String({ example: '<b> Mon premier dossier </b>' })),
    Home: t.Optional(t.Boolean({ example: 'yes' })),
    Keywords: t.Optional(t.Array(t.String(), { example: ['paris', 'comptabilité'] })),
    Level: t.Optional(
      t.UnionEnum(['confidential', 'regular', 'public'], {
        example: 'confidential',
        default: undefined,
      }),
    ),
  }),
])

export const ModifyAccountingYearRequestBodySchema = t.Object({
  About: t.Optional(t.String({ example: '<b> Mon premier dossier </b>' })),
  Comment: t.Optional(t.String({ example: 'ogm of the company' })),
  End: t.Optional(t.String({ example: '20181231' })),
  Home: t.Optional(t.Boolean({ example: 'yes' })),
  Keywords: t.Optional(t.Array(t.String(), { example: ['paris', 'comptabilité'] })),
  Level: t.Optional(
    t.UnionEnum(['confidential', 'regular', 'public'], {
      example: 'confidential',
      default: undefined,
    }),
  ),
  NetIncome: t.Optional(t.Number({ example: 52634.36 })),
  NetPosition: t.Optional(t.Number({ example: 14580.36 })),
  Start: t.Optional(t.String({ example: '20180101' })),
  Tax: t.Optional(t.Number({ example: 45698.36 })),
  TaxableIncome: t.Optional(t.Number({ example: 869523.36 })),
  Turnover: t.Optional(t.Number({ example: 1025.36 })),
})

export const ModifyBankRequestBodySchema = t.Object({
  About: t.Optional(t.String({ example: '<b> Mon premier dossier </b>' })),
  Comment: t.Optional(t.String({ example: 'pieces company' })),
  ContractReference: t.Optional(t.String({ example: '13587449420F' })),
  Designation: t.Optional(t.String({ example: 'client pièces détachées' })),
  End: t.Optional(t.String({ example: '20190101' })),
  Home: t.Optional(t.Boolean({ example: 'yes' })),
  Keywords: t.Optional(t.Array(t.String(), { example: ['paris', 'comptabilité'] })),
  Level: t.Optional(
    t.UnionEnum(['confidential', 'regular', 'public'], {
      example: 'confidential',
      default: undefined,
    }),
  ),
  Start: t.Optional(t.String({ example: '20180630' })),
})

export const ModifyBankStatementRequestBodySchema = t.Object({
  Balance: t.Optional(t.Number({ format: 'number', example: 1352.63 })),
  Number: t.Optional(t.Number({ format: 'string', example: '10015848' })),
  StatementDate: t.Optional(t.String({ example: '20160801' })),
})

export const ModifyBusinessGroupRequestBodySchema = t.Object({
  Name: t.Optional(t.String({ example: 'Client Durand' })),
})

export const ModifyCFolderRequestBodySchema = t.Object({
  About: t.Optional(t.String({ example: '<b> Mon premier dossier </b>' })),
  ArchivalDate: t.Optional(t.String({ example: '20160203' })),
  Home: t.Optional(t.Boolean({ example: 'yes' })),
  Keywords: t.Optional(t.Array(t.String(), { example: ['paris', 'comptabilité'] })),
  Level: t.Optional(
    t.UnionEnum(['confidential', 'regular', 'public'], {
      example: 'confidential',
      default: undefined,
    }),
  ),
  Name: t.Optional(t.String({ example: 'Dupond' })),
})

export const ModifyCollectiveDecisionRequestBodySchema = t.Object({
  About: t.Optional(t.String({ example: '<b> Mon premier dossier </b>' })),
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
      {
        example: 'EGM',
        description:
          "for space type 'company' enums allowed are  'EGM','CGM','OGM','ConstituentAssembly','SolePartner','OtherEvent','Office','ExecutiveCommittee','Consulting','Board','PartnersMeeting' and for space type 'association' enums allowed are 'EGM','CGM','OGM','Other','Office','ExecutiveCommittee'",
        default: undefined,
      },
    ),
  ),
  Home: t.Optional(t.Boolean({ example: 'yes' })),
  Keywords: t.Optional(t.Array(t.String(), { example: ['paris', 'comptabilité'] })),
  Level: t.Optional(
    t.UnionEnum(['confidential', 'regular', 'public'], {
      example: 'confidential',
      default: undefined,
    }),
  ),
})

export const ModifyCompanyEntityRequestBodySchema = t.Object({
  ApeCode: t.Optional(t.String({ example: '420F' })),
  ArchivalDate: t.Optional(t.String({ example: '20160203' })),
  Comment: t.Optional(t.String({ example: 'my brother' })),
  LegalName: t.Optional(t.String({ example: 'Mon entreprise Dupond' })),
  LegalStatut: t.Optional(t.String({ example: 'SAS' })),
  Name: t.Optional(t.String({ example: 'Dupond' })),
  RegistrationNumber: t.Optional(t.String({ example: '236542158' })),
  Type: t.Optional(t.String({ example: 'EPT' })),
  VatNumber: t.Optional(t.String({ example: '46546847864' })),
})

export const ModifyContractualDocumentRequestBodySchema = t.Object({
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
})

export const ModifyCorporateTaxDeclarationRequestBodySchema = t.Object({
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
})

export const ModifyCustomerRequestBodySchema = t.Object({
  About: t.Optional(t.String({ example: '<b> Mon premier dossier </b>' })),
  Comment: t.Optional(t.String({ example: 'pieces company' })),
  CustomerNumber: t.Optional(t.String({ example: '13587449420F' })),
  Designation: t.Optional(t.String({ example: 'client pièces détachées' })),
  End: t.Optional(t.String({ example: '20190101' })),
  Home: t.Optional(t.Boolean({ example: 'yes' })),
  KeepOld: t.Optional(t.Boolean({ example: true })),
  Keywords: t.Optional(t.Array(t.String(), { example: ['paris', 'comptabilité'] })),
  Level: t.Optional(
    t.UnionEnum(['confidential', 'regular', 'public'], {
      example: 'confidential',
      default: undefined,
    }),
  ),
  PortfolioId: t.Optional(t.String({ example: 'T1OJFOAZ7449420F' })),
  SecondaryPortfolioId: t.Optional(t.String({ example: 'T1OJFOAZ7449420F' })),
  Start: t.Optional(t.String({ example: '20180630' })),
})

export const ModifyCustomerContRequestBodySchema = t.Object({
  Groups: t.Optional(
    t.UnionEnum(
      [
        'tax',
        'wealth management',
        'social',
        'social manager',
        'purchases',
        'sales',
        'legal',
        'accounting',
      ],
      { example: ['social', 'legal'], default: undefined },
    ),
  ),
  IsAdmin: t.Optional(t.Boolean({ example: false })),
  Role: t.Optional(
    t.UnionEnum(['collaborator', 'assistant', 'empty'], {
      example: 'collaborator',
      default: undefined,
    }),
  ),
})

export const ModifyDocumentRequestBodySchema = t.Object({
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
  Author: t.Optional(t.String({ example: 'Antoine Dupond' })),
  Code: t.Optional(t.String({ example: 'COD' })),
  Comment: t.Optional(t.String({ example: 'my document' })),
  Date: t.Optional(t.String({ example: '20161203' })),
  Title: t.Optional(t.String({ example: 'Facture décembre' })),
})

export const ModifyEmailProfileRequestBodySchema = t.Union([
  t.Object({ Email: t.Optional(t.String({ example: 'paule@durand.fr' })) }),
  t.Object({
    Email: t.Optional(t.String({ example: 'paule@durand.fr' })),
    EmailCode: t.Optional(t.String({ example: '1256' })),
    SMSCode: t.Optional(t.String({ example: 'FAHF' })),
  }),
])

export const ModifyEmployeeRequestBodySchema = t.Object({
  About: t.Optional(t.String({ example: '<b> Mon premier dossier </b>' })),
  Comment: t.Optional(t.String({ example: 'pieces company' })),
  ContractType: t.Optional(t.String({ example: '01' })),
  EmployeeNumber: t.Optional(t.String({ example: '13587FAZCD420F' })),
  End: t.Optional(t.String({ example: '20190101' })),
  Function: t.Optional(t.String({ example: 'commercial' })),
  Home: t.Optional(t.Boolean({ example: 'yes' })),
  Keywords: t.Optional(t.Array(t.String(), { example: ['paris', 'comptabilité'] })),
  Level: t.Optional(
    t.UnionEnum(['confidential', 'regular', 'public'], {
      example: 'confidential',
      default: undefined,
    }),
  ),
  PostalMail: t.Optional(t.Boolean({ example: true })),
  SSNumber: t.Optional(t.String({ example: '1542012365985215' })),
  Start: t.Optional(t.String({ example: '20180630' })),
})

export const ModifyExpenseProofRequestBodySchema = t.Object({
  Account: t.Optional(
    t.UnionEnum(['CAB', 'IKM', 'PRK', 'TXI', 'VOY', 'PTT', 'FHR', 'DIV', 'RES'], {
      example: 'CAB',
      default: undefined,
    }),
  ),
  ArchivalDate: t.Optional(t.String({ example: 20211231 })),
  BeforeVAT: t.Optional(t.Number({ example: 1000 })),
  ExpenseDate: t.Optional(t.String({ example: '20200202' })),
  ExpenseReportId: t.Optional(t.String({ example: 'PFOIAHF874984' })),
  Provider: t.Optional(t.String({ example: 'G7' })),
  Reason: t.Optional(t.String({ example: 'taxi' })),
  Status: t.Optional(t.UnionEnum(['R', 'V', 'W'], { example: 'R', default: undefined })),
  VAT: t.Optional(t.Number({ example: 19.5 })),
})

export const ModifyExpenseReportRequestBodySchema = t.Object({
  BeforeVAT: t.Optional(t.Number({ example: 1000 })),
  ExpenseDate: t.Optional(t.String({ example: '20200202' })),
  InclVAT: t.Optional(t.Number({ example: 1200 })),
  ProcessingDate: t.Optional(t.String({ example: '20200203' })),
  VAT: t.Optional(t.Number({ example: 19.5 })),
})

export const ModifyFolderRequestBodySchema = t.Object({
  About: t.Optional(t.String({ example: '<b> Mon premier dossier </b>' })),
  Home: t.Optional(t.Boolean({ example: 'yes' })),
  Keywords: t.Optional(t.Array(t.String(), { example: ['paris', 'comptabilité'] })),
  Level: t.Optional(
    t.UnionEnum(['confidential', 'regular', 'public'], {
      example: 'confidential',
      default: undefined,
    }),
  ),
})

export const ModifyFolderGroupRequestBodySchema = t.Object({
  Right: t.Optional(t.UnionEnum(['read', 'write'], { example: 'read', default: undefined })),
})

export const ModifyGroupRequestBodySchema = t.Object({
  EndDate: t.Optional(t.String({ example: '20160203' })),
  Name: t.Optional(t.String({ example: 'RH' })),
})

export const ModifyInsuranceRequestBodySchema = t.Object({
  About: t.Optional(t.String({ example: '<b> Mon premier dossier </b>' })),
  Comment: t.Optional(t.String({ example: 'pieces company' })),
  CustomerNumber: t.Optional(t.String({ example: '13587449420F' })),
  Designation: t.Optional(t.String({ example: 'client pièces détachées' })),
  End: t.Optional(t.String({ example: '20190101' })),
  Home: t.Optional(t.Boolean({ example: 'yes' })),
  Keywords: t.Optional(t.Array(t.String(), { example: ['paris', 'comptabilité'] })),
  Level: t.Optional(
    t.UnionEnum(['confidential', 'regular', 'public'], {
      example: 'confidential',
      default: undefined,
    }),
  ),
  PolicyNumber: t.Optional(t.String({ example: '1358' })),
  Start: t.Optional(t.String({ example: '20180630' })),
})

export const ModifyInvoiceRequestBodySchema = t.Object({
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
})

export const ModifyLegalRequestBodySchema = LegalSchema

export const ModifyLoanRequestBodySchema = t.Object({
  About: t.Optional(t.String({ example: '<b> Mon premier dossier </b>' })),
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
  Comment: t.Optional(t.String({ example: 'pieces company' })),
  Designation: t.Optional(t.String({ example: 'emprunt entreprise' })),
  DueAmount: t.Optional(t.Number({ format: 'float', example: 1000.6 })),
  End: t.Optional(t.String({ example: '20190101' })),
  Home: t.Optional(t.Boolean({ example: 'yes' })),
  Keywords: t.Optional(t.Array(t.String(), { example: ['paris', 'comptabilité'] })),
  Level: t.Optional(
    t.UnionEnum(['confidential', 'regular', 'public'], {
      example: 'confidential',
      default: undefined,
    }),
  ),
  MonthsNumber: t.Optional(t.Number({ example: 12 })),
  Rate: t.Optional(t.Number({ format: 'float', example: 2.5 })),
  Start: t.Optional(t.String({ example: '20180630' })),
  TotalCost: t.Optional(t.Number({ format: 'float', example: 10200 })),
})

export const ModifyMessageRequestBodySchema = t.Object({
  Level: t.Optional(
    t.UnionEnum(['confidential', 'regular'], { example: 'confidential', default: undefined }),
  ),
  MessageDate: t.Optional(t.String({ example: '20160203' })),
  Notify: t.Optional(
    t.Object({
      How: t.Optional(t.UnionEnum(['std', 'mail', 'sms'], { example: 'sms', default: undefined })),
      MemberIds: t.Optional(t.Array(t.String({ example: ['PJOFJAFJAOJ', 'PJFJAPJF'] }))),
    }),
  ),
  Text: t.Optional(t.String({ example: '<p> hello world </p>' })),
})

export const ModifyMobileProfileRequestBodySchema = t.Union([
  t.Object({ Mobile: t.Optional(t.String({ example: 33606060606 })) }),
  t.Object({
    Mobile: t.Optional(t.String({ example: 33606060606 })),
    Password: t.Optional(t.String({ example: 'azerty' })),
    SMSCode: t.Optional(t.String({ example: 'FAHF' })),
  }),
])

export const ModifyOtherTaxRequestBodySchema = t.Object({
  Amount: t.Optional(t.Number({ format: 'float', example: 132.63 })),
  DeclarationDate: t.Optional(t.String({ example: '20160801' })),
  Reference: t.Optional(t.String({ example: 'décla CFE' })),
})

export const ModifyPasswordRequestBodySchema = t.Object({
  Comment: t.Optional(t.String({ example: 'mon compte google' })),
  Designation: t.Optional(t.String({ example: 'compte google' })),
  Ident: t.Optional(t.String({ example: 'test' })),
  Link: t.Optional(t.String({ example: 'www.google.fr' })),
  Password: t.Optional(t.String({ example: 'azerty' })),
})

export const ModifyPayrollRequestBodySchema = t.Object({
  Begin: t.Optional(t.String({ example: '20160801' })),
  EmployeeContributions: t.Optional(t.Number({ format: 'float', example: 1352.63 })),
  EmployerContributions: t.Optional(t.Number({ format: 'float', example: 132.63 })),
  End: t.Optional(t.String({ example: '20160831' })),
  NetAmount: t.Optional(t.Number({ format: 'float', example: 1005.63 })),
  TotalGrossAmount: t.Optional(t.Number({ format: 'float', example: 1548.63 })),
})

export const ModifyPayslipRequestBodySchema = t.Object({
  Begin: t.Optional(t.String({ example: '20160801' })),
  EmployeeContributions: t.Optional(t.Number({ format: 'float', example: 2000.5 })),
  EmployerContributions: t.Optional(t.Number({ format: 'float', example: 400.5 })),
  End: t.Optional(t.String({ example: '20160831' })),
  FixedGrossAmount: t.Optional(t.Number({ format: 'float', example: 1352.63 })),
  NetAmount: t.Optional(t.Number({ format: 'float', example: 1005.63 })),
  TotalGrossAmount: t.Optional(t.Number({ format: 'float', example: 1548.63 })),
  Vacation: t.Optional(t.Number({ format: 'float', example: 20.5 })),
  VariableGrossAmount: t.Optional(t.Number({ format: 'float', example: 132.63 })),
})

export const ModifyPersonRequestBodySchema = t.Object({
  Address: t.Optional(
    t.Object({
      City: t.Optional(t.String({ example: 'Paris' })),
      Complement: t.Optional(t.String({ example: 'batiment A' })),
      Country: t.Optional(t.String({ example: 'France' })),
      Street: t.Optional(t.String({ example: '2, rue du chateau' })),
      ZipCode: t.Optional(t.String({ example: '75001' })),
    }),
  ),
  ArchivalDate: t.Optional(t.String({ example: '20160203' })),
  Birth: t.Optional(
    t.Object({
      Date: t.Optional(t.Integer({ maximum: 9007199254740991, example: 19671231 })),
      Place: t.Optional(t.String({ example: 'Lille' })),
    }),
  ),
  Comment: t.Optional(t.String({ example: 'my brother' })),
  Email: t.Optional(t.String({ example: 'bertrand@monmail.com' })),
  FirstName: t.Optional(t.String({ example: 'Bertrand' })),
  Mobile: t.Optional(t.String({ example: '+33606060606' })),
  Name: t.Optional(t.String({ example: 'Dupond' })),
  Sex: t.Optional(t.UnionEnum(['male', 'female'], { example: 'male', default: undefined })),
})

export const ModifyPlayerRequestBodySchema = t.Object({
  ClientManagement: t.Optional(t.UnionEnum(['no', 'manager', 'adn'], { default: undefined })),
  IsAdmin: t.Optional(t.Boolean({ example: true })),
  Player: t.UnionEnum(['guest', 'owner', 'manager', 'assistant', 'collaborator'], {
    example: 'guest',
    default: undefined,
  }),
  PlayerEnd: t.Optional(t.String({ example: '20210203' })),
})

export const ModifyPortfolioRequestBodySchema = t.Object({
  Apply: t.Optional(t.Boolean({ example: true })),
  Groups: t.Optional(
    t.UnionEnum(
      [
        'tax',
        'wealth management',
        'social',
        'social manager',
        'purchases',
        'sales',
        'legal',
        'accounting',
      ],
      { example: ['social', 'legal'], default: undefined },
    ),
  ),
  IsAdmin: t.Optional(t.Boolean({ example: false })),
  Role: t.Optional(
    t.UnionEnum(['collaborator', 'assistant', 'empty'], {
      example: 'collaborator',
      default: undefined,
    }),
  ),
})

export const ModifyProfessionalVehicleRequestBodySchema = t.Object({
  About: t.Optional(t.String({ example: '<b> Mon premier dossier </b>' })),
  Brand: t.Optional(t.String({ example: 'Renault' })),
  Comment: t.Optional(t.String({ example: 'Peugeot Lyon' })),
  CompanyTax: t.Optional(t.Boolean({ example: true })),
  DateIn: t.Optional(t.String({ example: '20201802' })),
  DateOut: t.Optional(t.String({ example: '20201802' })),
  Designation: t.Optional(t.String({ example: 'peugeot siège' })),
  Home: t.Optional(t.Boolean({ example: 'yes' })),
  Keywords: t.Optional(t.Array(t.String(), { example: ['paris', 'clio'] })),
  Level: t.Optional(
    t.UnionEnum(['confidential', 'regular', 'public'], {
      example: 'confidential',
      default: undefined,
    }),
  ),
  Model: t.Optional(t.String({ example: 'Clio' })),
  RegistrationDate: t.Optional(t.String({ example: '20181231' })),
  RegistrationNumber: t.Optional(t.String({ example: 'AA001AA' })),
  Type: t.Optional(t.String({ example: 'car' })),
  Value: t.Optional(t.Number({ example: 1500.23 })),
})

export const ModifyProfileRequestBodySchema = t.Object({
  Birth: t.Optional(
    t.Object({
      City: t.Optional(t.String({ example: 'Créteil' })),
      Country: t.Optional(t.String({ example: 'FR' })),
      Date: t.Optional(t.String({ example: '19800101' })),
      ZipCode: t.Optional(t.String({ example: '94000' })),
    }),
  ),
  BirthName: t.Optional(t.String({ example: 'Dupond' })),
  Email: t.Optional(t.String({ example: 'paule@durand.fr' })),
  FirstName: t.Optional(t.String({ example: 'Paule' })),
  IDFile: t.Optional(
    t.Object({
      Content64Encoded: t.Optional(t.String({ example: 'PIHFPAH20FBIA=' })),
      Name: t.Optional(t.String({ example: 'id.png' })),
    }),
  ),
  Name: t.Optional(t.String({ example: 'Durand' })),
  Sex: t.Optional(t.UnionEnum(['male', 'female'], { default: undefined })),
})

export const ModifyProviderRequestBodySchema = t.Object({
  About: t.Optional(t.String({ example: '<b> Mon premier dossier </b>' })),
  Comment: t.Optional(t.String({ example: 'pieces company' })),
  Designation: t.Optional(t.String({ example: 'client pièces détachées' })),
  End: t.Optional(t.String({ example: '20190101' })),
  Home: t.Optional(t.Boolean({ example: 'yes' })),
  Keywords: t.Optional(t.Array(t.String(), { example: ['paris', 'comptabilité'] })),
  Level: t.Optional(
    t.UnionEnum(['confidential', 'regular', 'public'], {
      example: 'confidential',
      default: undefined,
    }),
  ),
  ProviderNumber: t.Optional(t.String({ example: '13587449420F' })),
  Start: t.Optional(t.String({ example: '20180630' })),
})

export const ModifyReqStatusRequestBodySchema = t.Object({
  Status: t.Optional(
    t.UnionEnum(['waiting', 'ended', 'validated'], { example: 'waiting', default: undefined }),
  ),
})

export const ModifySocialContractRequestBodySchema = t.Object({
  ContractDate: t.Optional(t.String({ example: '20190202' })),
  ContractDuration: t.Optional(t.String({ example: '6 mois' })),
  ContractualChange: t.Optional(t.String({ example: 'augmentation' })),
  Position: t.Optional(t.String({ example: 'cadre' })),
  WageDevelopments: t.Optional(t.Number({ format: 'float', example: 1548.63 })),
})

export const ModifySocialDeclarationRequestBodySchema = t.Object({
  Amount: t.Optional(t.Number({ format: 'float', example: 132.63 })),
  DeclarationDate: t.Optional(t.String({ example: '20160801' })),
})

export const ModifySocialRegimeRequestBodySchema = t.Object({
  About: t.Optional(t.String({ example: '<b> Mon premier dossier </b>' })),
  Comment: t.Optional(t.String({ example: 'pieces company' })),
  Designation: t.Optional(t.String({ example: 'client pièces détachées' })),
  End: t.Optional(t.String({ example: '20190101' })),
  Home: t.Optional(t.Boolean({ example: 'yes' })),
  Keywords: t.Optional(t.Array(t.String(), { example: ['paris', 'comptabilité'] })),
  Level: t.Optional(
    t.UnionEnum(['confidential', 'regular', 'public'], {
      example: 'confidential',
      default: undefined,
    }),
  ),
  Periodicity: t.Optional(
    t.UnionEnum(['monthly', 'quarterly', 'half-yearly', 'annual', 'null'], {
      example: 'monthly',
      default: undefined,
    }),
  ),
  Start: t.Optional(t.String({ example: '20180630' })),
  Type: t.Optional(
    t.UnionEnum(['mandatory', 'optional', 'null'], { example: 'mandatory', default: undefined }),
  ),
})

export const ModifySpaceRequestBodySchema = t.Object({
  Logo: t.Optional(
    t.Object({
      Content64Encoded: t.Optional(t.String({ example: 'NIFHAZFA07GA=' })),
      Name: t.Optional(t.String({ example: 'toto.png' })),
    }),
  ),
  Name: t.Optional(t.String({ example: 'Mon Entreprise' })),
  TemplateSpaceId: t.Optional(t.String({ example: 'PHAOH8486' })),
})

export const ModifyTaxContractRequestBodySchema = t.Object({
  About: t.Optional(t.String({ example: '<b> Mon premier dossier </b>' })),
  ArchivalDate: t.Optional(t.String({ example: '20160203' })),
  Comment: t.Optional(t.String({ example: 'pieces company' })),
  Designation: t.Optional(t.String({ example: 'taxes foncières' })),
  End: t.Optional(t.String({ example: '20190101' })),
  Home: t.Optional(t.Boolean({ example: 'yes' })),
  Keywords: t.Optional(t.Array(t.String(), { example: ['paris', 'comptabilité'] })),
  Level: t.Optional(
    t.UnionEnum(['confidential', 'regular', 'public'], {
      example: 'confidential',
      default: undefined,
    }),
  ),
  Start: t.Optional(t.String({ example: '20180630' })),
})

export const ModifyVATDeclarationRequestBodySchema = t.Object({
  Begin: t.Optional(t.String({ example: '20160801' })),
  CollectedVAT: t.Optional(t.Number({ format: 'float', example: 1548.63 })),
  CreditVAT: t.Optional(t.Number({ format: 'float', example: 400.5 })),
  DeductibleVAT: t.Optional(t.Number({ format: 'float', example: 20.5 })),
  End: t.Optional(t.String({ example: '20160831' })),
  ExemptTurnover: t.Optional(t.Number({ format: 'float', example: 132.63 })),
  Number: t.Optional(t.String({ example: '153126' })),
  PayableVAT: t.Optional(t.Number({ format: 'float', example: 2000.5 })),
  TaxableTurnover: t.Optional(t.Number({ format: 'float', example: 1352.63 })),
})

export const OtherTaxRequestBodySchema = t.Union([
  t.Object({
    Amount: t.Optional(t.Number({ format: 'float', example: 132.63 })),
    DeclarationDate: t.Optional(t.String({ example: '20160801' })),
    DocumentId: t.Optional(t.String({ example: 'PBUFBAUBF1531' })),
    Reference: t.Optional(t.String({ example: 'décla CFE' })),
  }),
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
        YearMonth: t.Optional(t.String({ example: 201902 })),
      }),
    ),
    Amount: t.Optional(t.Number({ format: 'float', example: 132.63 })),
    Author: t.Optional(t.String({ example: 'Antoine Dupond' })),
    Code: t.Optional(t.String({ example: 'COD' })),
    Comment: t.Optional(t.String({ example: 'my document' })),
    Date: t.Optional(t.String({ example: '20161203' })),
    DeclarationDate: t.Optional(t.String({ example: '20160801' })),
    File: t.Optional(
      t.Object({
        Content64Encoded: t.Optional(t.String({ example: 'gjgjJ9FJA829H9HA18B' })),
        Name: t.Optional(t.String({ example: 'MonDocument.pdf' })),
      }),
    ),
    Reference: t.Optional(t.String({ example: 'décla CFE' })),
    Title: t.Optional(t.String({ example: 'Facture décembre' })),
  }),
])

export const PSpaceRequestBodySchema = t.Object({
  Groups: t.Optional(
    t.UnionEnum(['tax', 'wealth management', 'legal'], {
      example: ['tax', 'legal'],
      default: undefined,
    }),
  ),
  Role: t.Optional(
    t.UnionEnum(['collaborator', 'manager'], { example: 'collaborator', default: undefined }),
  ),
})

export const PasswordRequestBodySchema = t.Object({
  Comment: t.Optional(t.String({ example: 'mon compte google' })),
  Designation: t.Optional(t.String({ example: 'compte google' })),
  Ident: t.Optional(t.String({ example: 'test' })),
  Link: t.Optional(t.String({ example: 'www.google.fr' })),
  Password: t.Optional(t.String({ example: 'azerty' })),
})

export const PaySlipRequestBodySchema = t.Union([
  t.Object({
    Begin: t.Optional(t.String({ example: '20160801' })),
    DocumentId: t.Optional(t.String({ example: 'PBUFBAUBF1531' })),
    EmployeeContributions: t.Optional(t.Number({ format: 'float', example: 2000.5 })),
    EmployerContributions: t.Optional(t.Number({ format: 'float', example: 400.5 })),
    End: t.Optional(t.String({ example: '20160831' })),
    FixedGrossAmount: t.Optional(t.Number({ format: 'float', example: 1352.63 })),
    NetAmount: t.Optional(t.Number({ format: 'float', example: 1005.63 })),
    TotalGrossAmount: t.Optional(t.Number({ format: 'float', example: 1548.63 })),
    Vacation: t.Optional(t.Number({ format: 'float', example: 20.5 })),
    VariableGrossAmount: t.Optional(t.Number({ format: 'float', example: 132.63 })),
  }),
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
        YearMonth: t.Optional(t.String({ example: 201902 })),
      }),
    ),
    Author: t.Optional(t.String({ example: 'Antoine Dupond' })),
    Begin: t.Optional(t.String({ example: '20160801' })),
    Code: t.Optional(t.String({ example: 'COD' })),
    Comment: t.Optional(t.String({ example: 'my document' })),
    Date: t.Optional(t.String({ example: '20161203' })),
    EmployeeContributions: t.Optional(t.Number({ format: 'float', example: 2000.5 })),
    EmployerContributions: t.Optional(t.Number({ format: 'float', example: 400.5 })),
    End: t.Optional(t.String({ example: '20160831' })),
    File: t.Optional(
      t.Object({
        Content64Encoded: t.Optional(t.String({ example: 'gjgjJ9FJA829H9HA18B' })),
        Name: t.Optional(t.String({ example: 'MonDocument.pdf' })),
      }),
    ),
    FixedGrossAmount: t.Optional(t.Number({ format: 'float', example: 1352.63 })),
    NetAmount: t.Optional(t.Number({ format: 'float', example: 1005.63 })),
    Title: t.Optional(t.String({ example: 'Facture décembre' })),
    TotalGrossAmount: t.Optional(t.Number({ format: 'float', example: 1548.63 })),
    Vacation: t.Optional(t.Number({ format: 'float', example: 20.5 })),
    VariableGrossAmount: t.Optional(t.Number({ format: 'float', example: 132.63 })),
  }),
])

export const PaySlipsRequestBodySchema = t.Array(
  t.Intersect([
    PaySlipSchema,
    t.Object({
      File: t.Optional(
        t.Object({
          Content64Encoded: t.Optional(t.String({ example: 'gjgjJ9FJA829H9HA18B' })),
          Name: t.Optional(t.String({ example: 'Ma fiche de salaire' })),
        }),
      ),
    }),
  ]),
)

export const PayrollRequestBodySchema = t.Union([
  t.Object({
    Begin: t.Optional(t.String({ example: '20160801' })),
    DocumentId: t.Optional(t.String({ example: 'PBUFBAUBF1531' })),
    EmployeeContributions: t.Optional(t.Number({ format: 'float', example: 1352.63 })),
    EmployerContributions: t.Optional(t.Number({ format: 'float', example: 132.63 })),
    End: t.Optional(t.String({ example: '20160831' })),
    NetAmount: t.Optional(t.Number({ format: 'float', example: 1005.63 })),
    TotalGrossAmount: t.Optional(t.Number({ format: 'float', example: 1548.63 })),
  }),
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
        YearMonth: t.Optional(t.String({ example: 201902 })),
      }),
    ),
    Author: t.Optional(t.String({ example: 'Antoine Dupond' })),
    Begin: t.Optional(t.String({ example: '20160801' })),
    Code: t.Optional(t.String({ example: 'COD' })),
    Comment: t.Optional(t.String({ example: 'my document' })),
    Date: t.Optional(t.String({ example: '20161203' })),
    EmployeeContributions: t.Optional(t.Number({ format: 'float', example: 1352.63 })),
    EmployerContributions: t.Optional(t.Number({ format: 'float', example: 132.63 })),
    End: t.Optional(t.String({ example: '20160831' })),
    File: t.Optional(
      t.Object({
        Content64Encoded: t.Optional(t.String({ example: 'gjgjJ9FJA829H9HA18B' })),
        Name: t.Optional(t.String({ example: 'MonDocument.pdf' })),
      }),
    ),
    NetAmount: t.Optional(t.Number({ format: 'float', example: 1005.63 })),
    Title: t.Optional(t.String({ example: 'Facture décembre' })),
    TotalGrossAmount: t.Optional(t.Number({ format: 'float', example: 1548.63 })),
  }),
])

export const PersonRequestBodySchema = t.Object({
  Address: t.Optional(
    t.Object({
      City: t.Optional(t.String({ example: 'Paris' })),
      Complement: t.Optional(t.String({ example: 'batiment A' })),
      Country: t.Optional(t.String({ example: 'France' })),
      Street: t.Optional(t.String({ example: '2, rue du chateau' })),
      ZipCode: t.Optional(t.String({ example: '75001' })),
    }),
  ),
  ArchivalDate: t.Optional(t.String({ example: '20160203' })),
  Birth: t.Optional(
    t.Object({
      Date: t.Optional(t.Integer({ maximum: 9007199254740991, example: 19671231 })),
      Place: t.Optional(t.String({ example: 'Lille' })),
    }),
  ),
  Comment: t.Optional(t.String({ example: 'my brother' })),
  Email: t.Optional(t.String({ example: 'bertrand@monmail.com' })),
  FirstName: t.Optional(t.String({ example: 'Bertrand' })),
  Mobile: t.Optional(t.String({ example: '+33606060606' })),
  Name: t.Optional(t.String({ example: 'Dupond' })),
  Sex: t.Optional(t.UnionEnum(['male', 'female'], { example: 'male', default: undefined })),
})

export const PortfolioRequestBodySchema = t.Object({
  About: t.Optional(t.String({ example: '<b> Mon premier dossier </b>' })),
  ArchivalDate: t.Optional(t.String({ example: '20160203' })),
  Designation: t.Optional(t.String({ example: 'My Portfolio' })),
  Home: t.Optional(t.Boolean({ example: 'yes' })),
  Keywords: t.Optional(t.Array(t.String(), { example: ['paris', 'comptabilité'] })),
  Level: t.Optional(
    t.UnionEnum(['confidential', 'regular', 'public'], {
      example: 'confidential',
      default: undefined,
    }),
  ),
  Name: t.Optional(t.String({ example: 'Dupond' })),
})

export const ProfessionalVehicleRequestBodySchema = t.Object({
  About: t.Optional(t.String({ example: '<b> Mon premier dossier </b>' })),
  Brand: t.Optional(t.String({ example: 'Renault' })),
  Comment: t.Optional(t.String({ example: 'Peugeot Lyon' })),
  CompanyTax: t.Optional(t.Boolean({ example: true })),
  DateIn: t.Optional(t.String({ example: '20201802' })),
  DateOut: t.Optional(t.String({ example: '20201802' })),
  Designation: t.Optional(t.String({ example: 'peugeot siège' })),
  Home: t.Optional(t.Boolean({ example: 'yes' })),
  Keywords: t.Optional(t.Array(t.String(), { example: ['paris', 'clio'] })),
  Level: t.Optional(
    t.UnionEnum(['confidential', 'regular', 'public'], {
      example: 'confidential',
      default: undefined,
    }),
  ),
  Model: t.Optional(t.String({ example: 'Clio' })),
  RegistrationDate: t.Optional(t.String({ example: '20181231' })),
  RegistrationNumber: t.Optional(t.String({ example: 'AA001AA' })),
  Type: t.Optional(t.String({ example: 'car' })),
  Value: t.Optional(t.Number({ example: 1500.23 })),
})

export const ProfileRequestBodySchema = t.Object({
  Birth: t.Optional(
    t.Object({
      City: t.Optional(t.String({ example: 'Créteil' })),
      Country: t.Optional(t.String({ example: 'FR' })),
      Date: t.Optional(t.String({ example: '19800101' })),
      ZipCode: t.Optional(t.String({ example: '94000' })),
    }),
  ),
  BirthName: t.Optional(t.String({ example: 'Dupond' })),
  Email: t.Optional(t.String({ example: 'paule@durand.fr' })),
  FirstName: t.Optional(t.String({ example: 'Paule' })),
  IDFile: t.Optional(
    t.Object({
      Content64Encoded: t.Optional(t.String({ example: 'PIHFPAH20FBIA=' })),
      Name: t.Optional(t.String({ example: 'id.png' })),
    }),
  ),
  Name: t.Optional(t.String({ example: 'Durand' })),
  Sex: t.Optional(t.UnionEnum(['male', 'female'], { default: undefined })),
})

export const ProviderRequestBodySchema = t.Object({
  About: t.Optional(t.String({ example: '<b> Mon premier dossier </b>' })),
  Comment: t.Optional(t.String({ example: 'pieces company' })),
  Designation: t.Optional(t.String({ example: 'client pièces détachées' })),
  End: t.Optional(t.String({ example: '20190101' })),
  Home: t.Optional(t.Boolean({ example: 'yes' })),
  Keywords: t.Optional(t.Array(t.String(), { example: ['paris', 'comptabilité'] })),
  Level: t.Optional(
    t.UnionEnum(['confidential', 'regular', 'public'], {
      example: 'confidential',
      default: undefined,
    }),
  ),
  ProviderNumber: t.Optional(t.String({ example: '13587449420F' })),
  Start: t.Optional(t.String({ example: '20180630' })),
})

export const RegistrationRequestBodySchema = t.Object({
  Code: t.Optional(t.String({ example: 'OJFOA' })),
  Secret: t.Optional(t.String({ example: 123456 })),
})

export const RequiredDocumentRequestBodySchema = t.Object({
  File: t.Optional(
    t.Object({
      Content64Encoded: t.Optional(t.String({ example: 'gjgjJ9FJA829H9HA18B' })),
      Name: t.Optional(t.String({ example: 'MonDocument.pdf' })),
    }),
  ),
})

export const SendInvitationRequestBodySchema = t.Object({
  Contact: t.Optional(t.String({ example: 'Dupond' })),
  Message: t.Optional(
    t.String({ example: "<p> Bienvenue dans l'espace de l'envtreprise SOCIETE </p>" }),
  ),
  Signature: t.Optional(t.String({ example: 'cordialement' })),
  Subject: t.Optional(t.String({ example: 'invitation sur le coffre' })),
})

export const SocialContractRequestBodySchema = t.Union([
  t.Object({
    ContractDate: t.Optional(t.String({ example: '20190202' })),
    ContractDuration: t.Optional(t.String({ example: '6 mois' })),
    ContractualChange: t.Optional(t.String({ example: 'augmentation' })),
    DocumentId: t.Optional(t.String({ example: 'PBUFBAUBF1531' })),
    Position: t.Optional(t.String({ example: 'cadre' })),
    WageDevelopments: t.Optional(t.Number({ format: 'float', example: 1548.63 })),
  }),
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
        YearMonth: t.Optional(t.String({ example: 201902 })),
      }),
    ),
    Author: t.Optional(t.String({ example: 'Antoine Dupond' })),
    Code: t.Optional(t.String({ example: 'COD' })),
    Comment: t.Optional(t.String({ example: 'my document' })),
    ContractDate: t.Optional(t.String({ example: '20190202' })),
    ContractDuration: t.Optional(t.String({ example: '6 mois' })),
    ContractualChange: t.Optional(t.String({ example: 'augmentation' })),
    Date: t.Optional(t.String({ example: '20161203' })),
    File: t.Optional(
      t.Object({
        Content64Encoded: t.Optional(t.String({ example: 'gjgjJ9FJA829H9HA18B' })),
        Name: t.Optional(t.String({ example: 'MonDocument.pdf' })),
      }),
    ),
    Position: t.Optional(t.String({ example: 'cadre' })),
    Title: t.Optional(t.String({ example: 'Facture décembre' })),
    WageDevelopments: t.Optional(t.Number({ format: 'float', example: 1548.63 })),
  }),
])

export const SocialDeclarationRequestBodySchema = t.Union([
  t.Object({
    Amount: t.Optional(t.Number({ format: 'float', example: 132.63 })),
    DeclarationDate: t.Optional(t.String({ example: '20160801' })),
    DocumentId: t.Optional(t.String({ example: 'PBUFBAUBF1531' })),
  }),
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
        YearMonth: t.Optional(t.String({ example: 201902 })),
      }),
    ),
    Amount: t.Optional(t.Number({ format: 'float', example: 132.63 })),
    Author: t.Optional(t.String({ example: 'Antoine Dupond' })),
    Code: t.Optional(t.String({ example: 'COD' })),
    Comment: t.Optional(t.String({ example: 'my document' })),
    Date: t.Optional(t.String({ example: '20161203' })),
    DeclarationDate: t.Optional(t.String({ example: '20160801' })),
    File: t.Optional(
      t.Object({
        Content64Encoded: t.Optional(t.String({ example: 'gjgjJ9FJA829H9HA18B' })),
        Name: t.Optional(t.String({ example: 'MonDocument.pdf' })),
      }),
    ),
    Title: t.Optional(t.String({ example: 'Facture décembre' })),
  }),
])

export const SocialRegimeRequestBodySchema = t.Object({
  About: t.Optional(t.String({ example: '<b> Mon premier dossier </b>' })),
  Comment: t.Optional(t.String({ example: 'pieces company' })),
  Designation: t.Optional(t.String({ example: 'client pièces détachées' })),
  End: t.Optional(t.String({ example: '20190101' })),
  Home: t.Optional(t.Boolean({ example: 'yes' })),
  Keywords: t.Optional(t.Array(t.String(), { example: ['paris', 'comptabilité'] })),
  Level: t.Optional(
    t.UnionEnum(['confidential', 'regular', 'public'], {
      example: 'confidential',
      default: undefined,
    }),
  ),
  Periodicity: t.Optional(
    t.UnionEnum(['monthly', 'quarterly', 'half-yearly', 'annual', 'null'], {
      example: 'monthly',
      default: undefined,
    }),
  ),
  Start: t.Optional(t.String({ example: '20180630' })),
  Type: t.Optional(
    t.UnionEnum(['mandatory', 'optional', 'null'], { example: 'mandatory', default: undefined }),
  ),
})

export const SpaceRequestBodySchema = t.Object({
  LegalStatut: t.Optional(t.String({ example: 'SA' })),
  Logo: t.Optional(
    t.Object({
      Content64Encoded: t.Optional(t.String({ example: 'NIFHAZFA07GA=' })),
      Name: t.Optional(t.String({ example: 'toto.png' })),
    }),
  ),
  Name: t.Optional(t.String({ example: 'Mon Entreprise' })),
  RegistrationNumber: t.Optional(t.String({ example: 5146486846 })),
  TemplateSpaceId: t.Optional(t.String({ example: 'PKOJOFOFKAOKF' })),
  Type: t.Optional(
    t.UnionEnum(['enterprise', 'company', 'association'], {
      example: 'company',
      default: undefined,
    }),
  ),
})

export const StatusRequestBodySchema = t.Object({
  Code: t.Optional(t.String({ example: 'COD' })),
  Comment: t.Optional(t.String({ example: 'my first code' })),
  Label: t.Optional(t.String({ example: 'code 1' })),
})

export const TaxContractRequestBodySchema = t.Object({
  About: t.Optional(t.String({ example: '<b> Mon premier dossier </b>' })),
  Comment: t.Optional(t.String({ example: 'ogm of the company' })),
  Designation: t.Optional(t.String({ example: 'année 2019' })),
  End: t.Optional(t.String({ example: '20181231' })),
  Home: t.Optional(t.Boolean({ example: 'yes' })),
  Keywords: t.Optional(t.Array(t.String(), { example: ['paris', 'comptabilité'] })),
  Level: t.Optional(
    t.UnionEnum(['confidential', 'regular', 'public'], {
      example: 'confidential',
      default: undefined,
    }),
  ),
  Start: t.Optional(t.String({ example: '20180101' })),
})

export const VATDeclarationRequestBodySchema = t.Union([
  t.Object({
    Begin: t.Optional(t.String({ example: '20160801' })),
    CollectedVAT: t.Optional(t.Number({ format: 'float', example: 1548.63 })),
    CreditVAT: t.Optional(t.Number({ format: 'float', example: 400.5 })),
    DeductibleVAT: t.Optional(t.Number({ format: 'float', example: 20.5 })),
    DocumentId: t.Optional(t.String({ example: 'PBUFBAUBF1531' })),
    End: t.Optional(t.String({ example: '20160831' })),
    ExemptTurnover: t.Optional(t.Number({ format: 'float', example: 132.63 })),
    Number: t.Optional(t.String({ example: '153126' })),
    PayableVAT: t.Optional(t.Number({ format: 'float', example: 2000.5 })),
    TaxableTurnover: t.Optional(t.Number({ format: 'float', example: 1352.63 })),
  }),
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
        YearMonth: t.Optional(t.String({ example: 201902 })),
      }),
    ),
    Author: t.Optional(t.String({ example: 'Antoine Dupond' })),
    Begin: t.Optional(t.String({ example: '20160801' })),
    Code: t.Optional(t.String({ example: 'COD' })),
    CollectedVAT: t.Optional(t.Number({ format: 'float', example: 1548.63 })),
    Comment: t.Optional(t.String({ example: 'my document' })),
    CreditVAT: t.Optional(t.Number({ format: 'float', example: 400.5 })),
    Date: t.Optional(t.String({ example: '20161203' })),
    DeductibleVAT: t.Optional(t.Number({ format: 'float', example: 20.5 })),
    End: t.Optional(t.String({ example: '20160831' })),
    ExemptTurnover: t.Optional(t.Number({ format: 'float', example: 132.63 })),
    File: t.Optional(
      t.Object({
        Content64Encoded: t.Optional(t.String({ example: 'gjgjJ9FJA829H9HA18B' })),
        Name: t.Optional(t.String({ example: 'MonDocument.pdf' })),
      }),
    ),
    Number: t.Optional(t.String({ example: '153126' })),
    PayableVAT: t.Optional(t.Number({ format: 'float', example: 2000.5 })),
    TaxableTurnover: t.Optional(t.Number({ format: 'float', example: 1352.63 })),
    Title: t.Optional(t.String({ example: 'Facture décembre' })),
  }),
])

export const VersionRequestBodySchema = t.Object({
  Author: t.Optional(t.String({ example: 'Antoine Dupond' })),
  Code: t.Optional(t.String({ example: 'COD' })),
  Comment: t.Optional(t.String({ example: 'my document' })),
  Date: t.Optional(t.String({ example: '20161203' })),
  File: t.Optional(
    t.Object({
      Content64Encoded: t.Optional(t.String({ example: 'gjgjJ9FJA829H9HA18B' })),
      Name: t.Optional(t.String({ example: 'MonDocument.pdf' })),
    }),
  ),
  Title: t.Optional(t.String({ example: 'Facture décembre' })),
})

export const ZipRequestBodySchema = t.Object({
  DocumentId: t.Optional(t.Array(t.String({ example: 'POFA872498' }))),
})
