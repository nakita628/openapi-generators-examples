import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AccessSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(v.string(), v.metadata({ examples: ['T45IHFA'] })),
      Right: v.pipe(v.picklist(['write', 'read', 'none']), v.metadata({ examples: ['write'] })),
    }),
  ),
  v.metadata({ ref: 'Access' }),
)

export type Access = v.InferOutput<typeof AccessSchema>

export const DocumentSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Document' }),
)

export type Document = v.InferOutput<typeof DocumentSchema>

export const AccountingSchema = v.pipe(
  v.intersect([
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
  ]),
  v.metadata({ ref: 'Accounting' }),
)

export type Accounting = v.InferOutput<typeof AccountingSchema>

export const FolderSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Folder' }),
)

export type Folder = v.InferOutput<typeof FolderSchema>

export const AccountingYearSchema = v.pipe(
  v.intersect([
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
  ]),
  v.metadata({ ref: 'AccountingYear' }),
)

export type AccountingYear = v.InferOutput<typeof AccountingYearSchema>

export const ContractSchema = v.pipe(
  v.intersect([
    FolderSchema,
    v.partial(
      v.object({
        Comment: v.pipe(v.string(), v.metadata({ examples: ['pieces company'] })),
        End: v.pipe(v.string(), v.metadata({ examples: ['20190101'] })),
        Start: v.pipe(v.string(), v.metadata({ examples: ['20180630'] })),
      }),
    ),
  ]),
  v.metadata({ ref: 'Contract' }),
)

export type Contract = v.InferOutput<typeof ContractSchema>

export const BankSchema = v.pipe(
  v.intersect([
    ContractSchema,
    v.partial(
      v.object({
        ContractReference: v.pipe(v.string(), v.metadata({ examples: ['13587449420F'] })),
        Designation: v.pipe(v.string(), v.metadata({ examples: ['banque prêt entreprise'] })),
      }),
    ),
  ]),
  v.metadata({ ref: 'Bank' }),
)

export type Bank = v.InferOutput<typeof BankSchema>

export const BankStatementSchema = v.pipe(
  v.intersect([
    DocumentSchema,
    v.partial(
      v.object({
        AccountedOn: v.pipe(v.string(), v.metadata({ examples: [20201231] })),
        Balance: v.pipe(v.number(), v.metadata({ examples: [1352.63] })),
        Number: v.pipe(v.number(), v.metadata({ examples: ['10015848'] })),
        StatementDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
      }),
    ),
  ]),
  v.metadata({ ref: 'BankStatement' }),
)

export type BankStatement = v.InferOutput<typeof BankStatementSchema>

export const BusinessGroupSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(v.string(), v.metadata({ examples: ['P45IHFA'] })),
      ModificationDate: v.pipe(v.string(), v.metadata({ examples: ['20190325125042'] })),
      Name: v.pipe(v.string(), v.metadata({ examples: ['Client Durand'] })),
    }),
  ),
  v.metadata({ ref: 'BusinessGroup' }),
)

export type BusinessGroup = v.InferOutput<typeof BusinessGroupSchema>

export const CallForDocumentSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'CallForDocument' }),
)

export type CallForDocument = v.InferOutput<typeof CallForDocumentSchema>

export const CollectiveDecisionSchema = v.pipe(
  v.intersect([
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
  ]),
  v.metadata({ ref: 'CollectiveDecision' }),
)

export type CollectiveDecision = v.InferOutput<typeof CollectiveDecisionSchema>

export const LegalEntitySchema = v.pipe(
  v.partial(
    v.object({
      ArchivalDate: v.pipe(v.string(), v.metadata({ examples: ['20160203'] })),
      Comment: v.pipe(v.string(), v.metadata({ examples: ['my brother'] })),
      Id: v.pipe(v.string(), v.metadata({ examples: ['T45IHFA'] })),
      ModificationDate: v.pipe(v.string(), v.metadata({ examples: ['20190325125042'] })),
      Name: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
    }),
  ),
  v.metadata({ ref: 'LegalEntity' }),
)

export type LegalEntity = v.InferOutput<typeof LegalEntitySchema>

export const CompanyEntitySchema = v.pipe(
  v.intersect([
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
  ]),
  v.metadata({ ref: 'CompanyEntity' }),
)

export type CompanyEntity = v.InferOutput<typeof CompanyEntitySchema>

export const ContractualRelationshipSchema = v.pipe(
  v.intersect([
    ContractSchema,
    v.partial(
      v.object({
        ContractReference: v.pipe(v.string(), v.metadata({ examples: ['13587449420F'] })),
        Designation: v.pipe(v.string(), v.metadata({ examples: ['autre contrat'] })),
      }),
    ),
  ]),
  v.metadata({ ref: 'Contractual-Relationship' }),
)

export type ContractualRelationship = v.InferOutput<typeof ContractualRelationshipSchema>

export const ContractualDocumentSchema = v.pipe(
  v.intersect([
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
  ]),
  v.metadata({ ref: 'ContractualDocument' }),
)

export type ContractualDocument = v.InferOutput<typeof ContractualDocumentSchema>

export const CorporateTaxDeclarationSchema = v.pipe(
  v.intersect([
    DocumentSchema,
    v.partial(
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
  ]),
  v.metadata({ ref: 'CorporateTaxDeclaration' }),
)

export type CorporateTaxDeclaration = v.InferOutput<typeof CorporateTaxDeclarationSchema>

export const CustomerSchema = v.pipe(
  v.intersect([
    ContractSchema,
    v.partial(
      v.object({
        CustomerNumber: v.pipe(v.string(), v.metadata({ examples: ['13587449420F'] })),
        Designation: v.pipe(v.string(), v.metadata({ examples: ['client pièces détachées'] })),
      }),
    ),
  ]),
  v.metadata({ ref: 'Customer' }),
)

export type Customer = v.InferOutput<typeof CustomerSchema>

export const EmployeeSchema = v.pipe(
  v.intersect([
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
  ]),
  v.metadata({ ref: 'Employee' }),
)

export type Employee = v.InferOutput<typeof EmployeeSchema>

export const EmployerSchema = v.pipe(
  v.intersect([
    ContractSchema,
    v.partial(
      v.object({
        EmployeeNumber: v.pipe(v.string(), v.metadata({ examples: ['13587FAZCD420F'] })),
        Function: v.pipe(v.string(), v.metadata({ examples: ['commercial'] })),
        SSNumber: v.pipe(v.string(), v.metadata({ examples: ['1542012365985215'] })),
      }),
    ),
  ]),
  v.metadata({ ref: 'Employer' }),
)

export type Employer = v.InferOutput<typeof EmployerSchema>

export const ExchangeSchema = FolderSchema

export type Exchange = v.InferOutput<typeof ExchangeSchema>

export const ExpenseProofSchema = v.pipe(
  v.intersect([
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
  ]),
  v.metadata({ ref: 'ExpenseProof' }),
)

export type ExpenseProof = v.InferOutput<typeof ExpenseProofSchema>

export const ExpenseReportSchema = v.pipe(
  v.intersect([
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
  ]),
  v.metadata({ ref: 'ExpenseReport' }),
)

export type ExpenseReport = v.InferOutput<typeof ExpenseReportSchema>

export const FollowUpSchema = v.pipe(
  v.intersect([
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
  ]),
  v.metadata({ ref: 'FollowUp' }),
)

export type FollowUp = v.InferOutput<typeof FollowUpSchema>

export const GroupSchema = v.pipe(
  v.partial(
    v.object({
      EndDate: v.pipe(v.string(), v.metadata({ examples: ['20160203'] })),
      Id: v.pipe(v.string(), v.metadata({ examples: ['T45IHFA'] })),
      Name: v.pipe(v.string(), v.metadata({ examples: ['RH'] })),
    }),
  ),
  v.metadata({ ref: 'Group' }),
)

export type Group = v.InferOutput<typeof GroupSchema>

export const GuestInSpaceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'GuestInSpace' }),
)

export type GuestInSpace = v.InferOutput<typeof GuestInSpaceSchema>

export const InsuranceSchema = v.pipe(
  v.intersect([
    ContractSchema,
    v.partial(
      v.object({
        CustomerNumber: v.pipe(v.string(), v.metadata({ examples: ['13587449420F'] })),
        Designation: v.pipe(v.string(), v.metadata({ examples: ['assurance civile'] })),
        PolicyNumber: v.pipe(v.string(), v.metadata({ examples: ['13587449420F'] })),
      }),
    ),
  ]),
  v.metadata({ ref: 'Insurance' }),
)

export type Insurance = v.InferOutput<typeof InsuranceSchema>

export const InvitationSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Invitation' }),
)

export type Invitation = v.InferOutput<typeof InvitationSchema>

export const InvitationPersonSchema = v.pipe(
  v.partial(
    v.object({ PersonId: v.pipe(v.string(), v.metadata({ examples: ['PAIHIHFA79TFA'] })) }),
  ),
  v.metadata({ ref: 'InvitationPerson' }),
)

export type InvitationPerson = v.InferOutput<typeof InvitationPersonSchema>

export const InvoiceSchema = v.pipe(
  v.intersect([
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
  ]),
  v.metadata({ ref: 'Invoice' }),
)

export type Invoice = v.InferOutput<typeof InvoiceSchema>

export const LegalSchema = v.pipe(
  v.partial(
    v.object({
      IdentificationNumber: v.pipe(v.string(), v.metadata({ examples: ['548'] })),
      RegistrationDate: v.pipe(v.string(), v.metadata({ examples: ['20190325'] })),
      RegistrationNumber: v.pipe(v.string(), v.metadata({ examples: ['123456'] })),
      VATNumber: v.pipe(v.string(), v.metadata({ examples: ['123'] })),
    }),
  ),
  v.metadata({ ref: 'Legal' }),
)

export type Legal = v.InferOutput<typeof LegalSchema>

export const LoanSchema = v.pipe(
  v.intersect([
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
  ]),
  v.metadata({ ref: 'Loan' }),
)

export type Loan = v.InferOutput<typeof LoanSchema>

export const MessageSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Message' }),
)

export type Message = v.InferOutput<typeof MessageSchema>

export const ModifyCollectSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ModifyCollect' }),
)

export type ModifyCollect = v.InferOutput<typeof ModifyCollectSchema>

export const ModifyInvitationSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ModifyInvitation' }),
)

export type ModifyInvitation = v.InferOutput<typeof ModifyInvitationSchema>

export const OtherTaxSchema = v.pipe(
  v.intersect([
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
  ]),
  v.metadata({ ref: 'OtherTax' }),
)

export type OtherTax = v.InferOutput<typeof OtherTaxSchema>

export const PasswordSchema = v.pipe(
  v.partial(
    v.object({
      Comment: v.pipe(v.string(), v.metadata({ examples: ['mon compte google'] })),
      Designation: v.pipe(v.string(), v.metadata({ examples: ['compte google'] })),
      Ident: v.pipe(v.string(), v.metadata({ examples: ['test'] })),
      Link: v.pipe(v.string(), v.metadata({ examples: ['https://www.google.fr'] })),
      Password: v.pipe(v.string(), v.metadata({ examples: ['azerty'] })),
    }),
  ),
  v.metadata({ ref: 'Password' }),
)

export type Password = v.InferOutput<typeof PasswordSchema>

export const PaySlipSchema = v.pipe(
  v.intersect([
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
  ]),
  v.metadata({ ref: 'PaySlip' }),
)

export type PaySlip = v.InferOutput<typeof PaySlipSchema>

export const PayrollSchema = v.pipe(
  v.intersect([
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
  ]),
  v.metadata({ ref: 'Payroll' }),
)

export type Payroll = v.InferOutput<typeof PayrollSchema>

export const PersonSchema = v.pipe(
  v.intersect([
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
  ]),
  v.metadata({ ref: 'Person' }),
)

export type Person = v.InferOutput<typeof PersonSchema>

export const PortfolioSchema = v.pipe(
  v.intersect([
    FolderSchema,
    v.partial(
      v.object({ Designation: v.pipe(v.string(), v.metadata({ examples: ['My Portfolio'] })) }),
    ),
  ]),
  v.metadata({ ref: 'Portfolio' }),
)

export type Portfolio = v.InferOutput<typeof PortfolioSchema>

export const ProfessionalPropertiesSchema = v.pipe(
  v.intersect([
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
  ]),
  v.metadata({ ref: 'ProfessionalProperties' }),
)

export type ProfessionalProperties = v.InferOutput<typeof ProfessionalPropertiesSchema>

export const ProfessionalVehicleSchema = v.pipe(
  v.intersect([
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
  ]),
  v.metadata({ ref: 'ProfessionalVehicle' }),
)

export type ProfessionalVehicle = v.InferOutput<typeof ProfessionalVehicleSchema>

export const ProviderSchema = v.pipe(
  v.intersect([
    ContractSchema,
    v.partial(
      v.object({
        About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier fournisseur </b>'] })),
        Designation: v.pipe(v.string(), v.metadata({ examples: ['fournisseur pièces détachées'] })),
        ProviderNumber: v.pipe(v.string(), v.metadata({ examples: ['13587449420F'] })),
      }),
    ),
  ]),
  v.metadata({ ref: 'Provider' }),
)

export type Provider = v.InferOutput<typeof ProviderSchema>

export const SectionSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Section' }),
)

export type Section = v.InferOutput<typeof SectionSchema>

export const SessionSchema = v.pipe(
  v.partial(
    v.object({
      MemberId: v.pipe(v.string(), v.metadata({ examples: ['PIFIAJHNFA972BUBF'] })),
      Scope: v.pipe(v.string(), v.metadata({ examples: ['collaborator'] })),
    }),
  ),
  v.metadata({ ref: 'Session' }),
)

export type Session = v.InferOutput<typeof SessionSchema>

export const SocialContractSchema = v.pipe(
  v.intersect([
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
  ]),
  v.metadata({ ref: 'SocialContract' }),
)

export type SocialContract = v.InferOutput<typeof SocialContractSchema>

export const SocialDeclarationSchema = v.pipe(
  v.intersect([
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
  ]),
  v.metadata({ ref: 'SocialDeclaration' }),
)

export type SocialDeclaration = v.InferOutput<typeof SocialDeclarationSchema>

export const SocialRegimeSchema = v.pipe(
  v.intersect([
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
  ]),
  v.metadata({ ref: 'SocialRegime' }),
)

export type SocialRegime = v.InferOutput<typeof SocialRegimeSchema>

export const SpaceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Space' }),
)

export type Space = v.InferOutput<typeof SpaceSchema>

export const SpacesInvoicingSchema = v.pipe(
  v.intersect([
    DocumentSchema,
    v.partial(v.object({ InvoiceNumber: v.pipe(v.string(), v.metadata({ examples: ['A123'] })) })),
  ]),
  v.metadata({ ref: 'SpacesInvoicing' }),
)

export type SpacesInvoicing = v.InferOutput<typeof SpacesInvoicingSchema>

export const TaxContractSchema = v.pipe(
  v.intersect([
    FolderSchema,
    v.partial(
      v.object({
        Comment: v.pipe(v.string(), v.metadata({ examples: ['ogm of the company'] })),
        Designation: v.pipe(v.string(), v.metadata({ examples: ['année 2019'] })),
        End: v.pipe(v.string(), v.metadata({ examples: ['20181231'] })),
        Start: v.pipe(v.string(), v.metadata({ examples: ['20171231'] })),
      }),
    ),
  ]),
  v.metadata({ ref: 'TaxContract' }),
)

export type TaxContract = v.InferOutput<typeof TaxContractSchema>

export const TriggerSchema = v.pipe(
  v.partial(v.object({ Date: v.string(), Event: v.picklist(['person', 'collect', 'document']) })),
  v.metadata({ ref: 'Trigger' }),
)

export type Trigger = v.InferOutput<typeof TriggerSchema>

export const VATDeclarationSchema = v.pipe(
  v.intersect([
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
  ]),
  v.metadata({ ref: 'VATDeclaration' }),
)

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
      schema: resolver(
        v.partial(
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
        v.partial(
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
        v.partial(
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
        v.union([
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
      ),
    },
    'multipart/form-data': {
      schema: resolver(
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
            File: v.file(),
            Number: v.pipe(v.number(), v.metadata({ examples: ['10015848'] })),
            StatementDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
            Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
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
        v.partial(
          v.object({ Name: v.pipe(v.string(), v.metadata({ examples: ['Client Durand'] })) }),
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
        v.partial(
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
        v.partial(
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
        v.partial(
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
        v.union([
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
      ),
    },
    'multipart/form-data': {
      schema: resolver(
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
        v.union([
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
      ),
    },
    'multipart/form-data': {
      schema: resolver(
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
        v.partial(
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
        v.partial(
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
  description: 'Contact details to add or replace (Designation and Phone or Mail are mandatory)',
  required: true,
}
export const DocumentRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        v.union([
          v.partial(
            v.object({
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
      ),
    },
    'multipart/form-data': {
      schema: resolver(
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
            File: v.file(),
            Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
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
        v.object({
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
              Content64Encoded: v.pipe(
                v.string(),
                v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] }),
              ),
              Name: v.pipe(v.string(), v.metadata({ examples: ['Mon Document'] })),
            }),
          ),
          Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
        }),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        v.object({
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
        v.partial(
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
        v.union([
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
      ),
    },
    'multipart/form-data': {
      schema: resolver(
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
            File: v.file(),
            Provider: v.pipe(v.string(), v.metadata({ examples: ['G7'] })),
            Reason: v.pipe(v.string(), v.metadata({ examples: ['taxi'] })),
            Status: v.pipe(v.picklist(['R', 'V', 'W']), v.metadata({ examples: ['R'] })),
            Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
            VAT: v.pipe(v.number(), v.metadata({ examples: [19.5] })),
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
        v.union([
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
      ),
    },
    'multipart/form-data': {
      schema: resolver(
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
            File: v.file(),
            InclVAT: v.pipe(v.number(), v.metadata({ examples: [1200] })),
            ProcessingDate: v.pipe(v.string(), v.metadata({ examples: ['20200203'] })),
            Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
            VAT: v.pipe(v.number(), v.metadata({ examples: [19.5] })),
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
        v.partial(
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
        v.partial(
          v.object({
            EndDate: v.pipe(v.string(), v.metadata({ examples: ['20160203'] })),
            Name: v.pipe(v.string(), v.metadata({ examples: ['RH'] })),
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
        v.object({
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
              Content64Encoded: v.pipe(
                v.string(),
                v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] }),
              ),
              Name: v.pipe(v.string(), v.metadata({ examples: ['Mon Document'] })),
            }),
          ),
          Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
        }),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        v.object({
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
        v.partial(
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
        v.union([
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
      ),
    },
    'multipart/form-data': {
      schema: resolver(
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
        v.partial(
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
        v.partial(v.object({ Enabled: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
      ),
    },
  },
  description: 'State of activation of the logs',
}
export const MailingDocumentRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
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
            Name: v.pipe(v.string(), v.metadata({ examples: ['Société Dupond'] })),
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
        v.object({
          Author: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] }))),
          Comment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['my document'] }))),
          Date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20161203'] }))),
          File: v.partial(
            v.object({
              Content64Encoded: v.pipe(
                v.string(),
                v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] }),
              ),
              Name: v.pipe(v.string(), v.metadata({ examples: ['Mon Document'] })),
            }),
          ),
          Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
        }),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        v.object({
          Author: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] }))),
          Comment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['my document'] }))),
          Date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20161203'] }))),
          File: v.file(),
          Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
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
        v.partial(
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
        v.intersect([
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
        v.partial(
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
        v.partial(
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
        v.partial(
          v.object({
            Balance: v.pipe(v.number(), v.metadata({ examples: [1352.63] })),
            Number: v.pipe(v.number(), v.metadata({ examples: ['10015848'] })),
            StatementDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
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
        v.partial(
          v.object({ Name: v.pipe(v.string(), v.metadata({ examples: ['Client Durand'] })) }),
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
        v.partial(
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
        v.partial(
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
        v.partial(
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
      ),
    },
  },
  description: 'A contractual document to modify',
}
export const ModifyCorporateTaxDeclarationRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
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
      ),
    },
  },
  description: 'A Corporate Tax Declaration to modify',
}
export const ModifyCustomerRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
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
            SecondaryPortfolioId: v.pipe(
              v.string(),
              v.metadata({ examples: ['T1OJFOAZ7449420F'] }),
            ),
            Start: v.pipe(v.string(), v.metadata({ examples: ['20180630'] })),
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
        v.partial(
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
            Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
            Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
            Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
            Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
            Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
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
        v.union([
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
        v.partial(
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
        v.partial(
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
      ),
    },
  },
  description: 'An expense proof to modify',
}
export const ModifyExpenseReportRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
          v.object({
            BeforeVAT: v.pipe(v.number(), v.metadata({ examples: [1000] })),
            ExpenseDate: v.pipe(v.string(), v.metadata({ examples: ['20200202'] })),
            InclVAT: v.pipe(v.number(), v.metadata({ examples: [1200] })),
            ProcessingDate: v.pipe(v.string(), v.metadata({ examples: ['20200203'] })),
            VAT: v.pipe(v.number(), v.metadata({ examples: [19.5] })),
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
        v.partial(
          v.object({
            Right: v.pipe(v.picklist(['read', 'write']), v.metadata({ examples: ['read'] })),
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
        v.partial(
          v.object({
            EndDate: v.pipe(v.string(), v.metadata({ examples: ['20160203'] })),
            Name: v.pipe(v.string(), v.metadata({ examples: ['RH'] })),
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
        v.partial(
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
        v.partial(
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
        v.partial(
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
        v.partial(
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
        v.union([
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
            Reference: v.pipe(v.string(), v.metadata({ examples: ['décla CFE'] })),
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
        v.partial(
          v.object({
            Comment: v.pipe(v.string(), v.metadata({ examples: ['mon compte google'] })),
            Designation: v.pipe(v.string(), v.metadata({ examples: ['compte google'] })),
            Ident: v.pipe(v.string(), v.metadata({ examples: ['test'] })),
            Link: v.pipe(v.string(), v.metadata({ examples: ['www.google.fr'] })),
            Password: v.pipe(v.string(), v.metadata({ examples: ['azerty'] })),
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
        v.partial(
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
      ),
    },
  },
  description: 'A payroll to modify',
}
export const ModifyPayslipRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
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
      ),
    },
  },
  description: 'A payslip to modify',
}
export const ModifyPersonRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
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
        v.object({
          ClientManagement: v.optional(v.picklist(['no', 'manager', 'adn'])),
          IsAdmin: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
          Player: v.pipe(
            v.picklist(['guest', 'owner', 'manager', 'assistant', 'collaborator']),
            v.metadata({ examples: ['guest'] }),
          ),
          PlayerEnd: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20210203'] }))),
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
        v.partial(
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
        v.partial(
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
        v.partial(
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
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        v.partial(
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
        v.partial(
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
        v.partial(
          v.object({
            Status: v.pipe(
              v.picklist(['waiting', 'ended', 'validated']),
              v.metadata({ examples: ['waiting'] }),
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
        v.partial(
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
      ),
    },
  },
  description: 'A social contract to modify',
}
export const ModifySocialDeclarationRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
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
        v.partial(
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
        v.partial(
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
        v.partial(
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
      ),
    },
  },
  description: 'A VAT Declaration to modify',
}
export const OtherTaxRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        v.union([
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
      ),
    },
    'multipart/form-data': {
      schema: resolver(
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
            File: v.file(),
            Reference: v.pipe(v.string(), v.metadata({ examples: ['décla CFE'] })),
            Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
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
        v.partial(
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
        v.partial(
          v.object({
            Comment: v.pipe(v.string(), v.metadata({ examples: ['mon compte google'] })),
            Designation: v.pipe(v.string(), v.metadata({ examples: ['compte google'] })),
            Ident: v.pipe(v.string(), v.metadata({ examples: ['test'] })),
            Link: v.pipe(v.string(), v.metadata({ examples: ['www.google.fr'] })),
            Password: v.pipe(v.string(), v.metadata({ examples: ['azerty'] })),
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
        v.union([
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
      ),
    },
    'multipart/form-data': {
      schema: resolver(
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
        v.array(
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
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        v.array(v.intersect([PaySlipSchema, v.partial(v.object({ File: v.file() }))])),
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
        v.union([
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
      ),
    },
    'multipart/form-data': {
      schema: resolver(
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
        v.partial(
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
        v.partial(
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
        v.partial(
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
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        v.partial(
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
        v.partial(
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
        v.partial(
          v.object({
            Code: v.pipe(v.string(), v.metadata({ examples: ['OJFOA'] })),
            Secret: v.pipe(v.string(), v.metadata({ examples: [123456] })),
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
        v.partial(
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
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        v.partial(
          v.object({
            File: v.file(),
            Name: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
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
        v.partial(
          v.object({
            Contact: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
            Message: v.pipe(
              v.string(),
              v.metadata({
                examples: ["<p> Bienvenue dans l'espace de l'envtreprise SOCIETE </p>"],
              }),
            ),
            Signature: v.pipe(v.string(), v.metadata({ examples: ['cordialement'] })),
            Subject: v.pipe(v.string(), v.metadata({ examples: ['invitation sur le coffre'] })),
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
        v.union([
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
      ),
    },
    'multipart/form-data': {
      schema: resolver(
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
        v.union([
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
      ),
    },
    'multipart/form-data': {
      schema: resolver(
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
            File: v.file(),
            Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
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
        v.partial(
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
        v.partial(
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
  description: 'Status to add or replace',
  required: true,
}
export const TaxContractRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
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
        v.union([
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
      ),
    },
    'multipart/form-data': {
      schema: resolver(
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
        v.partial(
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
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        v.partial(
          v.object({
            Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
            Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
            Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
            Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
            File: v.file(),
            Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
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
        v.partial(
          v.object({
            DocumentId: v.array(v.pipe(v.string(), v.metadata({ examples: ['POFA872498'] }))),
          }),
        ),
      ),
    },
  },
  description: 'Documents to archive',
  required: true,
}

export const AccountingResponse = {
  content: { 'application/json': { schema: resolver(v.array(AccountingSchema)) } },
  description: 'A list of accountings document of the folder',
}
export const AccountingYearResponse = {
  content: {
    'application/json': {
      schema: resolver(
        v.array(
          v.intersect([
            AccountingYearSchema,
            v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P45IHFA'] })) })),
          ]),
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
        v.array(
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
      ),
    },
  },
  description: 'A list of accountings document (journal)',
}
export const BankResponse = {
  content: { 'application/json': { schema: resolver(v.array(BankSchema)) } },
  description: 'A list of bank folders',
}
export const BankStatementResponse = {
  content: { 'application/json': { schema: resolver(v.array(BankStatementSchema)) } },
  description: 'A list of bank statements of the folder bank',
}
export const BusinessGroupResponse = {
  content: { 'application/json': { schema: resolver(v.array(BusinessGroupSchema)) } },
  description: 'A list of groups',
}
export const CollectiveDecisionResponse = {
  content: {
    'application/json': {
      schema: resolver(
        v.array(
          v.intersect([
            CollectiveDecisionSchema,
            v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P45IHFA'] })) })),
          ]),
        ),
      ),
    },
  },
  description: 'A list of collective decisions',
}
export const CompanyEntityResponse = {
  content: { 'application/json': { schema: resolver(v.array(CompanyEntitySchema)) } },
  description: 'A list of company entities',
}
export const ContractResponse = {
  content: { 'application/json': { schema: resolver(v.array(ContractSchema)) } },
  description: 'A list of contracts folders',
}
export const ContractingCustomerResponse = {
  content: {
    'application/json': {
      schema: resolver(
        v.array(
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
      ),
    },
  },
  description: 'A list of customer folders',
}
export const ContractingPartnerResponse = {
  content: {
    'application/json': {
      schema: resolver(
        v.array(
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
      ),
    },
  },
  description: 'A list of contracting partners',
}
export const ContractingSpaceResponse = {
  content: {
    'application/json': {
      schema: resolver(
        v.partial(v.object({ SpaceId: v.pipe(v.string(), v.metadata({ examples: ['P12345'] })) })),
      ),
    },
  },
  description: 'Id of contracting space',
}
export const ContractualRelationshipResponse = {
  content: { 'application/json': { schema: resolver(v.array(ContractualRelationshipSchema)) } },
  description: 'A list of other contract folders',
}
export const ContractualDocumentResponse = {
  content: { 'application/json': { schema: resolver(v.array(ContractualDocumentSchema)) } },
  description: 'A list of documents of the folder',
}
export const CorporateTaxDeclarationResponse = {
  content: { 'application/json': { schema: resolver(v.array(CorporateTaxDeclarationSchema)) } },
  description: 'A list of Corporate Tax declarations',
}
export const CurrentDocumentResponse = {
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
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
      ),
    },
  },
  description: 'current version of the document',
}
export const CustomerResponse = {
  content: { 'application/json': { schema: resolver(v.array(CustomerSchema)) } },
  description: 'A list of customer folders',
}
export const DeliveriesJournalResponse = {
  content: {
    'application/json': {
      schema: resolver(
        v.array(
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
      ),
    },
  },
  description: 'A list of document (journal)',
}
export const DetailsResponse = {
  content: {
    'application/json': {
      schema: resolver(
        v.array(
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
      ),
    },
  },
  description: 'A list of contact details of a person',
}
export const DocumentResponse = {
  content: { 'application/json': { schema: resolver(v.array(DocumentSchema)) } },
  description: 'A list of documents of the folder',
}
export const DocumentDataResponse = {
  content: {
    'application/json': {
      schema: resolver(
        v.array(v.intersect([DocumentSchema, v.partial(v.object({ Extend: v.object({}) }))])),
      ),
    },
  },
  description: 'A list of documents of the folder',
}
export const DocumentSearchResponse = {
  content: {
    'application/json': {
      schema: resolver(
        v.array(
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
      ),
    },
  },
  description: 'A list of documents returned by the search',
}
export const EmployeeResponse = {
  content: { 'application/json': { schema: resolver(v.array(EmployeeSchema)) } },
  description: 'A list of employees folders',
}
export const EmployerResponse = {
  content: { 'application/json': { schema: resolver(v.array(EmployerSchema)) } },
  description: 'A list of employers folders',
}
export const ExpenseProofResponse = {
  content: { 'application/json': { schema: resolver(v.array(ExpenseProofSchema)) } },
  description:
    'A list of expense proof of the folder (if the folder is social the PersonId is also returned)',
}
export const ExpenseReportResponse = {
  content: { 'application/json': { schema: resolver(v.array(ExpenseReportSchema)) } },
  description:
    'A list of expense reports of the folder (if the folder is social the PersonId is also returned)',
}
export const FolderResponse = {
  content: { 'application/json': { schema: resolver(v.array(FolderSchema)) } },
  description: 'A list of folders',
}
export const FollowUpResponse = {
  content: { 'application/json': { schema: resolver(FollowUpSchema) } },
  description: 'the folder of a person',
}
export const GroupResponse = {
  content: { 'application/json': { schema: resolver(v.array(GroupSchema)) } },
  description: 'A list of groups',
}
export const InsuranceResponse = {
  content: { 'application/json': { schema: resolver(v.array(InsuranceSchema)) } },
  description: 'A list of insurance folders',
}
export const InvoiceResponse = {
  content: { 'application/json': { schema: resolver(v.array(InvoiceSchema)) } },
  description:
    'A list of invoices of the folder  (if the folder is the root folder (Customers of Providers) the FolderId, the Designation and the Contracting  of the contract are also returned)',
}
export const LegalEntityFollowResponse = {
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
          v.object({
            Class: v.pipe(
              v.picklist(['CompanyEntity', 'Person']),
              v.metadata({ examples: ['Person'] }),
            ),
            Id: v.pipe(v.string(), v.metadata({ examples: ['P12345'] })),
          }),
        ),
      ),
    },
  },
  description: 'legal entity of the folder',
}
export const LoanResponse = {
  content: { 'application/json': { schema: resolver(v.array(LoanSchema)) } },
  description: 'A list of loan folders',
}
export const LogsResponse = {
  content: {
    'application/json': {
      schema: resolver(
        v.partial(v.object({ Enabled: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
      ),
    },
  },
  description: 'State of activation of the logs',
}
export const MailingResponse = {
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
          v.object({
            PageNb: v.pipe(v.number(), v.metadata({ examples: [2] })),
            Price: v.pipe(v.string(), v.metadata({ examples: ['1.37'] })),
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
        v.partial(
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
      ),
    },
  },
  description: 'menus of the hub',
}
export const MessageResponse = {
  content: { 'application/json': { schema: resolver(v.array(MessageSchema)) } },
  description: 'A list of messages',
}
export const NSDResponse = {
  content: {
    'application/json': {
      schema: resolver(
        v.array(
          v.intersect([
            PayrollSchema,
            v.partial(
              v.object({ PayrollId: v.pipe(v.string(), v.metadata({ examples: ['PJOFAP2089'] })) }),
            ),
          ]),
        ),
      ),
    },
  },
  description: 'A list of nominative social declarations of the folder social',
}
export const OneAccessResponse = {
  content: { 'application/json': { schema: resolver(v.intersect([AccessSchema, FolderSchema])) } },
  description: 'An access to a folder',
}
export const OneAccessDocumentResponse = {
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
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
      ),
    },
  },
  description: 'accesses of one document (without folder date)',
}
export const OneAccountingResponse = {
  content: {
    'application/json': {
      schema: resolver(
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
        v.intersect([
          BusinessGroupSchema,
          v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P45IHFA'] })) })),
          v.partial(
            v.object({
              ModificationDate: v.pipe(v.string(), v.metadata({ examples: ['20190325125042'] })),
            }),
          ),
        ]),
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
        v.intersect([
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
      ),
    },
  },
  description: 'A customer folder',
}
export const OneDocumentResponse = {
  content: {
    '*/*': { schema: resolver(v.partial(v.object({ File: v.file() }))) },
    'application/json': {
      schema: resolver(
        v.partial(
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
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        v.partial(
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
      ),
    },
  },
  description: 'content of one document (without folder date)',
}
export const OneDocumentFoldersResponse = {
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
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
        v.intersect([
          FolderSchema,
          v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T45IHFA'] })) })),
          v.partial(
            v.object({
              ModificationDate: v.pipe(v.string(), v.metadata({ examples: ['20190325125042'] })),
            }),
          ),
        ]),
      ),
    },
  },
  description: 'A folder',
}
export const OneGroupResponse = {
  content: {
    'application/json': {
      schema: resolver(
        v.intersect([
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
        v.intersect([
          MessageSchema,
          v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T45IHFA'] })) })),
          v.partial(
            v.object({
              ModificationDate: v.pipe(v.string(), v.metadata({ examples: ['20190325125042'] })),
            }),
          ),
        ]),
      ),
    },
  },
  description: 'A message',
}
export const OneNSDResponse = {
  content: {
    'application/json': {
      schema: resolver(
        v.intersect([
          PayrollSchema,
          v.partial(
            v.object({ PayrollId: v.pipe(v.string(), v.metadata({ examples: ['PJOFAP2089'] })) }),
          ),
        ]),
      ),
    },
  },
  description: 'A nominative social declaration of the folder social',
}
export const OnePasswordResponse = {
  content: {
    'application/json': {
      schema: resolver(
        v.intersect([
          PasswordSchema,
          v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T45IHFA'] })) })),
        ]),
      ),
    },
  },
  description: 'A password',
}
export const OnePersonResponse = {
  content: {
    'application/json': {
      schema: resolver(
        v.intersect([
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
        v.partial(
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
      ),
    },
  },
  description: 'A space',
}
export const OneSpaceWithExtendResponse = {
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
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
  content: { 'application/json': { schema: resolver(v.array(OtherTaxSchema)) } },
  description: 'A list of other taxes declarations',
}
export const PartialProfileResponse = {
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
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
      ),
    },
  },
  description: 'the status of the member',
}
export const PasswordResponse = {
  content: {
    'application/json': {
      schema: resolver(
        v.array(
          v.intersect([
            PasswordSchema,
            v.partial(
              v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['TJVPJAJJAFA'] })) }),
            ),
          ]),
        ),
      ),
    },
  },
  description: 'A list of passwords',
}
export const PaySlipResponse = {
  content: { 'application/json': { schema: resolver(v.array(PaySlipSchema)) } },
  description: 'A list of payslips of the folder employee',
}
export const PayrollResponse = {
  content: { 'application/json': { schema: resolver(v.array(PayrollSchema)) } },
  description: 'A list of payrolls of the folder social',
}
export const PersonResponse = {
  content: { 'application/json': { schema: resolver(v.array(PersonSchema)) } },
  description: 'A list of persons',
}
export const PersonAccessResponse = {
  content: {
    'application/json': {
      schema: resolver(
        v.array(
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
      ),
    },
  },
  description: 'the access of a person to a customer contract folder',
}
export const PortfoliosResponse = {
  content: {
    'application/json': {
      schema: resolver(
        v.array(
          v.intersect([
            PortfolioSchema,
            v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P45IHFA'] })) })),
          ]),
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
        v.array(
          v.intersect([
            ProfessionalVehicleSchema,
            v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P45IHFA'] })) })),
          ]),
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
        v.partial(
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
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        v.partial(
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
      ),
    },
  },
  description: 'the status of the member',
}
export const ProviderResponse = {
  content: { 'application/json': { schema: resolver(v.array(ProviderSchema)) } },
  description: 'A list of provider folders',
}
export const RegistrationResponse = {
  content: {
    'application/json': {
      schema: resolver(
        v.union([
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
      ),
    },
  },
  description: 'the method to get the validation code or the registration link',
}
export const RequiredDocumentResponse = {
  content: {
    'application/json': {
      schema: resolver(
        v.array(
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
      ),
    },
  },
  description: 'A list of required documents',
}
export const SearchResponse = {
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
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
      ),
    },
  },
  description: 'result object of search',
}
export const SectionResponse = {
  content: {
    'application/json': {
      schema: resolver(
        v.array(
          v.intersect([
            SectionSchema,
            v.partial(v.object({ Type: v.pipe(v.string(), v.metadata({ examples: ['About'] })) })),
          ]),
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
  content: { 'application/json': { schema: resolver(v.array(SocialContractSchema)) } },
  description: 'A list of social contracts of the folder employee',
}
export const SocialDeclarationResponse = {
  content: { 'application/json': { schema: resolver(v.array(SocialDeclarationSchema)) } },
  description: 'A list of social declarations',
}
export const SocialRegimeResponse = {
  content: { 'application/json': { schema: resolver(v.array(SocialRegimeSchema)) } },
  description: 'A list of social regime folders',
}
export const SpaceResponse = {
  content: {
    'application/json': {
      schema: resolver(
        v.array(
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
      ),
    },
  },
  description: 'A list of Spaces',
}
export const SpaceMenusResponse = {
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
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
      ),
    },
  },
  description: 'menus tree of the hub/box',
}
export const SpaceMenusAllResponse = {
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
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
      ),
    },
  },
  description: 'menus tree of the hub',
}
export const SpaceOneMenusResponse = {
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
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
      ),
    },
  },
  description: 'menu tree of the hub/box',
}
export const SpacesInvoicingResponse = {
  content: { 'application/json': { schema: resolver(v.array(SpacesInvoicingSchema)) } },
  description: 'A list of csv invoicings',
}
export const StatusResponse = {
  content: {
    'application/json': {
      schema: resolver(
        v.array(
          v.partial(
            v.object({
              Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
              Comment: v.pipe(v.string(), v.metadata({ examples: ['my first code'] })),
              Label: v.pipe(v.string(), v.metadata({ examples: ['code 1'] })),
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
        v.partial(
          v.object({
            BeforeVAT: v.pipe(v.number(), v.metadata({ examples: [1229.5] })),
            InclVAT: v.pipe(v.number(), v.metadata({ examples: [1329.5] })),
            VAT: v.pipe(v.number(), v.metadata({ examples: [29.5] })),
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
        v.array(
          v.intersect([
            TaxContractSchema,
            v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P45IHFA'] })) })),
          ]),
        ),
      ),
    },
  },
  description: 'A list of tax contracts',
}
export const TriggersResponse = {
  content: { 'application/json': { schema: resolver(v.array(TriggerSchema)) } },
  description: 'A list of triggers',
}
export const VATDeclarationResponse = {
  content: { 'application/json': { schema: resolver(v.array(VATDeclarationSchema)) } },
  description: 'A list of VAT declarations',
}
