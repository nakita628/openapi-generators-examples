import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CallForDocumentSchema,
  GuestInSpaceSchema,
  InvitationSchema,
  InvitationPersonSchema,
  LegalSchema,
  ModifyCollectSchema,
  ModifyInvitationSchema,
  AccountingResponse,
  AccountingYearResponse,
  AccountingsJournalResponse,
  BankResponse,
  BankStatementResponse,
  CollectiveDecisionResponse,
  CompanyEntityResponse,
  ContractResponse,
  ContractingPartnerResponse,
  ContractualRelationshipResponse,
  ContractualDocumentResponse,
  CorporateTaxDeclarationResponse,
  CurrentDocumentResponse,
  CustomerResponse,
  DeliveriesJournalResponse,
  DetailsResponse,
  DocumentResponse,
  DocumentDataResponse,
  DocumentSearchResponse,
  EmployeeResponse,
  ExpenseProofResponse,
  ExpenseReportResponse,
  FolderResponse,
  FollowUpResponse,
  GroupResponse,
  InsuranceResponse,
  InvoiceResponse,
  LegalEntityFollowResponse,
  LoanResponse,
  LogsResponse,
  MailingResponse,
  MessageResponse,
  NSDResponse,
  OneAccessResponse,
  OneAccessDocumentResponse,
  OneAccountingResponse,
  OneBankResponse,
  OneCompanyEntityResponse,
  OneContractualRelationshipResponse,
  OneCustomerResponse,
  OneDocumentResponse,
  OneDocumentFoldersResponse,
  OneEmployeeResponse,
  OneFolderResponse,
  OneGroupResponse,
  OneInsuranceResponse,
  OneLegalResponse,
  OneLoanResponse,
  OneMessageResponse,
  OneNSDResponse,
  OnePasswordResponse,
  OnePersonResponse,
  OneProviderResponse,
  OneSocialRegimeResponse,
  OneSpaceResponse,
  OneSpaceWithExtendResponse,
  OneSpaceWithLogoResponse,
  OtherTaxResponse,
  PasswordResponse,
  PaySlipResponse,
  PayrollResponse,
  PersonResponse,
  PersonAccessResponse,
  PortfoliosResponse,
  ProfessionalVehicleResponse,
  ProviderResponse,
  RequiredDocumentResponse,
  SearchResponse,
  SectionResponse,
  SocialContractResponse,
  SocialDeclarationResponse,
  SocialRegimeResponse,
  SpaceResponse,
  SpacesInvoicingResponse,
  StatusResponse,
  SumInvoiceResponse,
  TaxContractResponse,
  TriggersResponse,
  VATDeclarationResponse,
} from '../components'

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

export const spacesHandler = new Hono()
  .get(
    '/spaces',
    describeRoute({
      description: 'Returns spaces of my group',
      responses: { '200': SpaceResponse },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Name: Type.Optional(Type.String({ examples: ['Mon Entreprise'] })),
          Type: Type.Optional(
            Type.Union(
              [
                Type.Literal('private'),
                Type.Literal('enterprise'),
                Type.Literal('company'),
                Type.Literal('association'),
              ],
              { examples: ['private'] },
            ),
          ),
          RegistrationNumber: Type.Optional(Type.String({ examples: ['12345'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces',
    describeRoute({
      description: 'Add a Space in my group',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ Id: Type.Optional(Type.String({ examples: ['P1234'] })) }),
                ),
              ),
            },
          },
          description: 'Id of space created',
          headers: {
            Location: {
              schema: {
                description: 'path of the space created',
                example: '/spaces/P64684',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/all',
    describeRoute({ description: 'Returns all spaces', responses: { '200': SpaceResponse } }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Name: Type.Optional(Type.String({ examples: ['Mon Entreprise'] })),
          Type: Type.Optional(
            Type.Union(
              [
                Type.Literal('private'),
                Type.Literal('enterprise'),
                Type.Literal('company'),
                Type.Literal('association'),
              ],
              { examples: ['private'] },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id',
    describeRoute({ description: 'Returns a space', responses: { '200': OneSpaceResponse } }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ examples: ['P18784'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id',
    describeRoute({
      description: 'Delete a Space (only space not delivered to customer)',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ examples: ['P18784'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id',
    describeRoute({
      description: 'Modify a Space (except private)',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ examples: ['P18784'] }) })),
    ),
    validator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/accounting-year',
    describeRoute({
      description: 'Returns list of accounting years for the space {id}',
      responses: { '200': AccountingYearResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ examples: ['P15646476'] }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          End: Type.Optional(Type.String({ examples: ['201603'] })),
          EffectiveDate: Type.Optional(Type.String({ examples: ['20160301'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/accounting-year',
    describeRoute({
      description: 'Create a accounting year for the space id',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ Id: Type.Optional(Type.String({ examples: ['T1234'] })) }),
                ),
              ),
            },
          },
          description: 'Id of the accounting year created',
          headers: {
            Location: {
              schema: {
                description: 'path of the accounting year created',
                example: '/spaces/P468486/accounting-year/T6JFH4FGFGGz84/',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ examples: ['P198746'] }) })),
    ),
    validator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/collective-decision',
    describeRoute({
      description: 'Returns list of collective decisions for the space {id}',
      responses: { '200': CollectiveDecisionResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ examples: ['P15646476'] }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Date: Type.Optional(Type.String({ examples: ['20160302,null'] })),
          Event: Type.Optional(Type.String({ examples: ['OGM'] })),
          Range: Type.Optional(Type.String({ examples: ['10-19'] })),
          HasCompanyRegistrationCertificate: Type.Optional(
            Type.Union([Type.Literal('true'), Type.Literal('false')], { examples: ['true'] }),
          ),
          HasStatus: Type.Optional(
            Type.Union([Type.Literal('true'), Type.Literal('false')], { examples: ['true'] }),
          ),
          HasSireneRegister: Type.Optional(
            Type.Union([Type.Literal('true'), Type.Literal('false')], { examples: ['true'] }),
          ),
          HasMinutes: Type.Optional(
            Type.Union([Type.Literal('true'), Type.Literal('false')], { examples: ['true'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/collective-decision',
    describeRoute({
      description: 'Create a colletive decision for the space id',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ Id: Type.Optional(Type.String({ examples: ['T1234'] })) }),
                ),
              ),
            },
          },
          description: 'Id of the collective decision created',
          headers: {
            Location: {
              schema: {
                description: 'path of the collective decision created',
                example: '/spaces/P468486/collective-decision/T6JFH4FGFGGz84/',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ examples: ['P198746'] }) })),
    ),
    validator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/company-entities',
    describeRoute({
      description: 'Returns list of company entities',
      responses: { '200': CompanyEntityResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ examples: ['P15646476'] }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Name: Type.Optional(Type.String({ examples: ['Source de France'] })),
          LegalName: Type.Optional(Type.String({ examples: ['Source de France SAS'] })),
          RegistrationNumber: Type.Optional(Type.String({ examples: ['12356213854'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/company-entities',
    describeRoute({
      description: 'Add a Company Entity in a Space',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ Id: Type.Optional(Type.String({ examples: ['T1234'] })) }),
                ),
              ),
            },
          },
          description: 'Id of company entity created',
          headers: {
            Location: {
              schema: {
                description: 'path of the company entity created',
                example: '/spaces/P468486/company-entities/P6JFH4FGFGGz84',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ examples: ['T198746'] }) })),
    ),
    validator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/company-entities/all',
    describeRoute({
      description: 'Returns list of company entities even company entities archived',
      responses: { '200': CompanyEntityResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ examples: ['P15646476'] }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Name: Type.Optional(Type.String({ examples: ['Source de France'] })),
          RegistrationNumber: Type.Optional(Type.String({ examples: ['12356213854'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/company-entities/:companyId',
    describeRoute({
      description: 'Returns a compay entity',
      responses: { '200': OneCompanyEntityResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P15646476'] }),
          companyId: Type.String({ examples: ['P15646476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/company-entities/:companyId',
    describeRoute({
      description: 'Modify a company entity',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P187867864'] }),
          companyId: Type.String({ examples: ['P1863763784'] }),
        }),
      ),
    ),
    validator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/company-entities/:personId/details',
    describeRoute({
      description: 'Returns all details of a company entity',
      responses: { '200': DetailsResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P15646476'] }),
          personId: Type.String({ examples: ['T18784'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/company-entities/:personId/details',
    describeRoute({
      description: 'Replace or Add a contact detail for a person',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P18784'] }),
          personId: Type.String({ examples: ['P18784'] }),
        }),
      ),
    ),
    validator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id/company-entities/:personId/details/:designation',
    describeRoute({
      description: 'delete a contact detail for a company entity',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P18784'] }),
          personId: Type.String({ examples: ['P18784'] }),
          designation: Type.String({ examples: ['P18784'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/documents/download',
    describeRoute({
      description: 'create an archive with documents',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ZipFile: Type.Optional(Type.String({ examples: ['KPFKPKAAFKFJ'] })),
                  }),
                ),
              ),
            },
            'multipart/form-data': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ ZipFile: Type.Optional(Type.String()) })),
              ),
            },
          },
          description: 'Zip file base64 encoded',
          headers: {
            Location: {
              schema: {
                description: 'path of the person created',
                example: '/spaces/P468486/zip/P6JFH4684',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ examples: ['P198746'] }) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          DocumentId: Type.Optional(Type.Array(Type.String({ examples: ['POFA872498'] }))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/folders/:folderId/persons/:memberId',
    describeRoute({
      description: 'return the access of a person in a customer contract',
      responses: { '200': PersonAccessResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P18784'] }),
          memberId: Type.String({ examples: ['P18784'] }),
          folderId: Type.String({ examples: ['T18784'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/folders/:folderId/persons/:memberId',
    describeRoute({
      description: 'Add/Modify/Delete a person in a customer contract (except manager)',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P18784'] }),
          memberId: Type.String({ examples: ['P18784'] }),
          folderId: Type.String({ examples: ['T18784'] }),
        }),
      ),
    ),
    validator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/folders/:folderId/persons/:memberId/activeaccess',
    describeRoute({ description: 'open an access', responses: { '204': { description: 'OK' } } }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P18784'] }),
          memberId: Type.String({ examples: ['P18784'] }),
          folderId: Type.String({ examples: ['T18784'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/folders/:folderId/persons/:memberId/unactiveaccess',
    describeRoute({ description: 'close an access', responses: { '204': { description: 'OK' } } }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P18784'] }),
          memberId: Type.String({ examples: ['P18784'] }),
          folderId: Type.String({ examples: ['T18784'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/folders/:folderId/persons/:personId/guest-in-space',
    describeRoute({
      description: 'invite a owner in a space',
      responses: { '204': { description: 'OK' } },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          folderId: Type.String({ examples: ['T198NFNIAJFAA46'] }),
          personId: Type.String({ examples: ['P198NFNIAJFAA46'] }),
          id: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(InvitationPersonSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/groups',
    describeRoute({ description: 'Returns list of groups', responses: { '200': GroupResponse } }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ examples: ['P15646476'] }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ Name: Type.Optional(Type.String({ examples: ['RH'] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/groups',
    describeRoute({
      description: 'Add a group in a Space',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ Id: Type.Optional(Type.String({ examples: ['T1234'] })) }),
                ),
              ),
            },
          },
          description: 'Id of company entity created',
          headers: {
            Location: {
              schema: {
                description: 'path of the group created',
                example: '/spaces/P468486/groups/P6JFH4FGFGGz84',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ examples: ['T198746'] }) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          EndDate: Type.Optional(Type.String({ examples: ['20160203'] })),
          Name: Type.Optional(Type.String({ examples: ['RH'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/groups/all',
    describeRoute({
      description: 'Returns list of groups even archived of the space',
      responses: { '200': GroupResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ examples: ['P15646476'] }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ Name: Type.Optional(Type.String({ examples: ['RH'] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/groups/:groupId',
    describeRoute({ description: 'Returns a group', responses: { '200': OneGroupResponse } }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P15646476'] }),
          groupId: Type.String({ examples: ['P15646476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/groups/:groupId',
    describeRoute({ description: 'Modify a group', responses: { '204': { description: 'OK' } } }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P187867864'] }),
          groupId: Type.String({ examples: ['P1863763784'] }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          EndDate: Type.Optional(Type.String({ examples: ['20160203'] })),
          Name: Type.Optional(Type.String({ examples: ['RH'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id/groups/:groupId/folders/:folderId',
    describeRoute({
      description: 'delete access to a folder for a group',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P187867864'] }),
          groupId: Type.String({ examples: ['P1863763784'] }),
          folderId: Type.String({ examples: ['P1863763784'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/groups/:groupId/folders/:folderId',
    describeRoute({
      description: 'Add access to a folder for a group',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P187867864'] }),
          groupId: Type.String({ examples: ['P1863763784'] }),
          folderId: Type.String({ examples: ['P1863763784'] }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Right: Type.Optional(
            Type.Union([Type.Literal('read'), Type.Literal('write')], { examples: ['read'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id/groups/:groupId/persons/:memberId',
    describeRoute({
      description: 'Delete a person of a group',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P187867864'] }),
          groupId: Type.String({ examples: ['P1863763784'] }),
          memberId: Type.String({ examples: ['P1863763784'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/groups/:groupId/persons/:memberId',
    describeRoute({
      description: 'Add a person to a group',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P187867864'] }),
          groupId: Type.String({ examples: ['P1863763784'] }),
          memberId: Type.String({ examples: ['P1863763784'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/legal',
    describeRoute({
      description: 'Returns legal information of a space (except private)',
      responses: { '200': OneLegalResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ examples: ['P18784'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/legal',
    describeRoute({
      description: 'Modify legal information of a Space (except private)',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ examples: ['P18784'] }) })),
    ),
    validator('json', toStandardSchemaV1(LegalSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/logo',
    describeRoute({
      description: 'Returns a space with the logo',
      responses: { '200': OneSpaceWithLogoResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ examples: ['P18784'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/persons',
    describeRoute({ description: 'Returns list of persons', responses: { '200': PersonResponse } }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ examples: ['P15646476'] }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Function: Type.Optional(Type.String({ examples: ['employee'] })),
          Range: Type.Optional(Type.String({ examples: ['10-19'] })),
          Name: Type.Optional(Type.String({ examples: ['Germain'] })),
          Validated: Type.Optional(
            Type.Union([Type.Literal('true'), Type.Literal('false')], { examples: ['true'] }),
          ),
          Email: Type.Optional(Type.String({ examples: ['maxgermain@maxgermain.com'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/persons',
    describeRoute({
      description: 'Add a Person in a Space',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ Id: Type.Optional(Type.String({ examples: ['T1234'] })) }),
                ),
              ),
            },
          },
          description: 'Id of person created',
          headers: {
            Location: {
              schema: {
                description: 'path of the person created',
                example: '/spaces/P468486/persons/P6JFH4684',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ examples: ['P198746'] }) })),
    ),
    validator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/persons/all',
    describeRoute({
      description: 'Returns list of persons even persons archived',
      responses: { '200': PersonResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ examples: ['P15646476'] }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Name: Type.Optional(Type.String({ examples: ['Germain'] })),
          Function: Type.Optional(Type.String({ examples: ['employee'] })),
          Range: Type.Optional(Type.String({ examples: ['10-19'] })),
          Validated: Type.Optional(
            Type.Union([Type.Literal('true'), Type.Literal('false')], { examples: ['true'] }),
          ),
          Email: Type.Optional(Type.String({ examples: ['maxgermain@maxgermain.com'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/persons/:memberId/player',
    describeRoute({
      description: 'Modify the role of a person',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P18784'] }),
          memberId: Type.String({ examples: ['P18784'] }),
        }),
      ),
    ),
    validator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/persons/:personId',
    describeRoute({ description: 'Returns a person', responses: { '200': OnePersonResponse } }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P15646476'] }),
          personId: Type.String({ examples: ['T18784'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id/persons/:personId',
    describeRoute({ description: 'delete a person', responses: { '204': { description: 'OK' } } }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P18784'] }),
          personId: Type.String({ examples: ['P18784'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/persons/:personId',
    describeRoute({ description: 'Modify a person', responses: { '204': { description: 'OK' } } }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P18784'] }),
          personId: Type.String({ examples: ['P18784'] }),
        }),
      ),
    ),
    validator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/persons/:personId/details',
    describeRoute({
      description: 'Returns all details of a person',
      responses: { '200': DetailsResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P15646476'] }),
          personId: Type.String({ examples: ['T18784'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/persons/:personId/details',
    describeRoute({
      description: 'Replace or Add a contact detail for a person',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P18784'] }),
          personId: Type.String({ examples: ['P18784'] }),
        }),
      ),
    ),
    validator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id/persons/:personId/details/:designation',
    describeRoute({
      description: 'delete a contact detail for a person',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P18784'] }),
          personId: Type.String({ examples: ['P18784'] }),
          designation: Type.String({ examples: ['P18784'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/persons/:personId/folders',
    describeRoute({
      description: 'Returns list of folders with exceptionnal access of the person personId',
      responses: { '200': FolderResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P15646476'] }),
          personId: Type.String({ examples: ['T18784'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ Range: Type.Optional(Type.String({ examples: ['10-19'] })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/persons/:personId/groups',
    describeRoute({
      description: 'Returns list of groups of the person personId',
      responses: { '200': GroupResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P15646476'] }),
          personId: Type.String({ examples: ['T18784'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/persons/:personId/portfolios',
    describeRoute({
      description: 'Returns list of portfolios of the person personId',
      responses: { '200': PortfoliosResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P15646476'] }),
          personId: Type.String({ examples: ['T18784'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/persons/:personId/portfolios',
    describeRoute({
      description: 'Create a portfolio for the person personId',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ Id: Type.Optional(Type.String({ examples: ['P1234'] })) }),
                ),
              ),
            },
          },
          description: 'Id of the portfolio created',
          headers: {
            Location: {
              schema: {
                description: 'path of the portfolio created',
                example: '/spaces/P468486/persons/P6JFH4FGFGGz84/portfolios/PM6965TUGA',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P198746'] }),
          personId: Type.String({ examples: ['T18784'] }),
        }),
      ),
    ),
    validator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/portfolios/:portfolioId/persons/:memberId',
    describeRoute({
      description: 'Add/Modify/Delete a person in a portfolio (except manager)',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P18784'] }),
          memberId: Type.String({ examples: ['P18784'] }),
          portfolioId: Type.String({ examples: ['T18784'] }),
        }),
      ),
    ),
    validator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/professional-vehicles',
    describeRoute({
      description: 'Returns list of professionalvehicles for the space {id}',
      responses: { '200': ProfessionalVehicleResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ examples: ['P15646476'] }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ Designation: Type.Optional(Type.String({ examples: ['peugeot'] })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/professional-vehicles',
    describeRoute({
      description: 'Create a professional vehicle for the space',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ Id: Type.Optional(Type.String({ examples: ['T1234'] })) }),
                ),
              ),
            },
          },
          description: 'Id of the professional vehicle created',
          headers: {
            Location: {
              schema: {
                description: 'path of the professional vehicle created',
                example: '/spaces/P468486/professionalvehicles/T6JFH4FGFGGz84/',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ examples: ['P198746'] }) })),
    ),
    validator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/settings/nf203/logs',
    describeRoute({
      description: 'Returns state of activation of logs',
      responses: { '200': LogsResponse },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ examples: ['P15646476'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/settings/nf203/logs',
    describeRoute({
      description: 'Enable/Disable logs',
      responses: { '204': { description: 'Nothing' } },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ examples: ['P198746'] }) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ Enabled: Type.Optional(Type.Boolean({ examples: [true] })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/status',
    describeRoute({
      description: 'Returns all status of the space',
      responses: { '200': StatusResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ examples: ['P15646476'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/status',
    describeRoute({
      description: 'Replace or Add a status',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ examples: ['P18784'] }) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Code: Type.Optional(Type.String({ examples: ['COD'] })),
          Comment: Type.Optional(Type.String({ examples: ['my first code'] })),
          Label: Type.Optional(Type.String({ examples: ['code 1'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id/status/:code',
    describeRoute({
      description: 'delete a status of the space',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P18784'] }),
          code: Type.String({ examples: ['P18784'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/tax-contracts',
    describeRoute({
      description: 'Returns list of tax contracts for the space {id}',
      responses: { '200': TaxContractResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ examples: ['P15646476'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/tax-contracts',
    describeRoute({
      description: 'Create a tax contract for the space',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ Id: Type.Optional(Type.String({ examples: ['T1234'] })) }),
                ),
              ),
            },
          },
          description: 'Id of the tax contract created',
          headers: {
            Location: {
              schema: {
                description: 'path of the tax contract created',
                example: '/spaces/P468486/taxcontract/T6JFH4FGFGGz84/',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ examples: ['P198746'] }) })),
    ),
    validator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/triggers',
    describeRoute({
      description: 'Returns list of triggers for the space {id}',
      responses: { '200': TriggersResponse },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ examples: ['P15646476'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/triggers/:name',
    describeRoute({
      description: 'Creates a trigger for the space id',
      responses: { '201': { description: 'nothing' } },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P198746'] }),
          name: Type.String({ examples: ['collect'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id/triggers/:name',
    describeRoute({
      description: 'Deletes a trigger for the space id',
      responses: { '204': { description: 'nothing' } },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P198746'] }),
          name: Type.String({ examples: ['collect'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/common-folders/:id',
    describeRoute({
      description: 'Delete a common folder',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T18784'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/common-folders/:id',
    describeRoute({
      description: 'Modify a common folder',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T18784'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/company-entities/:id/follow-ups',
    describeRoute({
      description: 'Returns folder of the company entity',
      responses: { '200': FolderResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T15646IFHA476'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/customers',
    describeRoute({
      description: 'Returns folder with Id and customer data',
      responses: { '200': CustomerResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ spaceId: Type.String({ examples: ['P156HUFHA476'] }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          CustomerNumber: Type.Optional(Type.String()),
          WithContractingPartner: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/customers/all',
    describeRoute({
      description: 'Returns folder with Id and customer data (even archived)',
      responses: { '200': CustomerResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ spaceId: Type.String({ examples: ['P156HUFHA476'] }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          CustomerNumber: Type.Optional(Type.String()),
          WithContractingPartner: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/documents',
    describeRoute({
      description: 'Returns documents of the folder',
      responses: { '200': DocumentSearchResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ spaceId: Type.String({ examples: ['P156HUFHA476'] }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          FullText: Type.Optional(Type.String({ examples: ['durand'] })),
          Range: Type.Optional(Type.String({ examples: ['10-19'] })),
          Class: Type.Optional(Type.String({ examples: ['payslip'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/documents/:documentId',
    describeRoute({ description: 'modify a doc', responses: { '204': { description: 'OK' } } }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
          documentId: Type.String({ examples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    validator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/documents/:documentId/extend',
    describeRoute({
      description: 'read the data of a document',
      responses: { '200': DocumentDataResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          documentId: Type.String({ examples: ['P15646IFHA476'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/documents/:documentId/extend',
    describeRoute({
      description: 'Add a data to a document',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ Id: Type.Optional(Type.String({ examples: ['P1234'] })) }),
                ),
              ),
            },
          },
          description: 'Id of document created',
          headers: {
            Location: {
              schema: {
                description: 'path of the document created',
                example: '/folders/PFJOJAF14546/documents/P48548FDAF',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          documentId: Type.String({ examples: ['P1987HGFKJFAA46'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/documents/:documentId/folders',
    describeRoute({
      description: 'Returns versions of the document',
      responses: { '200': OneDocumentFoldersResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          documentId: Type.String({ examples: ['P15646IFHA476'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/documents/:documentId/mailing',
    describeRoute({
      description: 'send by mail a document',
      responses: { '200': MailingResponse },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          documentId: Type.String({ examples: ['P1987HGFKJFAA46'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/documents/:documentId/mailingprice',
    describeRoute({
      description: 'returns the number of pages and the price of the pdf to send by mail',
      responses: { '200': MailingResponse },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          documentId: Type.String({ examples: ['P1987HGFKJFAA46'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/documents/:documentId/versions',
    describeRoute({
      description: 'Returns versions of the document',
      responses: { '200': DocumentResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          documentId: Type.String({ examples: ['P15646IFHA476'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/documents/:documentId/versions',
    describeRoute({
      description: 'Add a version to a document and set it as current',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ Id: Type.Optional(Type.String({ examples: ['P1234'] })) }),
                ),
              ),
            },
          },
          description: 'Id of document created',
          headers: {
            Location: {
              schema: {
                description: 'path of the document created',
                example: '/folders/PFJOJAF14546/documents/P48548FDAF',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          documentId: Type.String({ examples: ['P1987HGFKJFAA46'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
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
    validator(
      'form',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/documents/:documentId/versions/current',
    describeRoute({
      description: 'Returns current version of the document',
      responses: { '200': CurrentDocumentResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          documentId: Type.String({ examples: ['P15646IFHA476'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/documents/:id/access',
    describeRoute({
      description: 'Returns accesses of one document',
      responses: { '200': OneAccessDocumentResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P15646IFHA476'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/documents/:id/accounting',
    describeRoute({
      description: 'Returns the document with the accounting property',
      responses: { '200': OneAccountingResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P15646IFHA476'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/documents/:id/download',
    describeRoute({
      description: 'Returns content of one document',
      responses: { '200': OneDocumentResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P15646IFHA476'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/employees',
    describeRoute({
      description: 'Returns folders with Id and employee data',
      responses: { '200': EmployeeResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ spaceId: Type.String({ examples: ['P156HUFHA476'] }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          SSNumber: Type.Optional(Type.String()),
          EmployeeNumber: Type.Optional(Type.String()),
          WithContractingPartner: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/employees/all',
    describeRoute({
      description: 'Returns folders with Id and employee data (even archived)',
      responses: { '200': EmployeeResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ spaceId: Type.String({ examples: ['P156HUFHA476'] }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          SSNumber: Type.Optional(Type.String()),
          EmployeeNumber: Type.Optional(Type.String()),
          WithContractingPartner: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/employers',
    describeRoute({
      description: 'Returns folders with Id and employer data',
      responses: { '200': EmployeeResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ spaceId: Type.String({ examples: ['P156HUFHA476'] }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          EmployeeNumber: Type.Optional(Type.String()),
          WithContractingPartner: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/employers/all',
    describeRoute({
      description: 'Returns folders with Id and employer data (even archived)',
      responses: { '200': EmployeeResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ spaceId: Type.String({ examples: ['P156HUFHA476'] }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          EmployeeNumber: Type.Optional(Type.String()),
          WithContractingPartner: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/extend',
    describeRoute({
      description: 'read the data of a space',
      responses: { '200': OneSpaceWithExtendResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ spaceId: Type.String({ examples: ['P156HUFHA476'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/extend',
    describeRoute({
      description: 'Add a data to a space',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ Id: Type.Optional(Type.String({ examples: ['P1234'] })) }),
                ),
              ),
            },
          },
          description: 'Id of document created',
          headers: {
            Location: {
              schema: {
                description: 'path of the document created',
                example: '/folders/PFJOJAF14546/documents/P48548FDAF',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ spaceId: Type.String({ examples: ['P156HUFHA476'] }) })),
    ),
    validator('json', toStandardSchemaV1(Type.Object({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders',
    describeRoute({
      description: 'Returns folders of the space',
      responses: { '200': FolderResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ spaceId: Type.String({ examples: ['P156HUFHA476'] }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Name: Type.Optional(Type.String({ examples: ['Secrétariat juridique'] })),
          Keywords: Type.Optional(Type.String({ examples: ['juridique'] })),
          RootFolders: Type.Optional(Type.Literal('all', { examples: ['all'] })),
          Range: Type.Optional(Type.String({ examples: ['10-19'] })),
          Class: Type.Optional(Type.String({ examples: ['social'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/all',
    describeRoute({
      description: 'Returns folders of the space (even archived)',
      responses: { '200': FolderResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ spaceId: Type.String({ examples: ['P156HUFHA476'] }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Name: Type.Optional(Type.String({ examples: ['Secrétariat juridique'] })),
          Range: Type.Optional(Type.String({ examples: ['10-19'] })),
          Keywords: Type.Optional(Type.String({ examples: ['juridique'] })),
          Class: Type.Optional(Type.String({ examples: ['social'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/bank-statements/:documentId',
    describeRoute({
      description: 'delete a bank statement',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
          folderId: Type.String({ examples: ['PJOFJAFA8Y'] }),
          documentId: Type.String({ examples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/bank-statements/:documentId',
    describeRoute({
      description: 'modify a bank statement',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
          folderId: Type.String({ examples: ['PJOFJAFA8Y'] }),
          documentId: Type.String({ examples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Balance: Type.Optional(Type.Number({ examples: [1352.63] })),
          Number: Type.Optional(Type.Number({ examples: ['10015848'] })),
          StatementDate: Type.Optional(Type.String({ examples: ['20160801'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/contractual-documents/:documentId',
    describeRoute({
      description: 'delete a contractual document',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
          folderId: Type.String({ examples: ['PJOFJAFA8Y'] }),
          documentId: Type.String({ examples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/contractual-documents/:documentId',
    describeRoute({
      description: 'modify a contractual document',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
          folderId: Type.String({ examples: ['PJOFJAFA8Y'] }),
          documentId: Type.String({ examples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    validator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/corporate-tax-declarations/:documentId',
    describeRoute({
      description: 'delete a corporate tax declaration',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
          folderId: Type.String({ examples: ['PJOFJAFA8Y'] }),
          documentId: Type.String({ examples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/corporate-tax-declarations/:documentId',
    describeRoute({
      description: 'modify a coporate tax declaration',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
          folderId: Type.String({ examples: ['PJOFJAFA8Y'] }),
          documentId: Type.String({ examples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    validator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/expense-proofs/:documentId',
    describeRoute({
      description: 'delete an expense proof',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
          folderId: Type.String({ examples: ['PJOFJAFA8Y'] }),
          documentId: Type.String({ examples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/expense-proofs/:documentId',
    describeRoute({
      description: 'modify an expense report',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
          folderId: Type.String({ examples: ['PJOFJAFA8Y'] }),
          documentId: Type.String({ examples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    validator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/expense-reports/:documentId',
    describeRoute({
      description: 'delete an expense report',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
          folderId: Type.String({ examples: ['PJOFJAFA8Y'] }),
          documentId: Type.String({ examples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/expense-reports/:documentId',
    describeRoute({
      description: 'modify an expense report',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
          folderId: Type.String({ examples: ['PJOFJAFA8Y'] }),
          documentId: Type.String({ examples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    validator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/invoices/:documentId',
    describeRoute({
      description: 'delete an invoice document',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
          folderId: Type.String({ examples: ['PJOFJAFA8Y'] }),
          documentId: Type.String({ examples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/invoices/:documentId',
    describeRoute({ description: 'modify a invoice', responses: { '204': { description: 'OK' } } }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
          folderId: Type.String({ examples: ['PJOFJAFA8Y'] }),
          documentId: Type.String({ examples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    validator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:folderId/nominative-social-declarations/:documentId',
    describeRoute({
      description: 'get a nominative social declaration',
      responses: { '200': OneNSDResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
          folderId: Type.String({ examples: ['PJOFJAFA8Y'] }),
          documentId: Type.String({ examples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/other-taxes/:documentId',
    describeRoute({
      description: 'delete a tax declaration',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
          folderId: Type.String({ examples: ['PJOFJAFA8Y'] }),
          documentId: Type.String({ examples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/other-taxes/:documentId',
    describeRoute({
      description: 'modify an other tax declaration',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
          folderId: Type.String({ examples: ['PJOFJAFA8Y'] }),
          documentId: Type.String({ examples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Amount: Type.Optional(Type.Number({ examples: [132.63] })),
          DeclarationDate: Type.Optional(Type.String({ examples: ['20160801'] })),
          Reference: Type.Optional(Type.String({ examples: ['décla CFE'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/payrolls/:documentId',
    describeRoute({ description: 'delete a payroll', responses: { '204': { description: 'OK' } } }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
          folderId: Type.String({ examples: ['PJOFJAFA8Y'] }),
          documentId: Type.String({ examples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/payrolls/:documentId',
    describeRoute({ description: 'modify a payroll', responses: { '204': { description: 'OK' } } }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
          folderId: Type.String({ examples: ['PJOFJAFA8Y'] }),
          documentId: Type.String({ examples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    validator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:folderId/payrolls/:documentId/refresh',
    describeRoute({
      description: 'recalculate a payroll',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ Id: Type.Optional(Type.String({ examples: ['T1234'] })) }),
                ),
              ),
            },
          },
          description: 'Id of the payroll generated',
        },
        '204': { description: 'OK' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
          folderId: Type.String({ examples: ['PJOFJAFA8Y'] }),
          documentId: Type.String({ examples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/payslips/:documentId',
    describeRoute({ description: 'delete a payslip', responses: { '204': { description: 'OK' } } }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
          folderId: Type.String({ examples: ['PJOFJAFA8Y'] }),
          documentId: Type.String({ examples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/payslips/:documentId',
    describeRoute({ description: 'modify a payslip', responses: { '204': { description: 'OK' } } }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
          folderId: Type.String({ examples: ['PJOFJAFA8Y'] }),
          documentId: Type.String({ examples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    validator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/social-contracts/:documentId',
    describeRoute({
      description: 'delete a social contract',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
          folderId: Type.String({ examples: ['PJOFJAFA8Y'] }),
          documentId: Type.String({ examples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/social-contracts/:documentId',
    describeRoute({
      description: 'modify a social contract',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
          folderId: Type.String({ examples: ['PJOFJAFA8Y'] }),
          documentId: Type.String({ examples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    validator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/social-declarations/:documentId',
    describeRoute({
      description: 'delete a social declaration',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
          folderId: Type.String({ examples: ['PJOFJAFA8Y'] }),
          documentId: Type.String({ examples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/social-declarations/:documentId',
    describeRoute({
      description: 'modify a social declaration',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
          folderId: Type.String({ examples: ['PJOFJAFA8Y'] }),
          documentId: Type.String({ examples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Amount: Type.Optional(Type.Number({ examples: [132.63] })),
          DeclarationDate: Type.Optional(Type.String({ examples: ['20160801'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/vat-declarations/:documentId',
    describeRoute({
      description: 'delete a VAT declaration',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
          folderId: Type.String({ examples: ['PJOFJAFA8Y'] }),
          documentId: Type.String({ examples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/vat-declarations/:documentId',
    describeRoute({
      description: 'modify a vat declaration',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
          folderId: Type.String({ examples: ['PJOFJAFA8Y'] }),
          documentId: Type.String({ examples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    validator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id',
    describeRoute({
      description: 'Returns folder with Id',
      responses: { '200': OneFolderResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T15646476'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id',
    describeRoute({
      description: 'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate)',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T18784'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/accounting-year',
    describeRoute({
      description: 'delete an AccountingYear',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T18784'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/accounting-year',
    describeRoute({
      description:
        'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and AccountingYear data',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T18784'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/accountings',
    describeRoute({
      description:
        'Returns accountings documents of the folder (results and taxation or accountingyear)',
      responses: { '200': AccountingResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T15646IFHA476'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Date: Type.Optional(Type.String({ examples: ['20160321,null'] })),
          FolderDate: Type.Optional(Type.String({ examples: ['20180306,null'] })),
          Title: Type.Optional(Type.String({ examples: ['Accounting'] })),
          Workbook: Type.Optional(Type.String({ examples: ['Accounting'] })),
          Class: Type.Optional(Type.String({ examples: ['Invoice'] })),
          AccountedOn: Type.Optional(Type.String({ examples: ['20180201,null'] })),
          WithFolders: Type.Optional(Type.String({ examples: ['yes'] })),
          Range: Type.Optional(Type.String({ examples: ['10-19'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/accountings-journal',
    describeRoute({
      description: 'journal of accountings document delivered to a customer',
      responses: { '200': AccountingsJournalResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T15646IFHA476'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          DeliveryDate: Type.Optional(Type.String({ examples: ['20191123082536,null'] })),
          AccountingDate: Type.Optional(Type.String({ examples: ['20170215,null'] })),
          Number: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          Workbook: Type.Optional(Type.String({ examples: ['cashwoucher'] })),
          YearMonth: Type.Optional(Type.String({ examples: ['201802'] })),
          Class: Type.Optional(Type.String({ examples: ['invoice'] })),
          Code: Type.Optional(Type.String({ examples: ['delivered'] })),
          TargetFolderName: Type.Optional(Type.String({ examples: ['Exercice*'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/bank',
    describeRoute({
      description: 'Returns folder with Id and bank data',
      responses: { '200': OneBankResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T15646476'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/bank',
    describeRoute({
      description:
        'Delete a Folder (except Name, Class, ModificationDate and ArchivalDate) and Bank data',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T18784'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/bank',
    describeRoute({
      description:
        'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Bank data',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T18784'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/bank-statements',
    describeRoute({
      description: 'Returns bank statements of the folder bank',
      responses: { '200': BankStatementResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T15646IFHA476'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Date: Type.Optional(Type.String({ examples: ['20160321, null'] })),
          Number: Type.Optional(Type.String({ examples: ['201603'] })),
          Range: Type.Optional(Type.String({ examples: ['10-19'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/bank-statements',
    describeRoute({
      description: 'Add a bank statement in a folder bank',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ Id: Type.Optional(Type.String({ examples: ['T1234'] })) }),
                ),
              ),
            },
          },
          description: 'Id of document created',
          headers: {
            Location: {
              schema: {
                description: 'path of the document created',
                example: '/folders/PFJOJAF14546/bankstatements/P48548FDAF',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P1987HGFKJFAA46'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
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
                Content64Encoded: Type.Optional(Type.String({ examples: ['gjgjJ9FJA829H9HA18B'] })),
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
    validator(
      'form',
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
          Balance: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          Code: Type.Optional(Type.String({ examples: ['COD'] })),
          Comment: Type.Optional(Type.String({ examples: ['my document'] })),
          Date: Type.Optional(Type.String({ examples: ['20161203'] })),
          File: Type.Optional(Type.String()),
          Number: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          StatementDate: Type.Optional(Type.String({ examples: ['20160801'] })),
          Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/collective-decision',
    describeRoute({
      description:
        'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Collective Decision data',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T18784'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/common-folders',
    describeRoute({
      description: 'Returns common folders of a folder',
      responses: { '200': FolderResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P15646IFHA476'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Name: Type.Optional(Type.String({ examples: ['Folder one'] })),
          Keywords: Type.Optional(Type.String({ examples: ['juridique'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/common-folders',
    describeRoute({
      description: 'Add a common folder in another folder',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ Id: Type.Optional(Type.String({ examples: ['T1234'] })) }),
                ),
              ),
            },
          },
          description: 'Id of folder created',
          headers: {
            Location: {
              schema: {
                description: 'path of the folder created',
                example: 'spaces/P464864/folders/PFJOJAF14546/common-folders/P48548FDAF',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P1987HGFKJFAA46'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/common-folders/all',
    describeRoute({
      description: 'Returns common folders (even archived) of a folder',
      responses: { '200': FolderResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P15646IFHA476'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Name: Type.Optional(Type.String({ examples: ['Folder one'] })),
          Keywords: Type.Optional(Type.String({ examples: ['juridique'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/contracting-partner',
    describeRoute({
      description: 'Returns all contracting partners of a contract',
      responses: { '200': ContractingPartnerResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T15646IFHA476'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/contracting-partner/space',
    describeRoute({
      description: 'Returns collector space of a contract',
      responses: { '200': ContractingPartnerResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T15646IFHA476'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/contractual-documents',
    describeRoute({
      description: 'Returns documents of the folder',
      responses: { '200': ContractualDocumentResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T15646IFHA476'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Date: Type.Optional(Type.String({ examples: ['20160321,null'] })),
          FolderDate: Type.Optional(Type.String({ examples: ['20180306,null'] })),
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
              { examples: ['amendment'] },
            ),
          ),
          Range: Type.Optional(Type.String({ examples: ['10-19'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/contractual-documents',
    describeRoute({
      description: 'Add a document in a folder',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ Id: Type.Optional(Type.String({ examples: ['T1234'] })) }),
                ),
              ),
            },
          },
          description: 'Id of document created',
          headers: {
            Location: {
              schema: {
                description: 'path of the document created',
                example: '/folders/PFJOJAF14546/contractual-documents/P48548FDAF',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P1987HGFKJFAA46'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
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
                Content64Encoded: Type.Optional(Type.String({ examples: ['gjgjJ9FJA829H9HA18B'] })),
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
    validator(
      'form',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/contractual-relationship',
    describeRoute({
      description: 'Returns folder with Id and contractual-relationship data',
      responses: { '200': OneContractualRelationshipResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T15646476'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/coporate-tax-declarations',
    describeRoute({
      description: 'Returns corporate tax declarations',
      responses: { '200': CorporateTaxDeclarationResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T15646IFHA476'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Date: Type.Optional(Type.String({ examples: ['20160321, null'] })),
          Range: Type.Optional(Type.String({ examples: ['10-19'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/coporate-tax-declarations',
    describeRoute({
      description: 'Add a corporate tax declaration',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ Id: Type.Optional(Type.String({ examples: ['T1234'] })) }),
                ),
              ),
            },
          },
          description: 'Id of document created',
          headers: {
            Location: {
              schema: {
                description: 'path of the document created',
                example: '/folders/PFJOJAF14546/coporatetaxdeclarations/P48548FDAF',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P1987HGFKJFAA46'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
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
                Content64Encoded: Type.Optional(Type.String({ examples: ['gjgjJ9FJA829H9HA18B'] })),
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
    validator(
      'form',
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
          Amount: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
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
          Rate: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          TaxBase: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/customer',
    describeRoute({
      description: 'Returns folder with Id and customer data',
      responses: { '200': OneCustomerResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T15646476'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/customer',
    describeRoute({
      description: 'delete a customer',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T18784'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/customer',
    describeRoute({
      description:
        'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Customer data',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T18784'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/deliveries-journal',
    describeRoute({
      description: 'journal of documents delivered to a customer',
      responses: { '200': DeliveriesJournalResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T15646IFHA476'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          DeliveryDate: Type.Optional(Type.String({ examples: ['20191123082536,null'] })),
          AccountingDate: Type.Optional(Type.String({ examples: ['20170215,null'] })),
          Number: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          Class: Type.Optional(Type.String({ examples: ['invoice'] })),
          TargetFolderName: Type.Optional(Type.String({ examples: ['Exercice*'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/documents',
    describeRoute({
      description: 'Returns documents of the folder',
      responses: { '200': DocumentResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T15646IFHA476'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Date: Type.Optional(Type.String({ examples: ['20160321,null'] })),
          Title: Type.Optional(Type.String({ examples: ['Facture EDF'] })),
          FolderDate: Type.Optional(Type.String({ examples: ['20180306,null'] })),
          Class: Type.Optional(Type.String({ examples: ['Contract'] })),
          Range: Type.Optional(Type.String({ examples: ['10-19'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/documents',
    describeRoute({
      description: 'Add a document in a folder',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ Id: Type.Optional(Type.String({ examples: ['P1234'] })) }),
                ),
              ),
            },
          },
          description: 'Id of document created',
          headers: {
            Location: {
              schema: {
                description: 'path of the document created',
                example: '/folders/PFJOJAF14546/documents/P48548FDAF',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P1987HGFKJFAA46'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Union([
          Type.Object({ DocumentId: Type.Optional(Type.String({ examples: ['PBUFBAUBF1531'] })) }),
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
                Content64Encoded: Type.Optional(Type.String({ examples: ['gjgjJ9FJA829H9HA18B'] })),
                Name: Type.Optional(Type.String({ examples: ['MonDocument.pdf'] })),
              }),
            ),
            Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
          }),
        ]),
      ),
    ),
    validator(
      'form',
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/documents/:documentId/detach',
    describeRoute({
      description: 'Detach a doc of a folder',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P18784'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
          documentId: Type.String({ examples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/employee',
    describeRoute({
      description: 'Returns folder with Id and employee data',
      responses: { '200': OneEmployeeResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T15646476'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/employee',
    describeRoute({
      description:
        'Delete a Folder (except Name, Class, ModificationDate and ArchivalDate) and Employee data',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T18784'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/employee',
    describeRoute({
      description:
        'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Employee data',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T18784'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/expense-proofs',
    describeRoute({
      description: 'Returns expense proofs of the folder (social, followup or exchange)',
      responses: { '200': ExpenseProofResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T15646IFHA476'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Date: Type.Optional(Type.String({ examples: ['20160321,null'] })),
          FolderDate: Type.Optional(Type.String({ examples: ['20180306,null'] })),
          Status: Type.Optional(
            Type.Union([Type.Literal('R'), Type.Literal('W'), Type.Literal('V')], {
              examples: ['R'],
            }),
          ),
          NoExpenseReport: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          Range: Type.Optional(Type.String({ examples: ['10-19'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/expense-proofs',
    describeRoute({
      description: 'Add a expense proof in a folder followup or exchange',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ Id: Type.Optional(Type.String({ examples: ['T1234'] })) }),
                ),
              ),
            },
          },
          description: 'Id of expense proof created',
          headers: {
            Location: {
              schema: {
                description: 'path of the expense proof created',
                example: '/folders/PFJOJAF14546/expenseproofs/P48548FDAF',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P1987HGFKJFAA46'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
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
                Content64Encoded: Type.Optional(Type.String({ examples: ['gjgjJ9FJA829H9HA18B'] })),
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
    validator(
      'form',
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
          BeforeVAT: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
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
          VAT: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/expense-reports',
    describeRoute({
      description: 'Returns expense reports of the folder (social or followup)',
      responses: { '200': ExpenseReportResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T15646IFHA476'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Date: Type.Optional(Type.String({ examples: ['20160321,null'] })),
          FolderDate: Type.Optional(Type.String({ examples: ['20180306,null'] })),
          WithExtend: Type.Optional(
            Type.Union([Type.Literal('true'), Type.Literal('false')], { examples: ['true'] }),
          ),
          Range: Type.Optional(Type.String({ examples: ['10-19'] })),
          ProcessingDate: Type.Optional(Type.String({ examples: ['20180526,null'] })),
          ExpenseDate: Type.Optional(Type.Any({ examples: ['20180526,null'] })),
          SortOrder: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['asc'] }),
          ),
          SortName: Type.Optional(
            Type.Union(
              [Type.Literal('ExpenseDate'), Type.Literal('InclVAT'), Type.Literal('Title')],
              { examples: ['ExpenseDate'] },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/expense-reports',
    describeRoute({
      description: 'Add a expense report in a folder followup',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ Id: Type.Optional(Type.String({ examples: ['T1234'] })) }),
                ),
              ),
            },
          },
          description: 'Id of expense report created',
          headers: {
            Location: {
              schema: {
                description: 'path of the expense report created',
                example: '/folders/PFJOJAF14546/expensereports/P48548FDAF',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P1987HGFKJFAA46'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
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
                Content64Encoded: Type.Optional(Type.String({ examples: ['gjgjJ9FJA829H9HA18B'] })),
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
    validator(
      'form',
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
          BeforeVAT: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          Code: Type.Optional(Type.String({ examples: ['COD'] })),
          Comment: Type.Optional(Type.String({ examples: ['my document'] })),
          Date: Type.Optional(Type.String({ examples: ['20161203'] })),
          ExpenseDate: Type.Optional(Type.String({ examples: ['20200202'] })),
          File: Type.Optional(Type.String()),
          InclVAT: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ProcessingDate: Type.Optional(Type.String({ examples: ['20200203'] })),
          Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
          VAT: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/expense-reports/:expenseReportId/expense-proofs',
    describeRoute({
      description: 'Returns expense proofs linked to the expenseReportId',
      responses: { '200': ExpenseProofResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T15646IFHA476'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
          expenseReportId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Date: Type.Optional(Type.String({ examples: ['20160321'] })),
          Status: Type.Optional(
            Type.Union([Type.Literal('R'), Type.Literal('W'), Type.Literal('V')], {
              examples: ['R'],
            }),
          ),
          FolderDate: Type.Optional(Type.String({ examples: [20180202000000] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/insurance',
    describeRoute({
      description: 'Returns folder with Id and insurance data',
      responses: { '200': OneInsuranceResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T15646476'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/insurance',
    describeRoute({
      description:
        'Delete a Folder (except Name, Class, ModificationDate and ArchivalDate) and Insurance data',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T18784'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/insurance',
    describeRoute({
      description:
        'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Insurance data',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T18784'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/invoices',
    describeRoute({
      description:
        'Returns invoices of the folder (customer, provider, accountingyear or root folders customers or providers)',
      responses: { '200': InvoiceResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T15646IFHA476'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Title: Type.Optional(Type.String({ examples: ['factrure'] })),
          Date: Type.Optional(Type.String({ examples: ['20160321,null'] })),
          Number: Type.Optional(Type.String({ examples: [23585] })),
          InclVAT: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          BeforeVAT: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          DueDate: Type.Optional(Type.String({ examples: ['20201231,20211231'] })),
          PaymentDate: Type.Optional(Type.String({ examples: ['20201201,20211201'] })),
          InvoiceDate: Type.Optional(Type.String({ examples: ['20201201'] })),
          FolderDate: Type.Optional(Type.String({ examples: ['20180306,null'] })),
          AccountedOn: Type.Optional(Type.String({ examples: ['20220101'] })),
          WithExtend: Type.Optional(Type.String({ examples: ['202102,null'] })),
          Extend: Type.Optional(
            Type.String({
              examples: [
                '[{"Name":"field1","Equals":"test"},{"Name":"field2","Start":"20180101"},{"Name":"field3","End":"20190101"}]',
              ],
            }),
          ),
          Range: Type.Optional(Type.String({ examples: ['10-19'] })),
          SortOrder: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['asc'] }),
          ),
          SortName: Type.Optional(
            Type.Union(
              [
                Type.Literal('DueDate'),
                Type.Literal('PaymentDate'),
                Type.Literal('InvoiceDate'),
                Type.Literal('InclVAT'),
                Type.Literal('Contracting'),
                Type.Literal('Title'),
              ],
              { examples: ['PaymentDate'] },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/invoices',
    describeRoute({
      description: 'Add a invoice in a folder of a customer or a provider',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ Id: Type.Optional(Type.String({ examples: ['T1234'] })) }),
                ),
              ),
            },
          },
          description: 'Id of invoice created',
          headers: {
            Location: {
              schema: {
                description: 'path of the invoice created',
                example: '/folders/PFJOJAF14546/invoices/P48548FDAF',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P1987HGFKJFAA46'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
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
                Content64Encoded: Type.Optional(Type.String({ examples: ['gjgjJ9FJA829H9HA18B'] })),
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
    validator(
      'form',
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
          BeforeVAT: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          Code: Type.Optional(Type.String({ examples: ['COD'] })),
          Comment: Type.Optional(Type.String({ examples: ['my document'] })),
          Date: Type.Optional(Type.String({ examples: ['20161203'] })),
          DueDate: Type.Optional(Type.String({ examples: [20190130] })),
          File: Type.Optional(Type.String()),
          InclVAT: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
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
          VAT: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/legal-entity',
    describeRoute({
      description: 'Returns legal entity of a follow up folder',
      responses: { '200': LegalEntityFollowResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T15646IFHA476'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/loan',
    describeRoute({
      description: 'Returns folder with Id and loan data',
      responses: { '200': OneLoanResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T15646476'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/loan',
    describeRoute({
      description:
        'Delete a Folder (except Name, Class, ModificationDate and ArchivalDate) and Loan data',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T18784'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/loan',
    describeRoute({
      description:
        'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Loan data',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T18784'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/messages',
    describeRoute({
      description: 'Returns messages of the folder',
      responses: { '200': MessageResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
          id: Type.String({ examples: ['P18784'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Text: Type.Optional(Type.String({ examples: ['*welcom*'] })),
          Range: Type.Optional(Type.String({ examples: ['10-19'] })),
          MessageDate: Type.Optional(Type.String({ examples: ['20190202'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/messages',
    describeRoute({
      description: 'Write a message in the journal of a folder',
      responses: { '200': { description: 'OK' } },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P18784'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/messages/:messageId',
    describeRoute({
      description: 'Returns message with Id',
      responses: { '200': OneMessageResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T15646476'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
          messageId: Type.String({ examples: ['TJOFJAFA8Y'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/messages/:messageId',
    describeRoute({ description: 'Modify a Message', responses: { '204': { description: 'OK' } } }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P18784'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
          messageId: Type.String({ examples: ['TJOFJAFA8Y'] }),
        }),
      ),
    ),
    validator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/nominative-social-declarations',
    describeRoute({
      description: 'Returns nominative social declarations of the folder social',
      responses: { '200': NSDResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T15646IFHA476'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Date: Type.Optional(Type.String({ examples: ['20160321, null'] })),
          Range: Type.Optional(Type.String({ examples: ['10-19'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/other-taxes',
    describeRoute({
      description: 'Returns other taxes declarations',
      responses: { '200': OtherTaxResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T15646IFHA476'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Date: Type.Optional(Type.String({ examples: ['20160321, null'] })),
          Range: Type.Optional(Type.String({ examples: ['10-19'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/other-taxes',
    describeRoute({
      description: 'Add a tax declaration',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ Id: Type.Optional(Type.String({ examples: ['T1234'] })) }),
                ),
              ),
            },
          },
          description: 'Id of document created',
          headers: {
            Location: {
              schema: {
                description: 'path of the document created',
                example: '/folders/PFJOJAF14546/othertaxes/P48548FDAF',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P1987HGFKJFAA46'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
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
                Content64Encoded: Type.Optional(Type.String({ examples: ['gjgjJ9FJA829H9HA18B'] })),
                Name: Type.Optional(Type.String({ examples: ['MonDocument.pdf'] })),
              }),
            ),
            Reference: Type.Optional(Type.String({ examples: ['décla CFE'] })),
            Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
          }),
        ]),
      ),
    ),
    validator(
      'form',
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
          Amount: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/passwords',
    describeRoute({
      description: 'Returns identifiers/passwords of the folder',
      responses: { '200': PasswordResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
          id: Type.String({ examples: ['P18784'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/passwords',
    describeRoute({
      description: 'Write a identifier/password in aa folder',
      responses: { '200': { description: 'OK' } },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P18784'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/passwords/:passwordId',
    describeRoute({
      description: 'Returns password with Id',
      responses: { '200': OnePasswordResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T15646476'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
          passwordId: Type.String({ examples: ['TJOFJAFA8Y'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/passwords/:passwordId',
    describeRoute({
      description: 'delete a password',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P18784'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
          passwordId: Type.String({ examples: ['TJOFJAFA8Y'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/passwords/:passwordId',
    describeRoute({
      description: 'Modify a Password',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P18784'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
          passwordId: Type.String({ examples: ['TJOFJAFA8Y'] }),
        }),
      ),
    ),
    validator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/payrolls',
    describeRoute({
      description: 'Returns payrolls of the folder social',
      responses: { '200': PayrollResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T15646IFHA476'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Date: Type.Optional(Type.String({ examples: ['20160321, null'] })),
          Begin: Type.Optional(Type.String({ examples: ['20160321,null'] })),
          End: Type.Optional(Type.String({ examples: ['20160321,null'] })),
          Range: Type.Optional(Type.String({ examples: ['10-19'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/payrolls',
    describeRoute({
      description: 'Add a payroll in a folder social',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ Id: Type.Optional(Type.String({ examples: ['T1234'] })) }),
                ),
              ),
            },
          },
          description: 'Id of document created',
          headers: {
            Location: {
              schema: {
                description: 'path of the document created',
                example: '/folders/PFJOJAF14546/payrolls/P48548FDAF',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P1987HGFKJFAA46'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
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
                Content64Encoded: Type.Optional(Type.String({ examples: ['gjgjJ9FJA829H9HA18B'] })),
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
    validator(
      'form',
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
          EmployeeContributions: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          EmployerContributions: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          End: Type.Optional(Type.String({ examples: ['20160831'] })),
          File: Type.Optional(Type.String()),
          NetAmount: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
          TotalGrossAmount: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/payrolls/:payrollId/nominative-social-declaration',
    describeRoute({
      description: 'Add a nominative social declaration in a folder social',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ Id: Type.Optional(Type.String({ examples: ['T1234'] })) }),
                ),
              ),
            },
          },
          description: 'Id of document created',
          headers: {
            Location: {
              schema: {
                description: 'path of the document created',
                example:
                  '/folders/PFJOJAF14546/payrolls/P48548FDAF/nominativesocialdeclaration/PFJAIFJ',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P1987HGFKJFAA46'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
          payrollId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Union([
          Type.Object({ DocumentId: Type.Optional(Type.String({ examples: ['PBUFBAUBF1531'] })) }),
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
                Content64Encoded: Type.Optional(Type.String({ examples: ['gjgjJ9FJA829H9HA18B'] })),
                Name: Type.Optional(Type.String({ examples: ['MonDocument.pdf'] })),
              }),
            ),
            Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
          }),
        ]),
      ),
    ),
    validator(
      'form',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/payrolls/:payrollId/nominative-social-declaration',
    describeRoute({
      description: 'delete a nominative social declaration in a folder social',
      responses: { '204': { description: 'OK' } },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P1987HGFKJFAA46'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
          payrollId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/payslips',
    describeRoute({
      description: 'Returns payslips of the folder employee',
      responses: { '200': PaySlipResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T15646IFHA476'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Date: Type.Optional(Type.String({ examples: ['20160321, null'] })),
          Range: Type.Optional(Type.String({ examples: ['10-19'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/payslips',
    describeRoute({
      description: 'Add a payslip in a folder employee',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ Id: Type.Optional(Type.String({ examples: ['T1234'] })) }),
                ),
              ),
            },
          },
          description: 'Id of document created',
          headers: {
            Location: {
              schema: {
                description: 'path of the document created',
                example: '/folders/PFJOJAF14546/payslips/P48548FDAF',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P1987HGFKJFAA46'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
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
                Content64Encoded: Type.Optional(Type.String({ examples: ['gjgjJ9FJA829H9HA18B'] })),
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
    validator(
      'form',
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
          EmployeeContributions: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          EmployerContributions: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          End: Type.Optional(Type.String({ examples: ['20160831'] })),
          File: Type.Optional(Type.String()),
          FixedGrossAmount: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          NetAmount: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
          TotalGrossAmount: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          Vacation: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          VariableGrossAmount: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/portfolio/:portfolioId',
    describeRoute({
      description: 'delete a secondary portfolio of a customer contract',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T18784'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
          portfolioId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/professional-vehicle',
    describeRoute({
      description: 'delete a Professional Vehicle',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T18784'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/professional-vehicle',
    describeRoute({
      description:
        'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Professional Vehicle data',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T18784'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/provider',
    describeRoute({
      description: 'Returns folder with Id and provider data',
      responses: { '200': OneProviderResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T15646476'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/provider',
    describeRoute({
      description: 'delete a provider',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T18784'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/provider',
    describeRoute({
      description:
        'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Provider data',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T18784'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/required-documents',
    describeRoute({
      description: 'list of the required documents for a person',
      responses: { '200': RequiredDocumentResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T15646IFHA476'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/required-documents/:requireddocumentid',
    describeRoute({
      description: 'Add a required document to a line',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ Id: Type.Optional(Type.String({ examples: ['P1234'] })) }),
                ),
              ),
            },
          },
          description: 'Id of document created',
          headers: {
            Location: {
              schema: {
                description: 'path of the document created',
                example: '/folders/PFJOJAF14546/documents/P48548FDAF',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P1987HGFKJFAA46'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
          requireddocumentid: Type.String({ examples: ['T156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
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
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          File: Type.Optional(Type.String()),
          Name: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/required-documents/:requireddocumentid',
    describeRoute({
      description: 'Modify the status of a requireddocument',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P18784'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
          requireddocumentid: Type.String({ examples: ['T156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/required-documents/:requireddocumentid/documents/:documentId',
    describeRoute({
      description: 'delete a document from a required document',
      responses: { '204': { description: 'OK' } },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P1987HGFKJFAA46'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
          requireddocumentid: Type.String({ examples: ['T156HUFHA476'] }),
          documentId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/sections',
    describeRoute({
      description: 'Returns sections of the folder',
      responses: { '200': SectionResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T15646IFHA476'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/social-contracts',
    describeRoute({
      description: 'Returns social contracts of the folder employee',
      responses: { '200': SocialContractResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T15646IFHA476'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Date: Type.Optional(Type.String({ examples: ['20160321, null'] })),
          Range: Type.Optional(Type.String({ examples: ['10-19'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/social-contracts',
    describeRoute({
      description: 'Add a social contract in a folder employee',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ Id: Type.Optional(Type.String({ examples: ['T1234'] })) }),
                ),
              ),
            },
          },
          description: 'Id of document created',
          headers: {
            Location: {
              schema: {
                description: 'path of the document created',
                example: '/folders/PFJOJAF14546/socialcontracts/P48548FDAF',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P1987HGFKJFAA46'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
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
                Content64Encoded: Type.Optional(Type.String({ examples: ['gjgjJ9FJA829H9HA18B'] })),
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
    validator(
      'form',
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
          WageDevelopments: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/social-declarations',
    describeRoute({
      description: 'Returns social declarations',
      responses: { '200': SocialDeclarationResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T15646IFHA476'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Date: Type.Optional(Type.String({ examples: ['20160321, null'] })),
          Range: Type.Optional(Type.String({ examples: ['10-19'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/social-declarations',
    describeRoute({
      description: 'Add a social declaration',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ Id: Type.Optional(Type.String({ examples: ['T1234'] })) }),
                ),
              ),
            },
          },
          description: 'Id of document created',
          headers: {
            Location: {
              schema: {
                description: 'path of the document created',
                example: '/folders/PFJOJAF14546/socialdeclarations/P48548FDAF',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P1987HGFKJFAA46'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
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
                Content64Encoded: Type.Optional(Type.String({ examples: ['gjgjJ9FJA829H9HA18B'] })),
                Name: Type.Optional(Type.String({ examples: ['MonDocument.pdf'] })),
              }),
            ),
            Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
          }),
        ]),
      ),
    ),
    validator(
      'form',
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
          Amount: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/social-regimes',
    describeRoute({
      description: 'Returns folder with Id and social regime data',
      responses: { '200': OneSocialRegimeResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T15646476'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/social-regimes',
    describeRoute({
      description: 'delete a social regime',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T18784'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/social-regimes',
    describeRoute({
      description:
        'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Social Regime data',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T18784'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/sum-invoices',
    describeRoute({
      description:
        'Returns sum of invoices of the folder (customer, provider, accountingyear or root folders customers or providers)',
      responses: { '200': SumInvoiceResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T15646IFHA476'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Number: Type.Optional(Type.String({ examples: [23585] })),
          InclVat: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          BeforeVAT: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          DueDate: Type.Optional(Type.String({ examples: ['20201231'] })),
          PaymentDate: Type.Optional(Type.String({ examples: ['20201201,null'] })),
          InvoiceDate: Type.Optional(Type.String({ examples: ['20201201,null'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/tax-contract',
    describeRoute({
      description:
        'Delete a Folder (except Name, Class, ModificationDate and ArchivalDate) and tax contract data',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T18784'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/tax-contract',
    describeRoute({
      description:
        'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Tax Contract data',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T18784'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/vat-declarations',
    describeRoute({
      description: 'Returns vat declarations',
      responses: { '200': VATDeclarationResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T15646IFHA476'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Date: Type.Optional(Type.String({ examples: ['20160321, null'] })),
          Range: Type.Optional(Type.String({ examples: ['10-19'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/vat-declarations',
    describeRoute({
      description: 'Add a vat declaration',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ Id: Type.Optional(Type.String({ examples: ['T1234'] })) }),
                ),
              ),
            },
          },
          description: 'Id of document created',
          headers: {
            Location: {
              schema: {
                description: 'path of the document created',
                example: '/folders/PFJOJAF14546/vatdeclarations/P48548FDAF',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P1987HGFKJFAA46'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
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
                Content64Encoded: Type.Optional(Type.String({ examples: ['gjgjJ9FJA829H9HA18B'] })),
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
    validator(
      'form',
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
          CollectedVAT: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          Comment: Type.Optional(Type.String({ examples: ['my document'] })),
          CreditVAT: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          Date: Type.Optional(Type.String({ examples: ['20161203'] })),
          DeductibleVAT: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          End: Type.Optional(Type.String({ examples: ['20160831'] })),
          ExemptTurnover: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          File: Type.Optional(Type.String()),
          Number: Type.Optional(Type.String({ examples: ['153126'] })),
          PayableVAT: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          TaxableTurnover: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/:documentClass',
    describeRoute({
      description: 'Returns document of documentClass (without specific data) of the folder',
      responses: { '200': DocumentResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T15646IFHA476'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
          documentClass: Type.String({ examples: ['birthCertificate'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/:documentClass',
    describeRoute({
      description: 'Add a document in a folder',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ Id: Type.Optional(Type.String({ examples: ['P123'] })) }),
                ),
              ),
            },
          },
          description: 'Id of document created',
          headers: {
            Location: {
              schema: {
                description: 'path of the document created',
                example: '/folders/PFJOJAF14546/documents/P48548FDAF',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P1987HGFKJFAA46'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
          documentClass: Type.String({ examples: ['birthCertificate'] }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Union([
          Type.Object({ DocumentId: Type.Optional(Type.String({ examples: ['PBUFBAUBF1531'] })) }),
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
                Content64Encoded: Type.Optional(Type.String({ examples: ['gjgjJ9FJA829H9HA18B'] })),
                Name: Type.Optional(Type.String({ examples: ['MonDocument.pdf'] })),
              }),
            ),
            Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
          }),
        ]),
      ),
    ),
    validator(
      'form',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/:documentClass',
    describeRoute({
      description: 'delete a class document',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
          id: Type.String({ examples: ['PJOFJAFA8Y'] }),
          documentClass: Type.String({ examples: ['birthCertificate'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/banks',
    describeRoute({
      description: 'Returns list of bank folders for a legal-entity',
      responses: { '200': BankResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T15646476'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/legal-entities/:id/banks',
    describeRoute({
      description: 'Add a folder for a bank',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ Id: Type.Optional(Type.String({ examples: ['T1234'] })) }),
                ),
              ),
            },
          },
          description: 'Id of folder created',
          headers: {
            Location: {
              schema: {
                description: 'path of the folder created',
                example: '/folders/KJF64988',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T1987HGFA46'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/banks/all',
    describeRoute({
      description: 'Returns folder of the banks even archived',
      responses: { '200': BankResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T15646476'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/contracts',
    describeRoute({
      description: 'Returns all contract folders of the legal entity',
      responses: { '200': ContractResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T15646476'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/contractual-relationships',
    describeRoute({
      description: 'Returns folder of the others contract with legal entity',
      responses: { '200': ContractualRelationshipResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T15646476'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/contractual-relationships/all',
    describeRoute({
      description: 'Returns folder of the others contract with legal entity (even archived)',
      responses: { '200': ContractualRelationshipResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T15646476'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/customers',
    describeRoute({
      description: 'Returns folder of the customer',
      responses: { '200': CustomerResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T15646476'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/legal-entities/:id/customers',
    describeRoute({
      description: 'Add a folder for a customer',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ Id: Type.Optional(Type.String({ examples: ['T1234'] })) }),
                ),
              ),
            },
          },
          description: 'Id of folder created',
          headers: {
            Location: {
              schema: {
                description: 'path of the folder created',
                example: '/folders/KJF64988',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T1987HGFA46'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/customers/all',
    describeRoute({
      description: 'Returns folder of the customers (even archived)',
      responses: { '200': CustomerResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T15646476'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/insurances',
    describeRoute({
      description: 'Returns list of insurance folders for a legal-entity',
      responses: { '200': InsuranceResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T15646476'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/legal-entities/:id/insurances',
    describeRoute({
      description: 'Add a folder for a insurance',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ Id: Type.Optional(Type.String({ examples: ['T1234'] })) }),
                ),
              ),
            },
          },
          description: 'Id of folder created',
          headers: {
            Location: {
              schema: {
                description: 'path of the folder created',
                example: '/folders/KJF64988',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T1987HGFA46'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/insurances/all',
    describeRoute({
      description: 'Returns folder of the insurances even archived',
      responses: { '200': InsuranceResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T15646476'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/loans',
    describeRoute({
      description: 'Returns folder of the loan',
      responses: { '200': LoanResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T15646476'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/legal-entities/:id/loans',
    describeRoute({
      description: 'Add a folder for a loan',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ Id: Type.Optional(Type.String({ examples: ['T1234'] })) }),
                ),
              ),
            },
          },
          description: 'Id of folder created',
          headers: {
            Location: {
              schema: {
                description: 'path of the folder created',
                example: '/folders/KJF64988',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T1987HGFA46'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/loans/all',
    describeRoute({
      description: 'Returns folder of the loans even archived',
      responses: { '200': LoanResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T15646476'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/providers',
    describeRoute({
      description: 'Returns list of providers folders for a legal-entity',
      responses: { '200': ProviderResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P15646476'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/legal-entities/:id/providers',
    describeRoute({
      description: 'Add a folder for a provider',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ Id: Type.Optional(Type.String({ examples: ['T1234'] })) }),
                ),
              ),
            },
          },
          description: 'Id of folder created',
          headers: {
            Location: {
              schema: {
                description: 'path of the folder created',
                example: '/folders/KJF64988',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P1987HGFA46'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/providers/all',
    describeRoute({
      description: 'Returns folder of the providers even archived',
      responses: { '200': ProviderResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P15646476'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/social-regimes',
    describeRoute({
      description: 'Returns list of social regimes folders for a legal-entity',
      responses: { '200': SocialRegimeResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P15646476'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/legal-entities/:id/social-regimes',
    describeRoute({
      description: 'Add a folder for a social regime',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ Id: Type.Optional(Type.String({ examples: ['T1234'] })) }),
                ),
              ),
            },
          },
          description: 'Id of folder created',
          headers: {
            Location: {
              schema: {
                description: 'path of the folder created',
                example: '/folders/KJF64988',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P1987HGFA46'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/social-regimes/all',
    describeRoute({
      description: 'Returns folder of the social regimes even archived',
      responses: { '200': SocialRegimeResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P15646476'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/loans',
    describeRoute({
      description: 'Returns list of all loan folders of the space',
      responses: { '200': LoanResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ spaceId: Type.String({ examples: ['P156HUFHA476'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/loans/all',
    describeRoute({
      description: 'Returns list of all loan folders even archived of the space',
      responses: { '200': LoanResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ spaceId: Type.String({ examples: ['P156HUFHA476'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/persons/:id/call-for-document',
    describeRoute({
      description: 'invite a person to collect documents',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ Id: Type.Optional(Type.String({ examples: ['T12FJOAHJ34'] })) }),
                ),
              ),
            },
          },
          description: 'Id of the folder of the person invited',
          headers: {
            Location: {
              schema: {
                description: 'path of the folder of the person',
                example: '/persons/PFJOFJOAJHZ4546',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P198NFNIAJFAA46'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CallForDocumentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/persons/:id/call-for-document',
    describeRoute({
      description: 'modify the invitation of a person to collect documents',
      responses: { '204': { description: 'OK' } },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P198NFNIAJFAA46'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ModifyCollectSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/persons/:id/employees',
    describeRoute({
      description: 'Returns folder of the employee',
      responses: { '200': EmployeeResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P15HBGUFA76'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/persons/:id/employees',
    describeRoute({
      description: 'Add a folder for a employee',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ Id: Type.Optional(Type.String({ examples: ['T1234'] })) }),
                ),
              ),
            },
          },
          description: 'Id of folder created',
          headers: {
            Location: {
              schema: {
                description: 'path of the folder created',
                example: '/folders/KJF64988',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P198JFUAFA46'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/persons/:id/employees/all',
    describeRoute({
      description: 'Returns folder of all employees (even archived)',
      responses: { '200': EmployeeResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P15HBGUFA76'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/persons/:id/exchange',
    describeRoute({
      description: 'Returns folder exchange of the person',
      responses: { '200': OneFolderResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T15646IFHA476'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/persons/:id/follow-ups',
    describeRoute({
      description: 'Returns folder of the person',
      responses: { '200': FollowUpResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T15646IFHA476'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/persons/:id/guest-in-space',
    describeRoute({
      description: 'invite a person in a space',
      responses: { '204': { description: 'OK' } },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P198NFNIAJFAA46'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(GuestInSpaceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/persons/:id/guest-in-space',
    describeRoute({
      description: 'delete the invitation of a person in a space',
      responses: { '204': { description: 'OK' } },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P198NFNIAJFAA46'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/persons/:id/guest-in-space',
    describeRoute({
      description: 'invite a person in a space',
      responses: { '204': { description: 'OK' } },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P198NFNIAJFAA46'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ModifyInvitationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/persons/:id/invitation',
    describeRoute({
      description: 'Returns invitation of a person',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(InvitationSchema)) } },
          description: 'Automatically created',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P198NFNIAJFAA46'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/persons/:id/invitation',
    describeRoute({
      description: 'create an invitation in a space for a person',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ Id: Type.Optional(Type.String({ examples: ['T1234'] })) }),
                ),
              ),
            },
          },
          description: 'Id of invitation created',
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P198NFNIAJFAA46'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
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
                  Type.Union([Type.Literal('read'), Type.Literal('write')], { examples: ['read'] }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/persons/:id/invitation',
    describeRoute({
      description: 'delete the invitation of a person in a space',
      responses: { '204': { description: 'OK' } },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P198NFNIAJFAA46'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/persons/:id/invitation',
    describeRoute({
      description: 'modify an invitation',
      responses: { '204': { description: 'OK' } },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P198NFNIAJFAA46'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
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
                  Type.Union([Type.Literal('read'), Type.Literal('write')], { examples: ['read'] }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/persons/:id/invitation/:invitationId/send',
    describeRoute({
      description: 'send the invitation of a person in a space',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ Id: Type.Optional(Type.String({ examples: ['T1234'] })) }),
                ),
              ),
            },
          },
          description: 'Id of document created',
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['P198NFNIAJFAA46'] }),
          invitationId: Type.String({ examples: ['P156HUFHA476'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/persons/:memberId/folders/:id',
    describeRoute({
      description: 'Returns folderId with the access of the person',
      responses: { '200': OneAccessResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T15646476'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
          memberId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/persons/:memberId/folders/:id',
    describeRoute({ description: 'Modify an access', responses: { '204': { description: 'OK' } } }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ examples: ['T18784'] }),
          spaceId: Type.String({ examples: ['P156HUFHA476'] }),
          memberId: Type.String({ examples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/providers',
    describeRoute({
      description: 'Returns folder with Id and provider data',
      responses: { '200': ProviderResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ spaceId: Type.String({ examples: ['P156HUFHA476'] }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ WithContractingPartner: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/providers/all',
    describeRoute({
      description: 'Returns folder with Id and provider data (even archived)',
      responses: { '200': ProviderResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ spaceId: Type.String({ examples: ['P156HUFHA476'] }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ WithContractingPartner: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/search',
    describeRoute({
      description: 'Research text inside documents, folders or messages',
      responses: { '200': SearchResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ spaceId: Type.String({ examples: ['P156HUFHA476'] }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Query: Type.Optional(Type.String({ examples: ['durand'] })),
          Range: Type.Optional(Type.String({ examples: ['10-19'] })),
          QueryContext: Type.Optional(
            Type.Object({
              Class: Type.Optional(
                Type.Union(
                  [Type.Literal('Folder'), Type.Literal('Document'), Type.Literal('Message')],
                  { examples: ['Folder'] },
                ),
              ),
              Filters: Type.Optional(
                Type.Object({
                  DocumentClass: Type.Optional(Type.String({ examples: ['payslip'] })),
                  ExcludedFolders: Type.Optional(Type.Array(Type.String())),
                  IncludedFolders: Type.Optional(
                    Type.Array(Type.String({ examples: [['POJFA9492']] })),
                  ),
                }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/social-regimes',
    describeRoute({
      description: 'Returns folder with Id and social regime data',
      responses: { '200': SocialRegimeResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ spaceId: Type.String({ examples: ['P156HUFHA476'] }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ WithContractingPartner: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/social-regimes/all',
    describeRoute({
      description: 'Returns folder with Id and social regime data (even archived)',
      responses: { '200': SocialRegimeResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ spaceId: Type.String({ examples: ['P156HUFHA476'] }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ WithContractingPartner: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/spaces-invoicings',
    describeRoute({
      description: 'Returns CSV Invoicings of the spaces for the account of the spaceId',
      responses: { '200': SpacesInvoicingResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ spaceId: Type.String({ examples: ['P156HUFHA476'] }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ Date: Type.Optional(Type.String({ examples: ['20160321,null'] })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
