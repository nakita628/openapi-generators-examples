import { t } from 'elysia'
import {
  AccessSchema,
  AccountingSchema,
  AccountingYearSchema,
  BankSchema,
  BankStatementSchema,
  BusinessGroupSchema,
  CollectiveDecisionSchema,
  CompanyEntitySchema,
  ContractSchema,
  ContractualDocumentSchema,
  ContractualRelationshipSchema,
  CorporateTaxDeclarationSchema,
  CustomerSchema,
  DocumentSchema,
  EmployeeSchema,
  EmployerSchema,
  ExpenseProofSchema,
  ExpenseReportSchema,
  FolderSchema,
  FollowUpSchema,
  GroupSchema,
  InsuranceSchema,
  InvoiceSchema,
  LegalSchema,
  LoanSchema,
  MessageSchema,
  OtherTaxSchema,
  PasswordSchema,
  PaySlipSchema,
  PayrollSchema,
  PersonSchema,
  PortfolioSchema,
  ProfessionalVehicleSchema,
  ProviderSchema,
  SectionSchema,
  SessionSchema,
  SocialContractSchema,
  SocialDeclarationSchema,
  SocialRegimeSchema,
  SpaceSchema,
  SpacesInvoicingSchema,
  TaxContractSchema,
  TriggerSchema,
  VATDeclarationSchema,
} from './schemas'

export const AccountingResponseSchema = t.Array(AccountingSchema)

export const AccountingYearResponseSchema = t.Array(
  t.Intersect([
    AccountingYearSchema,
    t.Object({ Id: t.Optional(t.String({ example: 'P45IHFA' })) }),
  ]),
)

export const AccountingsJournalResponseSchema = t.Array(
  t.Object({
    AccountingDate: t.Optional(t.String({ example: '20181123' })),
    AccountingDocumentId: t.Optional(t.String({ example: 'P0I4UIBH91' })),
    Class: t.Optional(t.String({ example: 'invoice' })),
    Code: t.Optional(t.String({ example: 'delivered' })),
    DeliveryDate: t.Optional(t.String({ example: '20181123082356' })),
    Id: t.Optional(t.String({ example: 'PJDAKAZ9299' })),
    Number: t.Optional(t.Integer({ maximum: 9007199254740991, example: 12 })),
    TargetFolder: t.Optional(
      t.Object({
        Id: t.Optional(t.String({ example: 'P90742HB' })),
        Name: t.Optional(t.String({ example: 'Exercice clos le' })),
      }),
    ),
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
    YearMonth: t.Optional(t.String({ example: '201811' })),
  }),
)

export const BankResponseSchema = t.Array(BankSchema)

export const BankStatementResponseSchema = t.Array(BankStatementSchema)

export const BusinessGroupResponseSchema = t.Array(BusinessGroupSchema)

export const CollectiveDecisionResponseSchema = t.Array(
  t.Intersect([
    CollectiveDecisionSchema,
    t.Object({ Id: t.Optional(t.String({ example: 'P45IHFA' })) }),
  ]),
)

export const CompanyEntityResponseSchema = t.Array(CompanyEntitySchema)

export const ContractResponseSchema = t.Array(ContractSchema)

export const ContractingCustomerResponseSchema = t.Array(
  t.Intersect([
    CustomerSchema,
    t.Object({
      Contracting: t.Optional(
        t.Object({
          Id: t.Optional(t.String({ example: 'P12345' })),
          Type: t.Optional(t.String({ example: 'Person' })),
        }),
      ),
    }),
  ]),
)

export const ContractingPartnerResponseSchema = t.Array(
  t.Object({
    Class: t.Optional(
      t.UnionEnum(['CompanyEntity', 'Person'], { example: 'Person', default: undefined }),
    ),
    Id: t.Optional(t.String({ example: 'P12345' })),
    Role: t.Optional(t.String({ example: 'employee' })),
  }),
)

export const ContractingSpaceResponseSchema = t.Object({
  SpaceId: t.Optional(t.String({ example: 'P12345' })),
})

export const ContractualRelationshipResponseSchema = t.Array(ContractualRelationshipSchema)

export const ContractualDocumentResponseSchema = t.Array(ContractualDocumentSchema)

export const CorporateTaxDeclarationResponseSchema = t.Array(CorporateTaxDeclarationSchema)

export const CurrentDocumentResponseSchema = t.Object({
  Author: t.Optional(t.String({ example: 'Antoine Dupond' })),
  Class: t.Optional(t.Array(t.String({ example: ['Contract', 'Invoice'] }))),
  Code: t.Optional(t.String({ example: 'COD' })),
  Comment: t.Optional(t.String({ example: 'my document' })),
  Date: t.Optional(t.String({ example: '20161203' })),
  Extension: t.Optional(t.String({ example: 'png' })),
  Id: t.Optional(t.String({ example: 'P45IHFA' })),
  Title: t.Optional(t.String({ example: 'Facture décembre' })),
})

export const CustomerResponseSchema = t.Array(CustomerSchema)

export const DeliveriesJournalResponseSchema = t.Array(
  t.Object({
    Author: t.Optional(t.String({ example: 'Dupond' })),
    Class: t.Optional(t.String({ example: 'invoice' })),
    DeleteDate: t.Optional(t.String({ example: '20220223' })),
    DeliveryDate: t.Optional(t.String({ example: '20181123082356' })),
    Id: t.Optional(t.String({ example: 'PJDAKAZ9299' })),
    Number: t.Optional(t.Integer({ maximum: 9007199254740991, example: 12 })),
    TargetFolder: t.Optional(
      t.Object({
        Id: t.Optional(t.String({ example: 'P90742HB' })),
        Name: t.Optional(t.String({ example: 'Exercice clos le' })),
      }),
    ),
  }),
)

export const DetailsResponseSchema = t.Array(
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
    Designation: t.Optional(t.String({ example: 'Office' })),
    Email: t.Optional(t.Array(t.String({ example: ['bertrand@monmail.com'] }))),
    Phone: t.Optional(t.Array(t.String({ example: ['+33606060606'] }))),
  }),
)

export const DocumentResponseSchema = t.Array(DocumentSchema)

export const DocumentDataResponseSchema = t.Array(
  t.Intersect([DocumentSchema, t.Object({ Extend: t.Optional(t.Object({})) })]),
)

export const DocumentSearchResponseSchema = t.Array(
  t.Object({
    Author: t.Optional(t.String({ example: 'Antoine Dupond' })),
    Code: t.Optional(t.String({ example: 'COD' })),
    Comment: t.Optional(t.String({ example: 'my document' })),
    Date: t.Optional(t.String({ example: '20161203' })),
    Extension: t.Optional(t.String({ example: 'pdf' })),
    Folders: t.Optional(
      t.Array(
        t.Object({
          Id: t.Optional(t.String({ example: 'PHFIHA393' })),
          Name: t.Optional(t.String({ example: 'My Folder' })),
        }),
      ),
    ),
    Id: t.Optional(t.String({ example: 'P45IHFA' })),
    Title: t.Optional(t.String({ example: 'Facture décembre' })),
  }),
)

export const EmployeeResponseSchema = t.Array(EmployeeSchema)

export const EmployerResponseSchema = t.Array(EmployerSchema)

export const ExpenseProofResponseSchema = t.Array(ExpenseProofSchema)

export const ExpenseReportResponseSchema = t.Array(ExpenseReportSchema)

export const FolderResponseSchema = t.Array(FolderSchema)

export const FollowUpResponseSchema = FollowUpSchema

export const GroupResponseSchema = t.Array(GroupSchema)

export const InsuranceResponseSchema = t.Array(InsuranceSchema)

export const InvoiceResponseSchema = t.Array(InvoiceSchema)

export const LegalEntityFollowResponseSchema = t.Object({
  Class: t.Optional(
    t.UnionEnum(['CompanyEntity', 'Person'], { example: 'Person', default: undefined }),
  ),
  Id: t.Optional(t.String({ example: 'P12345' })),
})

export const LoanResponseSchema = t.Array(LoanSchema)

export const LogsResponseSchema = t.Object({ Enabled: t.Optional(t.Boolean({ example: true })) })

export const MailingResponseSchema = t.Object({
  PageNb: t.Optional(t.Number({ example: 2 })),
  Price: t.Optional(t.String({ example: '1.37' })),
})

export const MenusResponseSchema = t.Object({
  Folders: t.Optional(
    t.Array(
      t.Object({
        Id: t.Optional(t.String({ example: 'PIHDOIAH81' })),
        Name: t.Optional(t.String({ example: 'My Folder' })),
      }),
    ),
  ),
  Workbooks: t.Optional(t.Array(t.String({ example: 'customer' }))),
})

export const MessageResponseSchema = t.Array(MessageSchema)

export const NSDResponseSchema = t.Array(
  t.Intersect([
    PayrollSchema,
    t.Object({ PayrollId: t.Optional(t.String({ example: 'PJOFAP2089' })) }),
  ]),
)

export const OneAccessResponseSchema = t.Intersect([AccessSchema, FolderSchema])

export const OneAccessDocumentResponseSchema = t.Object({
  Access: t.Optional(
    t.Array(
      t.Object({
        DownloadedOn: t.Optional(t.String({ example: '20210205' })),
        FirstName: t.Optional(t.String({ example: 'Martin' })),
        Name: t.Optional(t.String({ example: 'Dupond' })),
        SeenOn: t.Optional(t.String({ example: '20180201' })),
      }),
    ),
  ),
  Author: t.Optional(t.String({ example: 'Antoine Dupond' })),
  Class: t.Optional(t.Array(t.String({ example: ['Contract', 'Invoice'] }))),
  Code: t.Optional(t.String({ example: 'COD' })),
  Comment: t.Optional(t.String({ example: 'my document' })),
  Date: t.Optional(t.String({ example: '20161203' })),
  Extension: t.Optional(t.String({ example: 'png' })),
  Id: t.Optional(t.String({ example: 'P45IHFA' })),
  Title: t.Optional(t.String({ example: 'Facture décembre' })),
})

export const OneAccountingResponseSchema = t.Object({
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
  Class: t.Optional(t.Array(t.String({ example: ['Contract', 'Invoice'] }))),
  Code: t.Optional(t.String({ example: 'COD' })),
  Comment: t.Optional(t.String({ example: 'my document' })),
  Date: t.Optional(t.String({ example: '20161203' })),
  Extension: t.Optional(t.String({ example: 'png' })),
  Id: t.Optional(t.String({ example: 'P45IHFA' })),
  Title: t.Optional(t.String({ example: 'Facture décembre' })),
})

export const OneBankResponseSchema = BankSchema

export const OneBusinessGroupResponseSchema = t.Intersect([
  BusinessGroupSchema,
  t.Object({ Id: t.Optional(t.String({ example: 'P45IHFA' })) }),
  t.Object({ ModificationDate: t.Optional(t.String({ example: '20190325125042' })) }),
])

export const OneCompanyEntityResponseSchema = CompanyEntitySchema

export const OneContractualRelationshipResponseSchema = ContractualRelationshipSchema

export const OneCustomerResponseSchema = t.Intersect([
  CustomerSchema,
  t.Object({
    Actors: t.Optional(
      t.Array(
        t.Object({
          Active: t.Optional(t.String({ example: 'no' })),
          IsAdmin: t.Optional(t.String({ example: 'yes' })),
          MemberId: t.Optional(t.String({ example: 'P12345' })),
          Name: t.Optional(t.String({ example: 'Antoine Dupond' })),
          Role: t.Optional(t.String({ example: 'collaborator' })),
        }),
      ),
    ),
    ClientSpaceId: t.Optional(t.String({ example: 'PDHIADHIA' })),
    PortfolioId: t.Optional(t.String({ example: 'PJFAIOJFR' })),
    SecondaryPortfolioIds: t.Optional(t.Array(t.String({ example: 'PJFAIOJFR' }))),
  }),
])

export const OneDocumentResponseSchema = t.Object({
  Author: t.Optional(t.String({ example: 'Antoine Dupond' })),
  Class: t.Optional(t.Array(t.String(), { example: ['Contract', 'Invoice'] })),
  Code: t.Optional(t.String({ example: 'COD' })),
  Comment: t.Optional(t.String({ example: 'my document' })),
  Date: t.Optional(t.String({ example: '20161203' })),
  Extension: t.Optional(t.String({ example: 'png' })),
  File: t.Optional(t.Object({ Content64Encoded: t.Optional(t.String({ example: 'JFOJAOJF=' })) })),
  Id: t.Optional(t.String({ example: 'P45IHFA' })),
  Title: t.Optional(t.String({ example: 'Facture décembre' })),
})

export const OneDocumentFoldersResponseSchema = t.Object({
  Author: t.Optional(t.String({ example: 'Antoine Dupond' })),
  Class: t.Optional(t.Array(t.String({ example: ['Contract', 'Invoice'] }))),
  Code: t.Optional(t.String({ example: 'COD' })),
  Comment: t.Optional(t.String({ example: 'my document' })),
  Date: t.Optional(t.String({ example: '20161203' })),
  Extension: t.Optional(t.String({ example: 'png' })),
  FolderDate: t.Optional(t.String({ example: '20161203' })),
  Folders: t.Optional(
    t.Array(
      t.Object({
        Id: t.Optional(t.String({ example: 'PHFIHA393' })),
        Name: t.Optional(t.String({ example: 'My Folder' })),
      }),
    ),
  ),
  Id: t.Optional(t.String({ example: 'P45IHFA' })),
  Title: t.Optional(t.String({ example: 'Facture décembre' })),
})

export const OneEmployeeResponseSchema = EmployeeSchema

export const OneFolderResponseSchema = t.Intersect([
  FolderSchema,
  t.Object({ Id: t.Optional(t.String({ example: 'T45IHFA' })) }),
  t.Object({ ModificationDate: t.Optional(t.String({ example: '20190325125042' })) }),
])

export const OneGroupResponseSchema = t.Intersect([
  GroupSchema,
  t.Object({
    Accesses: t.Optional(
      t.Object({
        Id: t.Optional(t.String({ example: 'PAHIA1564165' })),
        Name: t.Optional(t.String({ example: 'Social' })),
        Right: t.Optional(t.UnionEnum(['read', 'write'], { example: 'read', default: undefined })),
      }),
    ),
    Persons: t.Optional(t.Object({ MemberId: t.Optional(t.String({ example: 'PAHIA1564165' })) })),
  }),
])

export const OneInsuranceResponseSchema = InsuranceSchema

export const OneLegalResponseSchema = LegalSchema

export const OneLoanResponseSchema = LoanSchema

export const OneMessageResponseSchema = t.Intersect([
  MessageSchema,
  t.Object({ Id: t.Optional(t.String({ example: 'T45IHFA' })) }),
  t.Object({ ModificationDate: t.Optional(t.String({ example: '20190325125042' })) }),
])

export const OneNSDResponseSchema = t.Intersect([
  PayrollSchema,
  t.Object({ PayrollId: t.Optional(t.String({ example: 'PJOFAP2089' })) }),
])

export const OnePasswordResponseSchema = t.Intersect([
  PasswordSchema,
  t.Object({ Id: t.Optional(t.String({ example: 'T45IHFA' })) }),
])

export const OnePersonResponseSchema = t.Intersect([
  PersonSchema,
  t.Object({ Id: t.Optional(t.String({ example: 'T45IHFA' })) }),
  t.Object({ ModificationDate: t.Optional(t.String({ example: '20190325125042' })) }),
  t.Object({ MemberId: t.Optional(t.String({ example: 'P1A6FD090A' })) }),
])

export const OneProviderResponseSchema = ProviderSchema

export const OneSocialRegimeResponseSchema = SocialRegimeSchema

export const OneSpaceResponseSchema = t.Object({
  Id: t.Optional(t.String({ example: 'P12345' })),
  ModificationDate: t.Optional(t.String({ example: '20190325125042' })),
  Name: t.Optional(t.String({ example: 'Mon Entreprise' })),
  Type: t.Optional(
    t.UnionEnum(['private', 'enterprise', 'company', 'association'], {
      example: 'company',
      default: undefined,
    }),
  ),
})

export const OneSpaceWithExtendResponseSchema = t.Object({
  Extend: t.Optional(t.Object({}, { example: { test: 'test' } })),
  Id: t.Optional(t.String({ example: 'P12345' })),
  ModificationDate: t.Optional(t.String({ example: '20190325125042' })),
  Name: t.Optional(t.String({ example: 'Mon Entreprise' })),
  Type: t.Optional(
    t.UnionEnum(['private', 'enterprise', 'company', 'association'], {
      example: 'company',
      default: undefined,
    }),
  ),
})

export const OneSpaceWithLogoResponseSchema = SpaceSchema

export const OtherTaxResponseSchema = t.Array(OtherTaxSchema)

export const PartialProfileResponseSchema = t.Object({
  Birth: t.Optional(
    t.Object({
      City: t.Optional(t.String({ example: 'Créteil' })),
      Country: t.Optional(t.String({ example: 'FR' })),
      Date: t.Optional(t.String({ example: '19800101' })),
      ZipCode: t.Optional(t.String({ example: '94000' })),
    }),
  ),
  BirthName: t.Optional(t.String({ example: 'Dupond' })),
  FirstName: t.Optional(t.String({ example: 'Paule' })),
  Name: t.Optional(t.String({ example: 'Durand' })),
  PrivateSpaceId: t.Optional(t.String({ example: 'PFJAOJHFA' })),
  Sex: t.Optional(t.UnionEnum(['male', 'female'], { default: undefined })),
  Status: t.Optional(
    t.UnionEnum(['validated', 'not validated'], { example: 'Person', default: undefined }),
  ),
})

export const PasswordResponseSchema = t.Array(
  t.Intersect([PasswordSchema, t.Object({ Id: t.Optional(t.String({ example: 'TJVPJAJJAFA' })) })]),
)

export const PaySlipResponseSchema = t.Array(PaySlipSchema)

export const PayrollResponseSchema = t.Array(PayrollSchema)

export const PersonResponseSchema = t.Array(PersonSchema)

export const PersonAccessResponseSchema = t.Array(
  t.Object({
    Active: t.Optional(t.String({ example: 'no' })),
    IsAdmin: t.Optional(t.String({ example: 'yes' })),
    MemberId: t.Optional(t.String({ example: 'P12345' })),
    Name: t.Optional(t.String({ example: 'Antoine Dupond' })),
    Role: t.Optional(t.String({ example: 'collaborator' })),
  }),
)

export const PortfoliosResponseSchema = t.Array(
  t.Intersect([PortfolioSchema, t.Object({ Id: t.Optional(t.String({ example: 'P45IHFA' })) })]),
)

export const ProfessionalVehicleResponseSchema = t.Array(
  t.Intersect([
    ProfessionalVehicleSchema,
    t.Object({ Id: t.Optional(t.String({ example: 'P45IHFA' })) }),
  ]),
)

export const ProfileResponseSchema = t.Object({
  Birth: t.Optional(
    t.Object({
      City: t.Optional(t.String({ example: 'Créteil' })),
      Country: t.Optional(t.String({ example: 'FR' })),
      Date: t.Optional(t.String({ example: '19800101' })),
      ZipCode: t.Optional(t.String({ example: '94000' })),
    }),
  ),
  BirthName: t.Optional(t.String({ example: 'Dupond' })),
  FirstName: t.Optional(t.String({ example: 'Paule' })),
  IDFile: t.Optional(
    t.Object({ Content64Encoded: t.Optional(t.String({ example: 'PKDJFAJAFA' })) }),
  ),
  Name: t.Optional(t.String({ example: 'Durand' })),
  PrivateSpaceId: t.Optional(t.String({ example: 'PFJAOJHFA' })),
  Sex: t.Optional(t.UnionEnum(['male', 'female'], { default: undefined })),
  Status: t.Optional(
    t.UnionEnum(['validated', 'not validated'], { example: 'Person', default: undefined }),
  ),
})

export const ProviderResponseSchema = t.Array(ProviderSchema)

export const RegistrationResponseSchema = t.Union([
  t.Object({ Message: t.Optional(t.String({ example: 'Contacter Antoine Dupond' })) }),
  t.Object({ url: t.Optional(t.String({ example: 'https://www.google.com' })) }),
])

export const RequiredDocumentResponseSchema = t.Array(
  t.Object({
    Comment: t.Optional(t.String({ example: 'recto verso' })),
    Date: t.Optional(t.String({ example: '20161203' })),
    DocIds: t.Optional(t.Array(t.String({ example: ['PIHFAHAF', 'PPJFAJHFHR94982'] }))),
    Id: t.Optional(t.String({ example: 'TPKAZ9299' })),
    Name: t.Optional(t.String({ example: 'passeport' })),
    Status: t.Optional(t.UnionEnum(['waiting', 'validated', 'ended'], { default: undefined })),
  }),
)

export const SearchResponseSchema = t.Object({
  Count: t.Optional(
    t.Array(
      t.Object({
        Class: t.Optional(
          t.UnionEnum(['Document', 'Message', 'Folder'], { example: 'Folder', default: undefined }),
        ),
        Count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 3 })),
      }),
    ),
  ),
  Results: t.Optional(
    t.Array(
      t.Object({
        Class: t.Optional(
          t.UnionEnum(['Document', 'Message', 'Folder'], { example: 'Folder', default: undefined }),
        ),
        Extract: t.Optional(
          t.Object({
            Text: t.Optional(t.String({ example: 'le dossier social' })),
            Where: t.Optional(t.String({ example: 'Content' })),
          }),
        ),
        Id: t.Optional(t.String({ example: 'P94901' })),
        Label: t.Optional(t.String({ example: 'Document 1' })),
        Location: t.Optional(t.Array(t.String({ example: 'Document 1' }))),
        Score: t.Optional(t.Number({ example: 15.5656 })),
        Specific: t.Optional(t.Object({ Extension: t.Optional(t.String({ example: 'pdf' })) })),
      }),
    ),
  ),
  TotalCount: t.Optional(t.Integer({ maximum: 9007199254740991, example: 3 })),
})

export const SectionResponseSchema = t.Array(
  t.Intersect([SectionSchema, t.Object({ Type: t.Optional(t.String({ example: 'About' })) })]),
)

export const SessionResponseSchema = SessionSchema

export const SocialContractResponseSchema = t.Array(SocialContractSchema)

export const SocialDeclarationResponseSchema = t.Array(SocialDeclarationSchema)

export const SocialRegimeResponseSchema = t.Array(SocialRegimeSchema)

export const SpaceResponseSchema = t.Array(
  t.Object({
    Id: t.Optional(t.String({ example: 'P12345' })),
    ModificationDate: t.Optional(t.String({ example: '20190325125042' })),
    Name: t.Optional(t.String({ example: 'Mon Entreprise' })),
    RegistrationNumber: t.Optional(t.String({ example: '123456' })),
    Type: t.Optional(
      t.UnionEnum(['private', 'enterprise', 'company', 'association'], {
        example: 'company',
        default: undefined,
      }),
    ),
  }),
)

export const SpaceMenusResponseSchema = t.Object({
  Menus: t.Optional(
    t.Array(
      t.Object({
        Class: t.Optional(t.String({ example: 'Customer' })),
        Id: t.Optional(t.String({ example: '/F/Piozhgzihgiahgoi' })),
        Name: t.Optional(t.String({ example: 'My Folder' })),
      }),
    ),
  ),
  SpaceId: t.Optional(t.String({ example: 'PFHIAH4684' })),
  SpaceName: t.Optional(t.String({ example: 'Mon entreprise' })),
})

export const SpaceMenusAllResponseSchema = t.Object({
  BusinessGroup: t.Optional(
    t.Object({
      Id: t.Optional(t.String({ example: 'Piozhgzihgiahgoi' })),
      Name: t.Optional(t.String({ example: 'My BusinessGroup' })),
    }),
  ),
  Menus: t.Optional(
    t.Array(
      t.Object({
        Class: t.Optional(t.String({ example: 'Customer' })),
        Id: t.Optional(t.String({ example: '/F/Piozhgzihgiahgoi' })),
        Name: t.Optional(t.String({ example: 'My Folder' })),
      }),
    ),
  ),
  SpaceId: t.Optional(t.String({ example: 'PFHIAH4684' })),
  SpaceName: t.Optional(t.String({ example: 'Mon entreprise' })),
})

export const SpaceOneMenusResponseSchema = t.Object({
  Label: t.Optional(t.String({ example: 'Dossier banque' })),
  MenuId: t.Optional(t.String({ example: 'PFHIAH4684' })),
  Pictogram: t.Optional(t.String({ example: 'KPFJAPFJKA' })),
  SubMenus: t.Optional(
    t.Array(
      t.Object({
        Label: t.Optional(t.String({ example: 'Dossier banque' })),
        MenuId: t.Optional(t.String({ example: '/F/Piozhgzihgiahgoi' })),
        Pictogram: t.Optional(t.String({ example: 'KPFJAPFJKA' })),
      }),
    ),
  ),
})

export const SpacesInvoicingResponseSchema = t.Array(SpacesInvoicingSchema)

export const StatusResponseSchema = t.Array(
  t.Object({
    Code: t.Optional(t.String({ example: 'COD' })),
    Comment: t.Optional(t.String({ example: 'my first code' })),
    Label: t.Optional(t.String({ example: 'code 1' })),
  }),
)

export const SumInvoiceResponseSchema = t.Object({
  BeforeVAT: t.Optional(t.Number({ example: 1229.5 })),
  InclVAT: t.Optional(t.Number({ example: 1329.5 })),
  VAT: t.Optional(t.Number({ example: 29.5 })),
})

export const TaxContractResponseSchema = t.Array(
  t.Intersect([TaxContractSchema, t.Object({ Id: t.Optional(t.String({ example: 'P45IHFA' })) })]),
)

export const TriggersResponseSchema = t.Array(TriggerSchema)

export const VATDeclarationResponseSchema = t.Array(VATDeclarationSchema)
