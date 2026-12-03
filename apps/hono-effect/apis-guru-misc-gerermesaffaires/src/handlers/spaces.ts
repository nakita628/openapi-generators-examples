import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  CallForDocumentSchema,
  GuestInSpaceSchema,
  InvitationPersonSchema,
  LegalSchema,
  ModifyCollectSchema,
  ModifyInvitationSchema,
} from '../components'

export const spacesHandler = new Hono()
  .get(
    '/spaces',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Mon Entreprise'] }),
          ),
          Type: Schema.optionalKey(
            Schema.Literals(['private', 'enterprise', 'company', 'association']).annotate({
              jsonSchemaExamples: ['private'],
            }),
          ),
          RegistrationNumber: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['12345'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          LegalStatut: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['SA'] })),
          Logo: Schema.optionalKey(
            Schema.Struct({
              Content64Encoded: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['NIFHAZFA07GA='] }),
              ),
              Name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['toto.png'] }),
              ),
            }),
          ),
          Name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Mon Entreprise'] }),
          ),
          RegistrationNumber: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: [5146486846] }),
          ),
          TemplateSpaceId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['PKOJOFOFKAOKF'] }),
          ),
          Type: Schema.optionalKey(
            Schema.Literals(['enterprise', 'company', 'association']).annotate({
              jsonSchemaExamples: ['company'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/all',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Mon Entreprise'] }),
          ),
          Type: Schema.optionalKey(
            Schema.Literals(['private', 'enterprise', 'company', 'association']).annotate({
              jsonSchemaExamples: ['private'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Logo: Schema.optionalKey(
            Schema.Struct({
              Content64Encoded: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['NIFHAZFA07GA='] }),
              ),
              Name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['toto.png'] }),
              ),
            }),
          ),
          Name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Mon Entreprise'] }),
          ),
          TemplateSpaceId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['PHAOH8486'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/accounting-year',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['201603'] })),
          EffectiveDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160301'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/accounting-year',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P198746'] }) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          About: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
          ),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['ogm of the company'] }),
          ),
          End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20181231'] })),
          Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
          Keywords: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['paris', 'comptabilité']],
            }),
          ),
          Level: Schema.optionalKey(
            Schema.Literals(['confidential', 'regular', 'public']).annotate({
              jsonSchemaExamples: ['confidential'],
            }),
          ),
          NetIncome: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [52634.36] })),
          NetPosition: Schema.optionalKey(
            Schema.Number.annotate({ jsonSchemaExamples: [14580.36] }),
          ),
          Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180101'] })),
          Tax: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [45698.36] })),
          TaxableIncome: Schema.optionalKey(
            Schema.Number.annotate({ jsonSchemaExamples: [869523.36] }),
          ),
          Turnover: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1025.36] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/collective-decision',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Date: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160302,null'] }),
          ),
          Event: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['OGM'] })),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
          HasCompanyRegistrationCertificate: Schema.optionalKey(
            Schema.Literals(['true', 'false']).annotate({ jsonSchemaExamples: ['true'] }),
          ),
          HasStatus: Schema.optionalKey(
            Schema.Literals(['true', 'false']).annotate({ jsonSchemaExamples: ['true'] }),
          ),
          HasSireneRegister: Schema.optionalKey(
            Schema.Literals(['true', 'false']).annotate({ jsonSchemaExamples: ['true'] }),
          ),
          HasMinutes: Schema.optionalKey(
            Schema.Literals(['true', 'false']).annotate({ jsonSchemaExamples: ['true'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/collective-decision',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P198746'] }) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          About: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
          ),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['ogm of the company'] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180202'] })),
          DividendDistributions: Schema.optionalKey(
            Schema.Number.annotate({ jsonSchemaExamples: [1025.36] }),
          ),
          DividendDistributionsDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20180203'] }),
          ),
          Event: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description:
                "for space type 'company' enums allowed are  'EGM','CGM','OGM','ConstituentAssembly','SolePartner','OtherEvent','Office','ExecutiveCommittee','Consulting','Board','PartnersMeeting' and for space type 'association' enums allowed are 'EGM','CGM','OGM','Other','Office','ExecutiveCommittee'",
              jsonSchemaExamples: ['EGM'],
            }),
          ),
          Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
          Keywords: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['paris', 'comptabilité']],
            }),
          ),
          Level: Schema.optionalKey(
            Schema.Literals(['confidential', 'regular', 'public']).annotate({
              jsonSchemaExamples: ['confidential'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/company-entities',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Source de France'] }),
          ),
          LegalName: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Source de France SAS'] }),
          ),
          RegistrationNumber: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['12356213854'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/company-entities',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['T198746'] }) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ApeCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['420F'] })),
          ArchivalDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160203'] }),
          ),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my brother'] }),
          ),
          LegalName: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Mon entreprise Dupond'] }),
          ),
          LegalStatut: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['SAS'] })),
          Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
          RegistrationNumber: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['236542158'] }),
          ),
          Type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['EPT'] })),
          VatNumber: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['46546847864'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/company-entities/all',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Source de France'] }),
          ),
          RegistrationNumber: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['12356213854'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/company-entities/:companyId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }),
          companyId: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/company-entities/:companyId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P187867864'] }),
          companyId: Schema.String.annotate({ jsonSchemaExamples: ['P1863763784'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ApeCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['420F'] })),
          ArchivalDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160203'] }),
          ),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my brother'] }),
          ),
          LegalName: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Mon entreprise Dupond'] }),
          ),
          LegalStatut: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['SAS'] })),
          Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
          RegistrationNumber: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['236542158'] }),
          ),
          Type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['EPT'] })),
          VatNumber: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['46546847864'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/company-entities/:personId/details',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }),
          personId: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/company-entities/:personId/details',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          personId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Address: Schema.optionalKey(
            Schema.Struct({
              City: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Paris'] })),
              Complement: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['batiment A'] }),
              ),
              Country: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['France'] }),
              ),
              Street: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2, rue du chateau'] }),
              ),
              ZipCode: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['75001'] }),
              ),
            }),
          ),
          Designation: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Office'] }),
          ),
          Email: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({ jsonSchemaExamples: [['bertrand@monmail.com']] }),
            ),
          ),
          Phone: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [['+33606060606']] })),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id/company-entities/:personId/details/:designation',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          personId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          designation: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/documents/download',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P198746'] }) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DocumentId: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['POFA872498'] })),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/folders/:folderId/persons/:memberId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          memberId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/folders/:folderId/persons/:memberId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          memberId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Groups: Schema.optionalKey(
            Schema.Union([
              Schema.Literal('tax'),
              Schema.Literal('wealth management'),
              Schema.Literal('social'),
              Schema.Literal('social manager'),
              Schema.Literal('purchases'),
              Schema.Literal('sales'),
              Schema.Literal('legal'),
              Schema.Literal('accounting'),
            ]).annotate({ jsonSchemaExamples: [['social', 'legal']] }),
          ),
          IsAdmin: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          Role: Schema.optionalKey(
            Schema.Literals(['collaborator', 'assistant', 'empty']).annotate({
              jsonSchemaExamples: ['collaborator'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/folders/:folderId/persons/:memberId/activeaccess',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          memberId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/folders/:folderId/persons/:memberId/unactiveaccess',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          memberId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/folders/:folderId/persons/:personId/guest-in-space',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['T198NFNIAJFAA46'] }),
          personId: Schema.String.annotate({ jsonSchemaExamples: ['P198NFNIAJFAA46'] }),
          id: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(InvitationPersonSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/groups',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['RH'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/groups',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['T198746'] }) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EndDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160203'] })),
          Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['RH'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/groups/all',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['RH'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/groups/:groupId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }),
          groupId: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/groups/:groupId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P187867864'] }),
          groupId: Schema.String.annotate({ jsonSchemaExamples: ['P1863763784'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EndDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160203'] })),
          Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['RH'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id/groups/:groupId/folders/:folderId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P187867864'] }),
          groupId: Schema.String.annotate({ jsonSchemaExamples: ['P1863763784'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['P1863763784'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/groups/:groupId/folders/:folderId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P187867864'] }),
          groupId: Schema.String.annotate({ jsonSchemaExamples: ['P1863763784'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['P1863763784'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Right: Schema.optionalKey(
            Schema.Literals(['read', 'write']).annotate({ jsonSchemaExamples: ['read'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id/groups/:groupId/persons/:memberId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P187867864'] }),
          groupId: Schema.String.annotate({ jsonSchemaExamples: ['P1863763784'] }),
          memberId: Schema.String.annotate({ jsonSchemaExamples: ['P1863763784'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/groups/:groupId/persons/:memberId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P187867864'] }),
          groupId: Schema.String.annotate({ jsonSchemaExamples: ['P1863763784'] }),
          memberId: Schema.String.annotate({ jsonSchemaExamples: ['P1863763784'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/legal',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/legal',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(LegalSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/logo',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/persons',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Function: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['employee'] }),
          ),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
          Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Germain'] })),
          Validated: Schema.optionalKey(
            Schema.Literals(['true', 'false']).annotate({ jsonSchemaExamples: ['true'] }),
          ),
          Email: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['maxgermain@maxgermain.com'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/persons',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P198746'] }) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Address: Schema.optionalKey(
            Schema.Struct({
              City: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Paris'] })),
              Complement: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['batiment A'] }),
              ),
              Country: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['France'] }),
              ),
              Street: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2, rue du chateau'] }),
              ),
              ZipCode: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['75001'] }),
              ),
            }),
          ),
          ArchivalDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160203'] }),
          ),
          Birth: Schema.optionalKey(
            Schema.Struct({
              Date: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [19671231] }),
              ),
              Place: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Lille'] })),
            }),
          ),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my brother'] }),
          ),
          Email: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['bertrand@monmail.com'] }),
          ),
          FirstName: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Bertrand'] }),
          ),
          Mobile: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['+33606060606'] }),
          ),
          Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
          Sex: Schema.optionalKey(
            Schema.Literals(['male', 'female']).annotate({ jsonSchemaExamples: ['male'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/persons/all',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Germain'] })),
          Function: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['employee'] }),
          ),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
          Validated: Schema.optionalKey(
            Schema.Literals(['true', 'false']).annotate({ jsonSchemaExamples: ['true'] }),
          ),
          Email: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['maxgermain@maxgermain.com'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/persons/:memberId/player',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          memberId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ClientManagement: Schema.optionalKey(Schema.Literals(['no', 'manager', 'adn'])),
          IsAdmin: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          Player: Schema.Literals([
            'guest',
            'owner',
            'manager',
            'assistant',
            'collaborator',
          ]).annotate({ jsonSchemaExamples: ['guest'] }),
          PlayerEnd: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20210203'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/persons/:personId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }),
          personId: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id/persons/:personId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          personId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/persons/:personId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          personId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Address: Schema.optionalKey(
            Schema.Struct({
              City: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Paris'] })),
              Complement: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['batiment A'] }),
              ),
              Country: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['France'] }),
              ),
              Street: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2, rue du chateau'] }),
              ),
              ZipCode: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['75001'] }),
              ),
            }),
          ),
          ArchivalDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160203'] }),
          ),
          Birth: Schema.optionalKey(
            Schema.Struct({
              Date: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [19671231] }),
              ),
              Place: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Lille'] })),
            }),
          ),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my brother'] }),
          ),
          Email: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['bertrand@monmail.com'] }),
          ),
          FirstName: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Bertrand'] }),
          ),
          Mobile: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['+33606060606'] }),
          ),
          Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
          Sex: Schema.optionalKey(
            Schema.Literals(['male', 'female']).annotate({ jsonSchemaExamples: ['male'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/persons/:personId/details',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }),
          personId: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/persons/:personId/details',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          personId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Address: Schema.optionalKey(
            Schema.Struct({
              City: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Paris'] })),
              Complement: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['batiment A'] }),
              ),
              Country: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['France'] }),
              ),
              Street: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2, rue du chateau'] }),
              ),
              ZipCode: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['75001'] }),
              ),
            }),
          ),
          Designation: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Office'] }),
          ),
          Email: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({ jsonSchemaExamples: [['bertrand@monmail.com']] }),
            ),
          ),
          Phone: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [['+33606060606']] })),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id/persons/:personId/details/:designation',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          personId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          designation: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/persons/:personId/folders',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }),
          personId: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/persons/:personId/groups',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }),
          personId: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/persons/:personId/portfolios',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }),
          personId: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/persons/:personId/portfolios',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P198746'] }),
          personId: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          About: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
          ),
          ArchivalDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160203'] }),
          ),
          Designation: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['My Portfolio'] }),
          ),
          Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
          Keywords: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['paris', 'comptabilité']],
            }),
          ),
          Level: Schema.optionalKey(
            Schema.Literals(['confidential', 'regular', 'public']).annotate({
              jsonSchemaExamples: ['confidential'],
            }),
          ),
          Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/portfolios/:portfolioId/persons/:memberId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          memberId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          portfolioId: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Apply: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          Groups: Schema.optionalKey(
            Schema.Union([
              Schema.Literal('tax'),
              Schema.Literal('wealth management'),
              Schema.Literal('social'),
              Schema.Literal('social manager'),
              Schema.Literal('purchases'),
              Schema.Literal('sales'),
              Schema.Literal('legal'),
              Schema.Literal('accounting'),
            ]).annotate({ jsonSchemaExamples: [['social', 'legal']] }),
          ),
          IsAdmin: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          Role: Schema.optionalKey(
            Schema.Literals(['collaborator', 'assistant', 'empty']).annotate({
              jsonSchemaExamples: ['collaborator'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/professional-vehicles',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Designation: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['peugeot'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/professional-vehicles',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P198746'] }) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          About: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
          ),
          Brand: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Renault'] })),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Peugeot Lyon'] }),
          ),
          CompanyTax: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          DateIn: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20201802'] })),
          DateOut: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20201802'] })),
          Designation: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['peugeot siège'] }),
          ),
          Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
          Keywords: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['paris', 'clio']] }),
          ),
          Level: Schema.optionalKey(
            Schema.Literals(['confidential', 'regular', 'public']).annotate({
              jsonSchemaExamples: ['confidential'],
            }),
          ),
          Model: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Clio'] })),
          RegistrationDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20181231'] }),
          ),
          RegistrationNumber: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['AA001AA'] }),
          ),
          Type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['car'] })),
          Value: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1500.23] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/settings/nf203/logs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/settings/nf203/logs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P198746'] }) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Enabled: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/status',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/status',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my first code'] }),
          ),
          Label: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['code 1'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id/status/:code',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          code: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/tax-contracts',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/tax-contracts',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P198746'] }) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          About: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
          ),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['ogm of the company'] }),
          ),
          Designation: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['année 2019'] }),
          ),
          End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20181231'] })),
          Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
          Keywords: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['paris', 'comptabilité']],
            }),
          ),
          Level: Schema.optionalKey(
            Schema.Literals(['confidential', 'regular', 'public']).annotate({
              jsonSchemaExamples: ['confidential'],
            }),
          ),
          Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180101'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/triggers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/triggers/:name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P198746'] }),
          name: Schema.String.annotate({ jsonSchemaExamples: ['collect'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id/triggers/:name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P198746'] }),
          name: Schema.String.annotate({ jsonSchemaExamples: ['collect'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/common-folders/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/common-folders/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          About: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
          ),
          ArchivalDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160203'] }),
          ),
          Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
          Keywords: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['paris', 'comptabilité']],
            }),
          ),
          Level: Schema.optionalKey(
            Schema.Literals(['confidential', 'regular', 'public']).annotate({
              jsonSchemaExamples: ['confidential'],
            }),
          ),
          Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/company-entities/:id/follow-ups',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/customers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          CustomerNumber: Schema.optionalKey(Schema.String),
          WithContractingPartner: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/customers/all',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          CustomerNumber: Schema.optionalKey(Schema.String),
          WithContractingPartner: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/documents',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          FullText: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['durand'] })),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
          Class: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['payslip'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/documents/:documentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Accounting: Schema.optionalKey(
            Schema.Struct({
              AccountedOn: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
              ),
              Workbook: Schema.optionalKey(
                Schema.Literals([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
              ),
              YearMonth: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: [201802] }),
              ),
            }),
          ),
          Author: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
          ),
          Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
          Title: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/documents/:documentId/extend',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['P15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/documents/:documentId/extend',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/documents/:documentId/folders',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['P15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/documents/:documentId/mailing',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Address: Schema.optionalKey(
            Schema.Struct({
              City: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Paris'] })),
              Complement: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['batiment A'] }),
              ),
              Country: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['France'] }),
              ),
              Street: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2, rue du chateau'] }),
              ),
              ZipCode: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['75001'] }),
              ),
            }),
          ),
          Name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Société Dupond'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/documents/:documentId/mailingprice',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/documents/:documentId/versions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['P15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/documents/:documentId/versions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Author: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
          ),
          Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
          File: Schema.optionalKey(
            Schema.Struct({
              Content64Encoded: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
              ),
              Name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
              ),
            }),
          ),
          Title: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Author: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
          ),
          Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
          File: Schema.optionalKey(Schema.instanceOf(File)),
          Title: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/documents/:documentId/versions/current',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['P15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/documents/:id/access',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/documents/:id/accounting',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/documents/:id/download',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/employees',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          SSNumber: Schema.optionalKey(Schema.String),
          EmployeeNumber: Schema.optionalKey(Schema.String),
          WithContractingPartner: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/employees/all',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          SSNumber: Schema.optionalKey(Schema.String),
          EmployeeNumber: Schema.optionalKey(Schema.String),
          WithContractingPartner: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/employers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployeeNumber: Schema.optionalKey(Schema.String),
          WithContractingPartner: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/employers/all',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployeeNumber: Schema.optionalKey(Schema.String),
          WithContractingPartner: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/extend',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/extend',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Secrétariat juridique'] }),
          ),
          Keywords: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['juridique'] }),
          ),
          RootFolders: Schema.optionalKey(
            Schema.Literal('all').annotate({ jsonSchemaExamples: ['all'] }),
          ),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
          Class: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['social'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/all',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Secrétariat juridique'] }),
          ),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
          Keywords: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['juridique'] }),
          ),
          Class: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['social'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/bank-statements/:documentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/bank-statements/:documentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Balance: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1352.63] })),
          Number: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: ['10015848'] })),
          StatementDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/contractual-documents/:documentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/contractual-documents/:documentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Amount: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1001.36'] })),
          Designation: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['contrat client'] }),
          ),
          Reference: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['151465AFHIA'] }),
          ),
          StartDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20181128'] }),
          ),
          Type: Schema.optionalKey(
            Schema.Literals([
              'contract',
              'engagement-letter',
              'amendment',
              'purchase-order',
              'delivery-order',
              'quotation',
              'other',
            ]).annotate({ jsonSchemaExamples: ['quotation'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/corporate-tax-declarations/:documentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/corporate-tax-declarations/:documentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Amount: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [132.63] }),
          ),
          DeclarationDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
          ),
          Order: Schema.optionalKey(
            Schema.Literals([
              '1st advance',
              '2nd advance',
              '3rd advance',
              '4th advance',
              'regularization',
            ]).annotate({ jsonSchemaExamples: ['1st advance'] }),
          ),
          Rate: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [10.63] }),
          ),
          TaxBase: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [123.36] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/expense-proofs/:documentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/expense-proofs/:documentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Account: Schema.optionalKey(
            Schema.Literals([
              'CAB',
              'IKM',
              'PRK',
              'TXI',
              'VOY',
              'PTT',
              'FHR',
              'DIV',
              'RES',
            ]).annotate({ jsonSchemaExamples: ['CAB'] }),
          ),
          ArchivalDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: [20211231] }),
          ),
          BeforeVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1000] })),
          ExpenseDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20200202'] }),
          ),
          ExpenseReportId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['PFOIAHF874984'] }),
          ),
          Provider: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['G7'] })),
          Reason: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['taxi'] })),
          Status: Schema.optionalKey(
            Schema.Literals(['R', 'V', 'W']).annotate({ jsonSchemaExamples: ['R'] }),
          ),
          VAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [19.5] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/expense-reports/:documentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/expense-reports/:documentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          BeforeVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1000] })),
          ExpenseDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20200202'] }),
          ),
          InclVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1200] })),
          ProcessingDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20200203'] }),
          ),
          VAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [19.5] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/invoices/:documentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/invoices/:documentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          BeforeVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1000] })),
          DueDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [20190130] })),
          InclVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1200] })),
          InvoiceDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20200202'] }),
          ),
          Number: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['036459879874'] }),
          ),
          PaymentDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: [20190131] }),
          ),
          Type: Schema.optionalKey(
            Schema.Literals([
              'commercial-invoice',
              'credit-note',
              'amending-invoice',
              'self-billing',
              'credit-self-billing',
              'down-payment-invoice',
              'informations-invoice',
            ]).annotate({ jsonSchemaExamples: ['commercial-invoice'] }),
          ),
          VAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [19.5] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:folderId/nominative-social-declarations/:documentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/other-taxes/:documentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/other-taxes/:documentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Amount: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [132.63] }),
          ),
          DeclarationDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
          ),
          Reference: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['décla CFE'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/payrolls/:documentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/payrolls/:documentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Begin: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160801'] })),
          EmployeeContributions: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [1352.63] }),
          ),
          EmployerContributions: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [132.63] }),
          ),
          End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160831'] })),
          NetAmount: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [1005.63] }),
          ),
          TotalGrossAmount: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [1548.63] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:folderId/payrolls/:documentId/refresh',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/payslips/:documentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/payslips/:documentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Begin: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160801'] })),
          EmployeeContributions: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [2000.5] }),
          ),
          EmployerContributions: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [400.5] }),
          ),
          End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160831'] })),
          FixedGrossAmount: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [1352.63] }),
          ),
          NetAmount: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [1005.63] }),
          ),
          TotalGrossAmount: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [1548.63] }),
          ),
          Vacation: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [20.5] }),
          ),
          VariableGrossAmount: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [132.63] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/social-contracts/:documentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/social-contracts/:documentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ContractDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20190202'] }),
          ),
          ContractDuration: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['6 mois'] }),
          ),
          ContractualChange: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['augmentation'] }),
          ),
          Position: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['cadre'] })),
          WageDevelopments: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [1548.63] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/social-declarations/:documentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/social-declarations/:documentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Amount: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [132.63] }),
          ),
          DeclarationDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/vat-declarations/:documentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/vat-declarations/:documentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Begin: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160801'] })),
          CollectedVAT: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [1548.63] }),
          ),
          CreditVAT: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [400.5] }),
          ),
          DeductibleVAT: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [20.5] }),
          ),
          End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160831'] })),
          ExemptTurnover: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [132.63] }),
          ),
          Number: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['153126'] })),
          PayableVAT: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [2000.5] }),
          ),
          TaxableTurnover: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [1352.63] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          About: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
          ),
          Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
          Keywords: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['paris', 'comptabilité']],
            }),
          ),
          Level: Schema.optionalKey(
            Schema.Literals(['confidential', 'regular', 'public']).annotate({
              jsonSchemaExamples: ['confidential'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/accounting-year',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/accounting-year',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          About: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
          ),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['ogm of the company'] }),
          ),
          End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20181231'] })),
          Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
          Keywords: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['paris', 'comptabilité']],
            }),
          ),
          Level: Schema.optionalKey(
            Schema.Literals(['confidential', 'regular', 'public']).annotate({
              jsonSchemaExamples: ['confidential'],
            }),
          ),
          NetIncome: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [52634.36] })),
          NetPosition: Schema.optionalKey(
            Schema.Number.annotate({ jsonSchemaExamples: [14580.36] }),
          ),
          Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180101'] })),
          Tax: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [45698.36] })),
          TaxableIncome: Schema.optionalKey(
            Schema.Number.annotate({ jsonSchemaExamples: [869523.36] }),
          ),
          Turnover: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1025.36] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/accountings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Date: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160321,null'] }),
          ),
          FolderDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20180306,null'] }),
          ),
          Title: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Accounting'] })),
          Workbook: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Accounting'] }),
          ),
          Class: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Invoice'] })),
          AccountedOn: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20180201,null'] }),
          ),
          WithFolders: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['yes'] })),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/accountings-journal',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DeliveryDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20191123082536,null'] }),
          ),
          AccountingDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20170215,null'] }),
          ),
          Number: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: ['12,17'] }),
          ),
          Workbook: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['cashwoucher'] }),
          ),
          YearMonth: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['201802'] })),
          Class: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['invoice'] })),
          Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['delivered'] })),
          TargetFolderName: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Exercice*'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/bank',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/bank',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/bank',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          About: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
          ),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
          ),
          ContractReference: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['13587449420F'] }),
          ),
          Designation: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['client pièces détachées'] }),
          ),
          End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
          Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
          Keywords: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['paris', 'comptabilité']],
            }),
          ),
          Level: Schema.optionalKey(
            Schema.Literals(['confidential', 'regular', 'public']).annotate({
              jsonSchemaExamples: ['confidential'],
            }),
          ),
          Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/bank-statements',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Date: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160321, null'] }),
          ),
          Number: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['201603'] })),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/bank-statements',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            Balance: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1352.63] })),
            DocumentId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
            ),
            Number: Schema.optionalKey(
              Schema.Number.annotate({ jsonSchemaExamples: ['10015848'] }),
            ),
            StatementDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
            ),
          }),
          Schema.Struct({
            Accounting: Schema.optionalKey(
              Schema.Struct({
                AccountedOn: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
                ),
                Workbook: Schema.optionalKey(
                  Schema.Literals([
                    'customer',
                    'provider',
                    'bank',
                    'cashWoucher',
                    'fiscal',
                    'insurance',
                    'social',
                    'other',
                    'permanent',
                  ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
                ),
                YearMonth: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: [201902] }),
                ),
              }),
            ),
            Author: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
            ),
            Balance: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1352.63] })),
            Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
            ),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
            File: Schema.optionalKey(
              Schema.Struct({
                Content64Encoded: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
                ),
                Name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
                ),
              }),
            ),
            Number: Schema.optionalKey(
              Schema.Number.annotate({ jsonSchemaExamples: ['10015848'] }),
            ),
            StatementDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
            ),
            Title: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
            ),
          }),
        ]),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Accounting: Schema.optionalKey(
            Schema.Struct({
              AccountedOn: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
              ),
              Workbook: Schema.optionalKey(
                Schema.Literals([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
              ),
              YearMonth: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: [201902] }),
              ),
            }),
          ),
          Author: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
          ),
          Balance: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [1352.63] }),
          ),
          Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
          File: Schema.optionalKey(Schema.instanceOf(File)),
          Number: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: ['10015848'] }),
          ),
          StatementDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
          ),
          Title: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/collective-decision',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          About: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
          ),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['ogm of the company'] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180202'] })),
          DividendDistributions: Schema.optionalKey(
            Schema.Number.annotate({ jsonSchemaExamples: [1025.36] }),
          ),
          DividendDistributionsDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20180203'] }),
          ),
          Event: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description:
                "for space type 'company' enums allowed are  'EGM','CGM','OGM','ConstituentAssembly','SolePartner','OtherEvent','Office','ExecutiveCommittee','Consulting','Board','PartnersMeeting' and for space type 'association' enums allowed are 'EGM','CGM','OGM','Other','Office','ExecutiveCommittee'",
              jsonSchemaExamples: ['EGM'],
            }),
          ),
          Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
          Keywords: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['paris', 'comptabilité']],
            }),
          ),
          Level: Schema.optionalKey(
            Schema.Literals(['confidential', 'regular', 'public']).annotate({
              jsonSchemaExamples: ['confidential'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/common-folders',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Folder one'] })),
          Keywords: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['juridique'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/common-folders',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          About: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
          ),
          ArchivalDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160203'] }),
          ),
          Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
          Keywords: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['paris', 'comptabilité']],
            }),
          ),
          Level: Schema.optionalKey(
            Schema.Literals(['confidential', 'regular', 'public']).annotate({
              jsonSchemaExamples: ['confidential'],
            }),
          ),
          Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
          Rights: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/common-folders/all',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Folder one'] })),
          Keywords: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['juridique'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/contracting-partner',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/contracting-partner/space',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/contractual-documents',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Date: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160321,null'] }),
          ),
          FolderDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20180306,null'] }),
          ),
          Type: Schema.optionalKey(
            Schema.Literals([
              'contract',
              'engagement-letter',
              'amendment',
              'purchase-order',
              'delivery-order',
              'quotation',
              'other',
            ]).annotate({ jsonSchemaExamples: ['amendment'] }),
          ),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/contractual-documents',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            Amount: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1001.36'] })),
            Designation: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['contrat client'] }),
            ),
            DocumentId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
            ),
            Reference: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['151465AFHIA'] }),
            ),
            StartDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20181128'] }),
            ),
            Type: Schema.optionalKey(
              Schema.Literals([
                'contract',
                'engagement-letter',
                'amendment',
                'purchase-order',
                'delivery-order',
                'quotation',
                'other',
              ]).annotate({ jsonSchemaExamples: ['quotation'] }),
            ),
          }),
          Schema.Struct({
            Accounting: Schema.optionalKey(
              Schema.Struct({
                AccountedOn: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
                ),
                Workbook: Schema.optionalKey(
                  Schema.Literals([
                    'customer',
                    'provider',
                    'bank',
                    'cashWoucher',
                    'fiscal',
                    'insurance',
                    'social',
                    'other',
                    'permanent',
                  ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
                ),
                YearMonth: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: [201902] }),
                ),
              }),
            ),
            Amount: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1001.36'] })),
            Author: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
            ),
            Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
            ),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
            Designation: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['contrat client'] }),
            ),
            File: Schema.optionalKey(
              Schema.Struct({
                Content64Encoded: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
                ),
                Name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
                ),
              }),
            ),
            Reference: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['151465AFHIA'] }),
            ),
            StartDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20181128'] }),
            ),
            Title: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
            ),
            Type: Schema.optionalKey(
              Schema.Literals([
                'contract',
                'engagement-letter',
                'amendment',
                'purchase-order',
                'delivery-order',
                'quotation',
                'other',
              ]).annotate({ jsonSchemaExamples: ['quotation'] }),
            ),
          }),
        ]),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Accounting: Schema.optionalKey(
            Schema.Struct({
              AccountedOn: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
              ),
              Workbook: Schema.optionalKey(
                Schema.Literals([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
              ),
              YearMonth: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: [201902] }),
              ),
            }),
          ),
          Amount: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1001.36'] })),
          Author: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
          ),
          Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
          Designation: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['contrat client'] }),
          ),
          File: Schema.optionalKey(Schema.instanceOf(File)),
          Reference: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['151465AFHIA'] }),
          ),
          StartDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20181128'] }),
          ),
          Title: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
          ),
          Type: Schema.optionalKey(
            Schema.Literals([
              'contract',
              'engagement-letter',
              'amendment',
              'purchase-order',
              'delivery-order',
              'quotation',
              'other',
            ]).annotate({ jsonSchemaExamples: ['quotation'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/contractual-relationship',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/coporate-tax-declarations',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Date: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160321, null'] }),
          ),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/coporate-tax-declarations',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            Amount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [132.63] }),
            ),
            DeclarationDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
            ),
            DocumentId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
            ),
            Order: Schema.optionalKey(
              Schema.Literals([
                '1st advance',
                '2nd advance',
                '3rd advance',
                '4th advance',
                'regularization',
              ]).annotate({ jsonSchemaExamples: ['1st advance'] }),
            ),
            Rate: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [10.63] }),
            ),
            TaxBase: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [123.36] }),
            ),
          }),
          Schema.Struct({
            Accounting: Schema.optionalKey(
              Schema.Struct({
                AccountedOn: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
                ),
                Workbook: Schema.optionalKey(
                  Schema.Literals([
                    'customer',
                    'provider',
                    'bank',
                    'cashWoucher',
                    'fiscal',
                    'insurance',
                    'social',
                    'other',
                    'permanent',
                  ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
                ),
                YearMonth: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: [201902] }),
                ),
              }),
            ),
            Amount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [132.63] }),
            ),
            Author: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
            ),
            Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
            ),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
            DeclarationDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
            ),
            File: Schema.optionalKey(
              Schema.Struct({
                Content64Encoded: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
                ),
                Name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
                ),
              }),
            ),
            Order: Schema.optionalKey(
              Schema.Literals([
                '1st advance',
                '2nd advance',
                '3rd advance',
                '4th advance',
                'regularization',
              ]).annotate({ jsonSchemaExamples: ['1st advance'] }),
            ),
            Rate: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [10.63] }),
            ),
            TaxBase: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [123.36] }),
            ),
            Title: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
            ),
          }),
        ]),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Accounting: Schema.optionalKey(
            Schema.Struct({
              AccountedOn: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
              ),
              Workbook: Schema.optionalKey(
                Schema.Literals([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
              ),
              YearMonth: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: [201902] }),
              ),
            }),
          ),
          Amount: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({ jsonSchemaExamples: [132.63] }),
          ),
          Author: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
          ),
          Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
          DeclarationDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
          ),
          File: Schema.optionalKey(Schema.instanceOf(File)),
          Order: Schema.optionalKey(
            Schema.Literals([
              '1st advance',
              '2nd advance',
              '3rd advance',
              '4th advance',
              'regularization',
            ]).annotate({ jsonSchemaExamples: ['1st advance'] }),
          ),
          Rate: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({ jsonSchemaExamples: [10.63] }),
          ),
          TaxBase: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({ jsonSchemaExamples: [123.36] }),
          ),
          Title: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/customer',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/customer',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/customer',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          About: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
          ),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
          ),
          CustomerNumber: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['13587449420F'] }),
          ),
          Designation: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['client pièces détachées'] }),
          ),
          End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
          Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
          KeepOld: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          Keywords: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['paris', 'comptabilité']],
            }),
          ),
          Level: Schema.optionalKey(
            Schema.Literals(['confidential', 'regular', 'public']).annotate({
              jsonSchemaExamples: ['confidential'],
            }),
          ),
          PortfolioId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['T1OJFOAZ7449420F'] }),
          ),
          SecondaryPortfolioId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['T1OJFOAZ7449420F'] }),
          ),
          Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/deliveries-journal',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DeliveryDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20191123082536,null'] }),
          ),
          AccountingDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20170215,null'] }),
          ),
          Number: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: ['12,17'] }),
          ),
          Class: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['invoice'] })),
          TargetFolderName: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Exercice*'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/documents',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Date: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160321,null'] }),
          ),
          Title: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Facture EDF'] }),
          ),
          FolderDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20180306,null'] }),
          ),
          Class: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Contract'] })),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/documents',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            DocumentId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
            ),
          }),
          Schema.Struct({
            Accounting: Schema.optionalKey(
              Schema.Struct({
                AccountedOn: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
                ),
                Workbook: Schema.optionalKey(
                  Schema.Literals([
                    'customer',
                    'provider',
                    'bank',
                    'cashWoucher',
                    'fiscal',
                    'insurance',
                    'social',
                    'other',
                    'permanent',
                  ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
                ),
                YearMonth: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: [201902] }),
                ),
              }),
            ),
            Author: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
            ),
            Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
            ),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
            File: Schema.optionalKey(
              Schema.Struct({
                Content64Encoded: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
                ),
                Name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
                ),
              }),
            ),
            Title: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
            ),
          }),
        ]),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Accounting: Schema.optionalKey(
            Schema.Struct({
              AccountedOn: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
              ),
              Workbook: Schema.optionalKey(
                Schema.Literals([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
              ),
              YearMonth: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: [201902] }),
              ),
            }),
          ),
          Author: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
          ),
          Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
          File: Schema.optionalKey(Schema.instanceOf(File)),
          Title: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/documents/:documentId/detach',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/employee',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/employee',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/employee',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          About: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
          ),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
          ),
          ContractType: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['01'] })),
          EmployeeNumber: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['13587FAZCD420F'] }),
          ),
          End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
          Function: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['commercial'] }),
          ),
          Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
          Keywords: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['paris', 'comptabilité']],
            }),
          ),
          Level: Schema.optionalKey(
            Schema.Literals(['confidential', 'regular', 'public']).annotate({
              jsonSchemaExamples: ['confidential'],
            }),
          ),
          PostalMail: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          SSNumber: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1542012365985215'] }),
          ),
          Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/expense-proofs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Date: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160321,null'] }),
          ),
          FolderDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20180306,null'] }),
          ),
          Status: Schema.optionalKey(
            Schema.Literals(['R', 'W', 'V']).annotate({ jsonSchemaExamples: ['R'] }),
          ),
          NoExpenseReport: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: ['1'] }),
          ),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/expense-proofs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            Account: Schema.optionalKey(
              Schema.Literals([
                'CAB',
                'IKM',
                'PRK',
                'TXI',
                'VOY',
                'PTT',
                'FHR',
                'DIV',
                'RES',
              ]).annotate({ jsonSchemaExamples: ['CAB'] }),
            ),
            ArchivalDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: [20211231] }),
            ),
            BeforeVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1000] })),
            DocumentId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
            ),
            ExpenseDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20200202'] }),
            ),
            ExpenseReportId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['PFOIAHF874984'] }),
            ),
            Provider: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['G7'] })),
            Reason: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['taxi'] })),
            Status: Schema.optionalKey(
              Schema.Literals(['R', 'V', 'W']).annotate({ jsonSchemaExamples: ['R'] }),
            ),
            VAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [19.5] })),
          }),
          Schema.Struct({
            Account: Schema.optionalKey(
              Schema.Literals([
                'CAB',
                'IKM',
                'PRK',
                'TXI',
                'VOY',
                'PTT',
                'FHR',
                'DIV',
                'RES',
              ]).annotate({ jsonSchemaExamples: ['CAB'] }),
            ),
            Accounting: Schema.optionalKey(
              Schema.Struct({
                AccountedOn: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
                ),
                Workbook: Schema.optionalKey(
                  Schema.Literals([
                    'customer',
                    'provider',
                    'bank',
                    'cashWoucher',
                    'fiscal',
                    'insurance',
                    'social',
                    'other',
                    'permanent',
                  ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
                ),
                YearMonth: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: [201902] }),
                ),
              }),
            ),
            ArchivalDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: [20211231] }),
            ),
            Author: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
            ),
            BeforeVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1000] })),
            Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
            ),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
            ExpenseDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20200202'] }),
            ),
            ExpenseReportId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['PFOIAHF874984'] }),
            ),
            File: Schema.optionalKey(
              Schema.Struct({
                Content64Encoded: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
                ),
                Name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
                ),
              }),
            ),
            Provider: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['G7'] })),
            Reason: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['taxi'] })),
            Status: Schema.optionalKey(
              Schema.Literals(['R', 'V', 'W']).annotate({ jsonSchemaExamples: ['R'] }),
            ),
            Title: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
            ),
            VAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [19.5] })),
          }),
        ]),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Account: Schema.optionalKey(
            Schema.Literals([
              'CAB',
              'IKM',
              'PRK',
              'TXI',
              'VOY',
              'PTT',
              'FHR',
              'DIV',
              'RES',
            ]).annotate({ jsonSchemaExamples: ['CAB'] }),
          ),
          Accounting: Schema.optionalKey(
            Schema.Struct({
              AccountedOn: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
              ),
              Workbook: Schema.optionalKey(
                Schema.Literals([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
              ),
              YearMonth: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: [201902] }),
              ),
            }),
          ),
          ArchivalDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: [20211231] }),
          ),
          Author: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
          ),
          BeforeVAT: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [1000] }),
          ),
          Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
          ExpenseDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20200202'] }),
          ),
          ExpenseReportId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['PFOIAHF874984'] }),
          ),
          File: Schema.optionalKey(Schema.instanceOf(File)),
          Provider: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['G7'] })),
          Reason: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['taxi'] })),
          Status: Schema.optionalKey(
            Schema.Literals(['R', 'V', 'W']).annotate({ jsonSchemaExamples: ['R'] }),
          ),
          Title: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
          ),
          VAT: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [19.5] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/expense-reports',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Date: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160321,null'] }),
          ),
          FolderDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20180306,null'] }),
          ),
          WithExtend: Schema.optionalKey(
            Schema.Literals(['true', 'false']).annotate({ jsonSchemaExamples: ['true'] }),
          ),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
          ProcessingDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20180526,null'] }),
          ),
          ExpenseDate: Schema.optionalKey(
            Schema.Unknown.annotate({ jsonSchemaExamples: ['20180526,null'] }),
          ),
          SortOrder: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          SortName: Schema.optionalKey(
            Schema.Literals(['ExpenseDate', 'InclVAT', 'Title']).annotate({
              jsonSchemaExamples: ['ExpenseDate'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/expense-reports',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            BeforeVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1000] })),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
            DocumentId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
            ),
            ExpenseDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20200202'] }),
            ),
            InclVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1200] })),
            ProcessingDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20200203'] }),
            ),
            VAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [19.5] })),
          }),
          Schema.Struct({
            Accounting: Schema.optionalKey(
              Schema.Struct({
                AccountedOn: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
                ),
                Workbook: Schema.optionalKey(
                  Schema.Literals([
                    'customer',
                    'provider',
                    'bank',
                    'cashWoucher',
                    'fiscal',
                    'insurance',
                    'social',
                    'other',
                    'permanent',
                  ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
                ),
                YearMonth: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: [201902] }),
                ),
              }),
            ),
            Author: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
            ),
            BeforeVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1000] })),
            Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
            ),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
            ExpenseDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20200202'] }),
            ),
            File: Schema.optionalKey(
              Schema.Struct({
                Content64Encoded: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
                ),
                Name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
                ),
              }),
            ),
            InclVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1200] })),
            ProcessingDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20200203'] }),
            ),
            Title: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
            ),
            VAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [19.5] })),
          }),
        ]),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Accounting: Schema.optionalKey(
            Schema.Struct({
              AccountedOn: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
              ),
              Workbook: Schema.optionalKey(
                Schema.Literals([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
              ),
              YearMonth: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: [201902] }),
              ),
            }),
          ),
          Author: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
          ),
          BeforeVAT: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [1000] }),
          ),
          Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
          ExpenseDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20200202'] }),
          ),
          File: Schema.optionalKey(Schema.instanceOf(File)),
          InclVAT: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [1200] }),
          ),
          ProcessingDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20200203'] }),
          ),
          Title: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
          ),
          VAT: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [19.5] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/expense-reports/:expenseReportId/expense-proofs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          expenseReportId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160321'] })),
          Status: Schema.optionalKey(
            Schema.Literals(['R', 'W', 'V']).annotate({ jsonSchemaExamples: ['R'] }),
          ),
          FolderDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: [20180202000000] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/insurance',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/insurance',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/insurance',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          About: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
          ),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
          ),
          CustomerNumber: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['13587449420F'] }),
          ),
          Designation: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['client pièces détachées'] }),
          ),
          End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
          Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
          Keywords: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['paris', 'comptabilité']],
            }),
          ),
          Level: Schema.optionalKey(
            Schema.Literals(['confidential', 'regular', 'public']).annotate({
              jsonSchemaExamples: ['confidential'],
            }),
          ),
          PolicyNumber: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1358'] }),
          ),
          Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/invoices',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Title: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['factrure'] })),
          Date: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160321,null'] }),
          ),
          Number: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [23585] })),
          InclVAT: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: ['100.50,123.69'] }),
          ),
          BeforeVAT: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: ['102.50,123.69'] }),
          ),
          DueDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20201231,20211231'] }),
          ),
          PaymentDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20201201,20211201'] }),
          ),
          InvoiceDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20201201'] }),
          ),
          FolderDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20180306,null'] }),
          ),
          AccountedOn: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20220101'] }),
          ),
          WithExtend: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['202102,null'] }),
          ),
          Extend: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                '[{"Name":"field1","Equals":"test"},{"Name":"field2","Start":"20180101"},{"Name":"field3","End":"20190101"}]',
              ],
            }),
          ),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
          SortOrder: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          SortName: Schema.optionalKey(
            Schema.Literals([
              'DueDate',
              'PaymentDate',
              'InvoiceDate',
              'InclVAT',
              'Contracting',
              'Title',
            ]).annotate({ jsonSchemaExamples: ['PaymentDate'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/invoices',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            BeforeVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1000] })),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
            DocumentId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
            ),
            DueDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [20190130] })),
            InclVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1200] })),
            InvoiceDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20200202'] }),
            ),
            Number: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['036459879874'] }),
            ),
            PaymentDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: [20190131] }),
            ),
            Type: Schema.optionalKey(
              Schema.Literals([
                'commercial-invoice',
                'credit-note',
                'amending-invoice',
                'self-billing',
                'credit-self-billing',
                'down-payment-invoice',
                'informations-invoice',
              ]).annotate({ jsonSchemaExamples: ['commercial-invoice'] }),
            ),
            VAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [19.5] })),
          }),
          Schema.Struct({
            Accounting: Schema.optionalKey(
              Schema.Struct({
                AccountedOn: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
                ),
                Workbook: Schema.optionalKey(
                  Schema.Literals([
                    'customer',
                    'provider',
                    'bank',
                    'cashWoucher',
                    'fiscal',
                    'insurance',
                    'social',
                    'other',
                    'permanent',
                  ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
                ),
                YearMonth: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: [201902] }),
                ),
              }),
            ),
            Author: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
            ),
            BeforeVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1000] })),
            Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
            ),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
            DueDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [20190130] })),
            File: Schema.optionalKey(
              Schema.Struct({
                Content64Encoded: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
                ),
                Name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
                ),
              }),
            ),
            InclVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1200] })),
            InvoiceDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20200202'] }),
            ),
            Number: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['036459879874'] }),
            ),
            PaymentDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: [20190131] }),
            ),
            Title: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
            ),
            Type: Schema.optionalKey(
              Schema.Literals([
                'commercial-invoice',
                'credit-note',
                'amending-invoice',
                'self-billing',
                'credit-self-billing',
                'down-payment-invoice',
                'informations-invoice',
              ]).annotate({ jsonSchemaExamples: ['commercial-invoice'] }),
            ),
            VAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [19.5] })),
          }),
        ]),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Accounting: Schema.optionalKey(
            Schema.Struct({
              AccountedOn: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
              ),
              Workbook: Schema.optionalKey(
                Schema.Literals([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
              ),
              YearMonth: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: [201902] }),
              ),
            }),
          ),
          Author: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
          ),
          BeforeVAT: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [1000] }),
          ),
          Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
          DueDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [20190130] })),
          File: Schema.optionalKey(Schema.instanceOf(File)),
          InclVAT: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [1200] }),
          ),
          InvoiceDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20200202'] }),
          ),
          Number: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['036459879874'] }),
          ),
          PaymentDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: [20190131] }),
          ),
          Title: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
          ),
          Type: Schema.optionalKey(
            Schema.Literals([
              'commercial-invoice',
              'credit-note',
              'amending-invoice',
              'self-billing',
              'credit-self-billing',
              'down-payment-invoice',
              'informations-invoice',
            ]).annotate({ jsonSchemaExamples: ['commercial-invoice'] }),
          ),
          VAT: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [19.5] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/legal-entity',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/loan',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/loan',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/loan',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          About: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
          ),
          Amount: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [1000] }),
          ),
          Category: Schema.optionalKey(
            Schema.Literals([
              'debt spreading',
              'bank loan',
              'current account',
              'overdraft agreement',
              'leasing',
              'obligation',
            ]).annotate({ jsonSchemaExamples: ['debt spreading'] }),
          ),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
          ),
          Designation: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['emprunt entreprise'] }),
          ),
          DueAmount: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [1000.6] }),
          ),
          End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
          Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
          Keywords: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['paris', 'comptabilité']],
            }),
          ),
          Level: Schema.optionalKey(
            Schema.Literals(['confidential', 'regular', 'public']).annotate({
              jsonSchemaExamples: ['confidential'],
            }),
          ),
          MonthsNumber: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [12] })),
          Rate: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [2.5] }),
          ),
          Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
          TotalCost: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [10200] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/messages',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Text: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['*welcom*'] })),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
          MessageDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20190202'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/messages',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Level: Schema.optionalKey(
            Schema.Literals(['confidential', 'regular']).annotate({
              jsonSchemaExamples: ['confidential'],
            }),
          ),
          MessageDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160203'] }),
          ),
          Notify: Schema.optionalKey(
            Schema.Struct({
              How: Schema.optionalKey(
                Schema.Literals(['std', 'mail', 'sms']).annotate({ jsonSchemaExamples: ['sms'] }),
              ),
              MemberIds: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ jsonSchemaExamples: [['PJOFJAFJAOJ', 'PJFJAPJF']] }),
                ),
              ),
            }),
          ),
          Text: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<p> hello world </p>'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/messages/:messageId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          messageId: Schema.String.annotate({ jsonSchemaExamples: ['TJOFJAFA8Y'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/messages/:messageId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          messageId: Schema.String.annotate({ jsonSchemaExamples: ['TJOFJAFA8Y'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Level: Schema.optionalKey(
            Schema.Literals(['confidential', 'regular']).annotate({
              jsonSchemaExamples: ['confidential'],
            }),
          ),
          MessageDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160203'] }),
          ),
          Notify: Schema.optionalKey(
            Schema.Struct({
              How: Schema.optionalKey(
                Schema.Literals(['std', 'mail', 'sms']).annotate({ jsonSchemaExamples: ['sms'] }),
              ),
              MemberIds: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ jsonSchemaExamples: [['PJOFJAFJAOJ', 'PJFJAPJF']] }),
                ),
              ),
            }),
          ),
          Text: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<p> hello world </p>'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/nominative-social-declarations',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Date: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160321, null'] }),
          ),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/other-taxes',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Date: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160321, null'] }),
          ),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/other-taxes',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            Amount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [132.63] }),
            ),
            DeclarationDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
            ),
            DocumentId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
            ),
            Reference: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['décla CFE'] }),
            ),
          }),
          Schema.Struct({
            Accounting: Schema.optionalKey(
              Schema.Struct({
                AccountedOn: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
                ),
                Workbook: Schema.optionalKey(
                  Schema.Literals([
                    'customer',
                    'provider',
                    'bank',
                    'cashWoucher',
                    'fiscal',
                    'insurance',
                    'social',
                    'other',
                    'permanent',
                  ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
                ),
                YearMonth: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: [201902] }),
                ),
              }),
            ),
            Amount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [132.63] }),
            ),
            Author: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
            ),
            Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
            ),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
            DeclarationDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
            ),
            File: Schema.optionalKey(
              Schema.Struct({
                Content64Encoded: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
                ),
                Name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
                ),
              }),
            ),
            Reference: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['décla CFE'] }),
            ),
            Title: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
            ),
          }),
        ]),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Accounting: Schema.optionalKey(
            Schema.Struct({
              AccountedOn: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
              ),
              Workbook: Schema.optionalKey(
                Schema.Literals([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
              ),
              YearMonth: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: [201902] }),
              ),
            }),
          ),
          Amount: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({ jsonSchemaExamples: [132.63] }),
          ),
          Author: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
          ),
          Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
          DeclarationDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
          ),
          File: Schema.optionalKey(Schema.instanceOf(File)),
          Reference: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['décla CFE'] }),
          ),
          Title: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/passwords',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/passwords',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['mon compte google'] }),
          ),
          Designation: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['compte google'] }),
          ),
          Ident: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['test'] })),
          Link: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['www.google.fr'] }),
          ),
          Password: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['azerty'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/passwords/:passwordId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          passwordId: Schema.String.annotate({ jsonSchemaExamples: ['TJOFJAFA8Y'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/passwords/:passwordId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          passwordId: Schema.String.annotate({ jsonSchemaExamples: ['TJOFJAFA8Y'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/passwords/:passwordId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          passwordId: Schema.String.annotate({ jsonSchemaExamples: ['TJOFJAFA8Y'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['mon compte google'] }),
          ),
          Designation: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['compte google'] }),
          ),
          Ident: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['test'] })),
          Link: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['www.google.fr'] }),
          ),
          Password: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['azerty'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/payrolls',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Date: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160321, null'] }),
          ),
          Begin: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160321,null'] }),
          ),
          End: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160321,null'] }),
          ),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/payrolls',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            Begin: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160801'] })),
            DocumentId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
            ),
            EmployeeContributions: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [1352.63] }),
            ),
            EmployerContributions: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [132.63] }),
            ),
            End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160831'] })),
            NetAmount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [1005.63] }),
            ),
            TotalGrossAmount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [1548.63] }),
            ),
          }),
          Schema.Struct({
            Accounting: Schema.optionalKey(
              Schema.Struct({
                AccountedOn: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
                ),
                Workbook: Schema.optionalKey(
                  Schema.Literals([
                    'customer',
                    'provider',
                    'bank',
                    'cashWoucher',
                    'fiscal',
                    'insurance',
                    'social',
                    'other',
                    'permanent',
                  ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
                ),
                YearMonth: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: [201902] }),
                ),
              }),
            ),
            Author: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
            ),
            Begin: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160801'] })),
            Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
            ),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
            EmployeeContributions: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [1352.63] }),
            ),
            EmployerContributions: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [132.63] }),
            ),
            End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160831'] })),
            File: Schema.optionalKey(
              Schema.Struct({
                Content64Encoded: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
                ),
                Name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
                ),
              }),
            ),
            NetAmount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [1005.63] }),
            ),
            Title: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
            ),
            TotalGrossAmount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [1548.63] }),
            ),
          }),
        ]),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Accounting: Schema.optionalKey(
            Schema.Struct({
              AccountedOn: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
              ),
              Workbook: Schema.optionalKey(
                Schema.Literals([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
              ),
              YearMonth: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: [201902] }),
              ),
            }),
          ),
          Author: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
          ),
          Begin: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160801'] })),
          Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
          EmployeeContributions: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({ jsonSchemaExamples: [1352.63] }),
          ),
          EmployerContributions: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({ jsonSchemaExamples: [132.63] }),
          ),
          End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160831'] })),
          File: Schema.optionalKey(Schema.instanceOf(File)),
          NetAmount: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({ jsonSchemaExamples: [1005.63] }),
          ),
          Title: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
          ),
          TotalGrossAmount: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({ jsonSchemaExamples: [1548.63] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/payrolls/:payrollId/nominative-social-declaration',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          payrollId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            DocumentId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
            ),
          }),
          Schema.Struct({
            Accounting: Schema.optionalKey(
              Schema.Struct({
                AccountedOn: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
                ),
                Workbook: Schema.optionalKey(
                  Schema.Literals([
                    'customer',
                    'provider',
                    'bank',
                    'cashWoucher',
                    'fiscal',
                    'insurance',
                    'social',
                    'other',
                    'permanent',
                  ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
                ),
                YearMonth: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: [201902] }),
                ),
              }),
            ),
            Author: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
            ),
            Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
            ),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
            File: Schema.optionalKey(
              Schema.Struct({
                Content64Encoded: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
                ),
                Name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
                ),
              }),
            ),
            Title: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
            ),
          }),
        ]),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Accounting: Schema.optionalKey(
            Schema.Struct({
              AccountedOn: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
              ),
              Workbook: Schema.optionalKey(
                Schema.Literals([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
              ),
              YearMonth: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: [201902] }),
              ),
            }),
          ),
          Author: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
          ),
          Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
          File: Schema.optionalKey(Schema.instanceOf(File)),
          Title: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/payrolls/:payrollId/nominative-social-declaration',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          payrollId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/payslips',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Date: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160321, null'] }),
          ),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/payslips',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            Begin: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160801'] })),
            DocumentId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
            ),
            EmployeeContributions: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [2000.5] }),
            ),
            EmployerContributions: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [400.5] }),
            ),
            End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160831'] })),
            FixedGrossAmount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [1352.63] }),
            ),
            NetAmount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [1005.63] }),
            ),
            TotalGrossAmount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [1548.63] }),
            ),
            Vacation: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [20.5] }),
            ),
            VariableGrossAmount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [132.63] }),
            ),
          }),
          Schema.Struct({
            Accounting: Schema.optionalKey(
              Schema.Struct({
                AccountedOn: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
                ),
                Workbook: Schema.optionalKey(
                  Schema.Literals([
                    'customer',
                    'provider',
                    'bank',
                    'cashWoucher',
                    'fiscal',
                    'insurance',
                    'social',
                    'other',
                    'permanent',
                  ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
                ),
                YearMonth: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: [201902] }),
                ),
              }),
            ),
            Author: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
            ),
            Begin: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160801'] })),
            Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
            ),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
            EmployeeContributions: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [2000.5] }),
            ),
            EmployerContributions: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [400.5] }),
            ),
            End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160831'] })),
            File: Schema.optionalKey(
              Schema.Struct({
                Content64Encoded: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
                ),
                Name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
                ),
              }),
            ),
            FixedGrossAmount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [1352.63] }),
            ),
            NetAmount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [1005.63] }),
            ),
            Title: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
            ),
            TotalGrossAmount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [1548.63] }),
            ),
            Vacation: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [20.5] }),
            ),
            VariableGrossAmount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [132.63] }),
            ),
          }),
        ]),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Accounting: Schema.optionalKey(
            Schema.Struct({
              AccountedOn: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
              ),
              Workbook: Schema.optionalKey(
                Schema.Literals([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
              ),
              YearMonth: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: [201902] }),
              ),
            }),
          ),
          Author: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
          ),
          Begin: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160801'] })),
          Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
          EmployeeContributions: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({ jsonSchemaExamples: [2000.5] }),
          ),
          EmployerContributions: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({ jsonSchemaExamples: [400.5] }),
          ),
          End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160831'] })),
          File: Schema.optionalKey(Schema.instanceOf(File)),
          FixedGrossAmount: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({ jsonSchemaExamples: [1352.63] }),
          ),
          NetAmount: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({ jsonSchemaExamples: [1005.63] }),
          ),
          Title: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
          ),
          TotalGrossAmount: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({ jsonSchemaExamples: [1548.63] }),
          ),
          Vacation: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({ jsonSchemaExamples: [20.5] }),
          ),
          VariableGrossAmount: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({ jsonSchemaExamples: [132.63] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/portfolio/:portfolioId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          portfolioId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/professional-vehicle',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/professional-vehicle',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          About: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
          ),
          Brand: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Renault'] })),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Peugeot Lyon'] }),
          ),
          CompanyTax: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          DateIn: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20201802'] })),
          DateOut: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20201802'] })),
          Designation: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['peugeot siège'] }),
          ),
          Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
          Keywords: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['paris', 'clio']] }),
          ),
          Level: Schema.optionalKey(
            Schema.Literals(['confidential', 'regular', 'public']).annotate({
              jsonSchemaExamples: ['confidential'],
            }),
          ),
          Model: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Clio'] })),
          RegistrationDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20181231'] }),
          ),
          RegistrationNumber: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['AA001AA'] }),
          ),
          Type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['car'] })),
          Value: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1500.23] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/provider',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/provider',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/provider',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          About: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
          ),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
          ),
          Designation: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['client pièces détachées'] }),
          ),
          End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
          Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
          Keywords: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['paris', 'comptabilité']],
            }),
          ),
          Level: Schema.optionalKey(
            Schema.Literals(['confidential', 'regular', 'public']).annotate({
              jsonSchemaExamples: ['confidential'],
            }),
          ),
          ProviderNumber: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['13587449420F'] }),
          ),
          Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/required-documents',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/required-documents/:requireddocumentid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          requireddocumentid: Schema.String.annotate({ jsonSchemaExamples: ['T156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          File: Schema.optionalKey(
            Schema.Struct({
              Content64Encoded: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
              ),
              Name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
              ),
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          File: Schema.optionalKey(Schema.instanceOf(File)),
          Name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/required-documents/:requireddocumentid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          requireddocumentid: Schema.String.annotate({ jsonSchemaExamples: ['T156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Status: Schema.optionalKey(
            Schema.Literals(['waiting', 'ended', 'validated']).annotate({
              jsonSchemaExamples: ['waiting'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/required-documents/:requireddocumentid/documents/:documentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          requireddocumentid: Schema.String.annotate({ jsonSchemaExamples: ['T156HUFHA476'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/sections',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/social-contracts',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Date: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160321, null'] }),
          ),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/social-contracts',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            ContractDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20190202'] }),
            ),
            ContractDuration: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['6 mois'] }),
            ),
            ContractualChange: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['augmentation'] }),
            ),
            DocumentId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
            ),
            Position: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['cadre'] })),
            WageDevelopments: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [1548.63] }),
            ),
          }),
          Schema.Struct({
            Accounting: Schema.optionalKey(
              Schema.Struct({
                AccountedOn: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
                ),
                Workbook: Schema.optionalKey(
                  Schema.Literals([
                    'customer',
                    'provider',
                    'bank',
                    'cashWoucher',
                    'fiscal',
                    'insurance',
                    'social',
                    'other',
                    'permanent',
                  ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
                ),
                YearMonth: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: [201902] }),
                ),
              }),
            ),
            Author: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
            ),
            Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
            ),
            ContractDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20190202'] }),
            ),
            ContractDuration: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['6 mois'] }),
            ),
            ContractualChange: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['augmentation'] }),
            ),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
            File: Schema.optionalKey(
              Schema.Struct({
                Content64Encoded: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
                ),
                Name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
                ),
              }),
            ),
            Position: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['cadre'] })),
            Title: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
            ),
            WageDevelopments: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [1548.63] }),
            ),
          }),
        ]),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Accounting: Schema.optionalKey(
            Schema.Struct({
              AccountedOn: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
              ),
              Workbook: Schema.optionalKey(
                Schema.Literals([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
              ),
              YearMonth: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: [201902] }),
              ),
            }),
          ),
          Author: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
          ),
          Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
          ),
          ContractDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20190202'] }),
          ),
          ContractDuration: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['6 mois'] }),
          ),
          ContractualChange: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['augmentation'] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
          File: Schema.optionalKey(Schema.instanceOf(File)),
          Position: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['cadre'] })),
          Title: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
          ),
          WageDevelopments: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({ jsonSchemaExamples: [1548.63] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/social-declarations',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Date: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160321, null'] }),
          ),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/social-declarations',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            Amount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [132.63] }),
            ),
            DeclarationDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
            ),
            DocumentId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
            ),
          }),
          Schema.Struct({
            Accounting: Schema.optionalKey(
              Schema.Struct({
                AccountedOn: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
                ),
                Workbook: Schema.optionalKey(
                  Schema.Literals([
                    'customer',
                    'provider',
                    'bank',
                    'cashWoucher',
                    'fiscal',
                    'insurance',
                    'social',
                    'other',
                    'permanent',
                  ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
                ),
                YearMonth: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: [201902] }),
                ),
              }),
            ),
            Amount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [132.63] }),
            ),
            Author: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
            ),
            Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
            ),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
            DeclarationDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
            ),
            File: Schema.optionalKey(
              Schema.Struct({
                Content64Encoded: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
                ),
                Name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
                ),
              }),
            ),
            Title: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
            ),
          }),
        ]),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Accounting: Schema.optionalKey(
            Schema.Struct({
              AccountedOn: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
              ),
              Workbook: Schema.optionalKey(
                Schema.Literals([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
              ),
              YearMonth: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: [201902] }),
              ),
            }),
          ),
          Amount: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({ jsonSchemaExamples: [132.63] }),
          ),
          Author: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
          ),
          Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
          DeclarationDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
          ),
          File: Schema.optionalKey(Schema.instanceOf(File)),
          Title: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/social-regimes',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/social-regimes',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/social-regimes',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          About: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
          ),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
          ),
          Designation: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['client pièces détachées'] }),
          ),
          End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
          Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
          Keywords: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['paris', 'comptabilité']],
            }),
          ),
          Level: Schema.optionalKey(
            Schema.Literals(['confidential', 'regular', 'public']).annotate({
              jsonSchemaExamples: ['confidential'],
            }),
          ),
          Periodicity: Schema.optionalKey(
            Schema.Literals(['monthly', 'quarterly', 'half-yearly', 'annual', 'null']).annotate({
              jsonSchemaExamples: ['monthly'],
            }),
          ),
          Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
          Type: Schema.optionalKey(
            Schema.Literals(['mandatory', 'optional', 'null']).annotate({
              jsonSchemaExamples: ['mandatory'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/sum-invoices',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Number: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [23585] })),
          InclVat: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: ['100.50,101.50'] }),
          ),
          BeforeVAT: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: ['102.50,101.50'] }),
          ),
          DueDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20201231'] })),
          PaymentDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20201201,null'] }),
          ),
          InvoiceDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20201201,null'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/tax-contract',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/tax-contract',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          About: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
          ),
          ArchivalDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160203'] }),
          ),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
          ),
          Designation: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['taxes foncières'] }),
          ),
          End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
          Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
          Keywords: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['paris', 'comptabilité']],
            }),
          ),
          Level: Schema.optionalKey(
            Schema.Literals(['confidential', 'regular', 'public']).annotate({
              jsonSchemaExamples: ['confidential'],
            }),
          ),
          Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/vat-declarations',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Date: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160321, null'] }),
          ),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/vat-declarations',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            Begin: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160801'] })),
            CollectedVAT: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [1548.63] }),
            ),
            CreditVAT: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [400.5] }),
            ),
            DeductibleVAT: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [20.5] }),
            ),
            DocumentId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
            ),
            End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160831'] })),
            ExemptTurnover: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [132.63] }),
            ),
            Number: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['153126'] })),
            PayableVAT: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [2000.5] }),
            ),
            TaxableTurnover: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [1352.63] }),
            ),
          }),
          Schema.Struct({
            Accounting: Schema.optionalKey(
              Schema.Struct({
                AccountedOn: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
                ),
                Workbook: Schema.optionalKey(
                  Schema.Literals([
                    'customer',
                    'provider',
                    'bank',
                    'cashWoucher',
                    'fiscal',
                    'insurance',
                    'social',
                    'other',
                    'permanent',
                  ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
                ),
                YearMonth: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: [201902] }),
                ),
              }),
            ),
            Author: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
            ),
            Begin: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160801'] })),
            Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
            CollectedVAT: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [1548.63] }),
            ),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
            ),
            CreditVAT: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [400.5] }),
            ),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
            DeductibleVAT: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [20.5] }),
            ),
            End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160831'] })),
            ExemptTurnover: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [132.63] }),
            ),
            File: Schema.optionalKey(
              Schema.Struct({
                Content64Encoded: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
                ),
                Name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
                ),
              }),
            ),
            Number: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['153126'] })),
            PayableVAT: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [2000.5] }),
            ),
            TaxableTurnover: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [1352.63] }),
            ),
            Title: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
            ),
          }),
        ]),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Accounting: Schema.optionalKey(
            Schema.Struct({
              AccountedOn: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
              ),
              Workbook: Schema.optionalKey(
                Schema.Literals([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
              ),
              YearMonth: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: [201902] }),
              ),
            }),
          ),
          Author: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
          ),
          Begin: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160801'] })),
          Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
          CollectedVAT: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({ jsonSchemaExamples: [1548.63] }),
          ),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
          ),
          CreditVAT: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({ jsonSchemaExamples: [400.5] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
          DeductibleVAT: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({ jsonSchemaExamples: [20.5] }),
          ),
          End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160831'] })),
          ExemptTurnover: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({ jsonSchemaExamples: [132.63] }),
          ),
          File: Schema.optionalKey(Schema.instanceOf(File)),
          Number: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['153126'] })),
          PayableVAT: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({ jsonSchemaExamples: [2000.5] }),
          ),
          TaxableTurnover: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({ jsonSchemaExamples: [1352.63] }),
          ),
          Title: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/:documentClass',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          documentClass: Schema.String.annotate({ jsonSchemaExamples: ['birthCertificate'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/:documentClass',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          documentClass: Schema.String.annotate({ jsonSchemaExamples: ['birthCertificate'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            DocumentId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
            ),
          }),
          Schema.Struct({
            Accounting: Schema.optionalKey(
              Schema.Struct({
                AccountedOn: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
                ),
                Workbook: Schema.optionalKey(
                  Schema.Literals([
                    'customer',
                    'provider',
                    'bank',
                    'cashWoucher',
                    'fiscal',
                    'insurance',
                    'social',
                    'other',
                    'permanent',
                  ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
                ),
                YearMonth: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: [201902] }),
                ),
              }),
            ),
            Author: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
            ),
            Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
            ),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
            File: Schema.optionalKey(
              Schema.Struct({
                Content64Encoded: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
                ),
                Name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
                ),
              }),
            ),
            Title: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
            ),
          }),
        ]),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Accounting: Schema.optionalKey(
            Schema.Struct({
              AccountedOn: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
              ),
              Workbook: Schema.optionalKey(
                Schema.Literals([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
              ),
              YearMonth: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: [201902] }),
              ),
            }),
          ),
          Author: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
          ),
          Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
          File: Schema.optionalKey(Schema.instanceOf(File)),
          Title: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/:documentClass',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          id: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentClass: Schema.String.annotate({ jsonSchemaExamples: ['birthCertificate'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/banks',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/legal-entities/:id/banks',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T1987HGFA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          About: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
          ),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
          ),
          ContractReference: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['13587449420F'] }),
          ),
          Designation: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['client pièces détachées'] }),
          ),
          End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
          Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
          Keywords: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['paris', 'comptabilité']],
            }),
          ),
          Level: Schema.optionalKey(
            Schema.Literals(['confidential', 'regular', 'public']).annotate({
              jsonSchemaExamples: ['confidential'],
            }),
          ),
          Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/banks/all',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/contracts',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/contractual-relationships',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/contractual-relationships/all',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/customers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/legal-entities/:id/customers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T1987HGFA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          About: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
          ),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
          ),
          CustomerNumber: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['13587449420F'] }),
          ),
          Designation: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['client pièces détachées'] }),
          ),
          End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
          Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
          Keywords: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['paris', 'comptabilité']],
            }),
          ),
          Level: Schema.optionalKey(
            Schema.Literals(['confidential', 'regular', 'public']).annotate({
              jsonSchemaExamples: ['confidential'],
            }),
          ),
          PortfolioId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['T1OJFOAZ7449420F'] }),
          ),
          Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/customers/all',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/insurances',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/legal-entities/:id/insurances',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T1987HGFA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          About: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
          ),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
          ),
          CustomerNumber: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['13587449420F'] }),
          ),
          Designation: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['client pièces détachées'] }),
          ),
          End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
          Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
          Keywords: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['paris', 'comptabilité']],
            }),
          ),
          Level: Schema.optionalKey(
            Schema.Literals(['confidential', 'regular', 'public']).annotate({
              jsonSchemaExamples: ['confidential'],
            }),
          ),
          PolicyNumber: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1358'] }),
          ),
          Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/insurances/all',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/loans',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/legal-entities/:id/loans',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T1987HGFA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          About: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
          ),
          Amount: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [1000] }),
          ),
          Category: Schema.optionalKey(
            Schema.Literals([
              'debt spreading',
              'bank loan',
              'current account',
              'overdraft agreement',
              'leasing',
              'obligation',
            ]).annotate({ jsonSchemaExamples: ['debt spreading'] }),
          ),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
          ),
          Designation: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['emprunt entreprise'] }),
          ),
          DueAmount: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [1000.6] }),
          ),
          End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
          Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
          Keywords: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['paris', 'comptabilité']],
            }),
          ),
          Level: Schema.optionalKey(
            Schema.Literals(['confidential', 'regular', 'public']).annotate({
              jsonSchemaExamples: ['confidential'],
            }),
          ),
          MonthsNumber: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [12] })),
          Rate: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [2.5] }),
          ),
          Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
          TotalCost: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [10200] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/loans/all',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/providers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/legal-entities/:id/providers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          About: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
          ),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
          ),
          Designation: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['client pièces détachées'] }),
          ),
          End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
          Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
          Keywords: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['paris', 'comptabilité']],
            }),
          ),
          Level: Schema.optionalKey(
            Schema.Literals(['confidential', 'regular', 'public']).annotate({
              jsonSchemaExamples: ['confidential'],
            }),
          ),
          ProviderNumber: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['13587449420F'] }),
          ),
          Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/providers/all',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/social-regimes',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/legal-entities/:id/social-regimes',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          About: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
          ),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
          ),
          Designation: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['client pièces détachées'] }),
          ),
          End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
          Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
          Keywords: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['paris', 'comptabilité']],
            }),
          ),
          Level: Schema.optionalKey(
            Schema.Literals(['confidential', 'regular', 'public']).annotate({
              jsonSchemaExamples: ['confidential'],
            }),
          ),
          Periodicity: Schema.optionalKey(
            Schema.Literals(['monthly', 'quarterly', 'half-yearly', 'annual', 'null']).annotate({
              jsonSchemaExamples: ['monthly'],
            }),
          ),
          Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
          Type: Schema.optionalKey(
            Schema.Literals(['mandatory', 'optional', 'null']).annotate({
              jsonSchemaExamples: ['mandatory'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/social-regimes/all',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/loans',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/loans/all',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/persons/:id/call-for-document',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P198NFNIAJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CallForDocumentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/persons/:id/call-for-document',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P198NFNIAJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ModifyCollectSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/persons/:id/employees',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15HBGUFA76'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/persons/:id/employees',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P198JFUAFA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          About: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
          ),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
          ),
          ContractType: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['01'] })),
          EmployeeNumber: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['13587FAZCD420F'] }),
          ),
          End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
          Function: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['commercial'] }),
          ),
          Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
          Keywords: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['paris', 'comptabilité']],
            }),
          ),
          Level: Schema.optionalKey(
            Schema.Literals(['confidential', 'regular', 'public']).annotate({
              jsonSchemaExamples: ['confidential'],
            }),
          ),
          PostalMail: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          SSNumber: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1542012365985215'] }),
          ),
          Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/persons/:id/employees/all',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15HBGUFA76'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/persons/:id/exchange',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/persons/:id/follow-ups',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/persons/:id/guest-in-space',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P198NFNIAJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GuestInSpaceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/persons/:id/guest-in-space',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P198NFNIAJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/persons/:id/guest-in-space',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P198NFNIAJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ModifyInvitationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/persons/:id/invitation',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P198NFNIAJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/persons/:id/invitation',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P198NFNIAJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ClientManagement: Schema.optionalKey(Schema.Literals(['no', 'manager', 'adn'])),
          EmployeeAccess: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
          ),
          Folders: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                Id: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['PK8481482'] }),
                ),
                Right: Schema.optionalKey(
                  Schema.Literals(['read', 'write']).annotate({ jsonSchemaExamples: ['read'] }),
                ),
              }),
            ),
          ),
          GroupIds: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({ jsonSchemaExamples: [['PJFIA84', 'PHAJHFJHA']] }),
            ),
          ),
          IsAdmin: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          Player: Schema.optionalKey(
            Schema.Literals(['guest', 'owner', 'manager', 'assistant', 'collaborator']).annotate({
              jsonSchemaExamples: ['guest'],
            }),
          ),
          PlayerEnd: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20190601'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/persons/:id/invitation',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P198NFNIAJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/persons/:id/invitation',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P198NFNIAJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ClientManagement: Schema.optionalKey(Schema.Literals(['no', 'manager', 'adn'])),
          EmployeeAccess: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
          ),
          Folders: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                Id: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['PK8481482'] }),
                ),
                Right: Schema.optionalKey(
                  Schema.Literals(['read', 'write']).annotate({ jsonSchemaExamples: ['read'] }),
                ),
              }),
            ),
          ),
          GroupIds: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({ jsonSchemaExamples: [['PJFIA84', 'PHAJHFJHA']] }),
            ),
          ),
          IsAdmin: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          Player: Schema.optionalKey(
            Schema.Literals(['guest', 'owner', 'manager', 'assistant', 'collaborator']).annotate({
              jsonSchemaExamples: ['guest'],
            }),
          ),
          PlayerEnd: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20190601'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/persons/:id/invitation/:invitationId/send',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P198NFNIAJFAA46'] }),
          invitationId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Contact: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
          Message: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ["<p> Bienvenue dans l'espace de l'envtreprise SOCIETE </p>"],
            }),
          ),
          Signature: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['cordialement'] }),
          ),
          Subject: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['invitation sur le coffre'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/persons/:memberId/folders/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          memberId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/persons/:memberId/folders/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          memberId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            Right: Schema.optionalKey(
              Schema.Literals(['write', 'read', 'none']).annotate({
                jsonSchemaExamples: ['write'],
              }),
            ),
          }).fields,
          ...Schema.Struct({
            About: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
            ),
            Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
            Keywords: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                jsonSchemaExamples: [['paris', 'comptabilité']],
              }),
            ),
            Level: Schema.optionalKey(
              Schema.Literals(['confidential', 'regular', 'public']).annotate({
                jsonSchemaExamples: ['confidential'],
              }),
            ),
          }).fields,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/providers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ WithContractingPartner: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/providers/all',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ WithContractingPartner: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/search',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['durand'] })),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
          QueryContext: Schema.optionalKey(
            Schema.Struct({
              Class: Schema.optionalKey(
                Schema.Literals(['Folder', 'Document', 'Message']).annotate({
                  jsonSchemaExamples: ['Folder'],
                }),
              ),
              Filters: Schema.optionalKey(
                Schema.Struct({
                  DocumentClass: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['payslip'] }),
                  ),
                  ExcludedFolders: Schema.optionalKey(
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Array(Schema.String)),
                    ),
                  ),
                  IncludedFolders: Schema.optionalKey(
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(
                        Schema.Array(
                          Schema.String.annotate({ jsonSchemaExamples: [['POJFA9492']] }),
                        ),
                      ),
                    ),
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ WithContractingPartner: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/social-regimes/all',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ WithContractingPartner: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/spaces-invoicings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Date: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160321,null'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
