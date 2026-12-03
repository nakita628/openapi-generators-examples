import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          Name: v.pipe(v.string(), v.metadata({ examples: ['Mon Entreprise'] })),
          Type: v.pipe(
            v.picklist(['private', 'enterprise', 'company', 'association']),
            v.metadata({ examples: ['private'] }),
          ),
          RegistrationNumber: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces',
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/all',
    sValidator(
      'query',
      v.partial(
        v.object({
          Name: v.pipe(v.string(), v.metadata({ examples: ['Mon Entreprise'] })),
          Type: v.pipe(
            v.picklist(['private', 'enterprise', 'company', 'association']),
            v.metadata({ examples: ['private'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })) })),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/accounting-year',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          End: v.pipe(v.string(), v.metadata({ examples: ['201603'] })),
          EffectiveDate: v.pipe(v.string(), v.metadata({ examples: ['20160301'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/accounting-year',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P198746'] })) }),
    ),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/collective-decision',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          Date: v.pipe(v.string(), v.metadata({ examples: ['20160302,null'] })),
          Event: v.pipe(v.string(), v.metadata({ examples: ['OGM'] })),
          Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
          HasCompanyRegistrationCertificate: v.pipe(
            v.picklist(['true', 'false']),
            v.metadata({ examples: ['true'] }),
          ),
          HasStatus: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: ['true'] })),
          HasSireneRegister: v.pipe(
            v.picklist(['true', 'false']),
            v.metadata({ examples: ['true'] }),
          ),
          HasMinutes: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: ['true'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/collective-decision',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P198746'] })) }),
    ),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/company-entities',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          Name: v.pipe(v.string(), v.metadata({ examples: ['Source de France'] })),
          LegalName: v.pipe(v.string(), v.metadata({ examples: ['Source de France SAS'] })),
          RegistrationNumber: v.pipe(v.string(), v.metadata({ examples: ['12356213854'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/company-entities',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['T198746'] })) }),
    ),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/company-entities/all',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          Name: v.pipe(v.string(), v.metadata({ examples: ['Source de France'] })),
          RegistrationNumber: v.pipe(v.string(), v.metadata({ examples: ['12356213854'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/company-entities/:companyId',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
        companyId: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/company-entities/:companyId',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P187867864'] })),
        companyId: v.pipe(v.string(), v.metadata({ examples: ['P1863763784'] })),
      }),
    ),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/company-entities/:personId/details',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
        personId: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/company-entities/:personId/details',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        personId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
      }),
    ),
    sValidator(
      'json',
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
          Email: v.array(v.pipe(v.string(), v.metadata({ examples: [['bertrand@monmail.com']] }))),
          Phone: v.array(v.pipe(v.string(), v.metadata({ examples: [['+33606060606']] }))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id/company-entities/:personId/details/:designation',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        personId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        designation: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/documents/download',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P198746'] })) }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          DocumentId: v.array(v.pipe(v.string(), v.metadata({ examples: ['POFA872498'] }))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/folders/:folderId/persons/:memberId',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        memberId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/folders/:folderId/persons/:memberId',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        memberId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
      }),
    ),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/folders/:folderId/persons/:memberId/activeaccess',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        memberId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/folders/:folderId/persons/:memberId/unactiveaccess',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        memberId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/folders/:folderId/persons/:personId/guest-in-space',
    sValidator(
      'param',
      v.object({
        folderId: v.pipe(v.string(), v.metadata({ examples: ['T198NFNIAJFAA46'] })),
        personId: v.pipe(v.string(), v.metadata({ examples: ['P198NFNIAJFAA46'] })),
        id: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator('json', InvitationPersonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/groups',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })) }),
    ),
    sValidator(
      'query',
      v.partial(v.object({ Name: v.pipe(v.string(), v.metadata({ examples: ['RH'] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/groups',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['T198746'] })) }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          EndDate: v.pipe(v.string(), v.metadata({ examples: ['20160203'] })),
          Name: v.pipe(v.string(), v.metadata({ examples: ['RH'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/groups/all',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })) }),
    ),
    sValidator(
      'query',
      v.partial(v.object({ Name: v.pipe(v.string(), v.metadata({ examples: ['RH'] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/groups/:groupId',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
        groupId: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/groups/:groupId',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P187867864'] })),
        groupId: v.pipe(v.string(), v.metadata({ examples: ['P1863763784'] })),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          EndDate: v.pipe(v.string(), v.metadata({ examples: ['20160203'] })),
          Name: v.pipe(v.string(), v.metadata({ examples: ['RH'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id/groups/:groupId/folders/:folderId',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P187867864'] })),
        groupId: v.pipe(v.string(), v.metadata({ examples: ['P1863763784'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['P1863763784'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/groups/:groupId/folders/:folderId',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P187867864'] })),
        groupId: v.pipe(v.string(), v.metadata({ examples: ['P1863763784'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['P1863763784'] })),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          Right: v.pipe(v.picklist(['read', 'write']), v.metadata({ examples: ['read'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id/groups/:groupId/persons/:memberId',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P187867864'] })),
        groupId: v.pipe(v.string(), v.metadata({ examples: ['P1863763784'] })),
        memberId: v.pipe(v.string(), v.metadata({ examples: ['P1863763784'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/groups/:groupId/persons/:memberId',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P187867864'] })),
        groupId: v.pipe(v.string(), v.metadata({ examples: ['P1863763784'] })),
        memberId: v.pipe(v.string(), v.metadata({ examples: ['P1863763784'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/legal',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/legal',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })) })),
    sValidator('json', LegalSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/logo',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/persons',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          Function: v.pipe(v.string(), v.metadata({ examples: ['employee'] })),
          Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
          Name: v.pipe(v.string(), v.metadata({ examples: ['Germain'] })),
          Validated: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: ['true'] })),
          Email: v.pipe(v.string(), v.metadata({ examples: ['maxgermain@maxgermain.com'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/persons',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P198746'] })) }),
    ),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/persons/all',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          Name: v.pipe(v.string(), v.metadata({ examples: ['Germain'] })),
          Function: v.pipe(v.string(), v.metadata({ examples: ['employee'] })),
          Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
          Validated: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: ['true'] })),
          Email: v.pipe(v.string(), v.metadata({ examples: ['maxgermain@maxgermain.com'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/persons/:memberId/player',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        memberId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
      }),
    ),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/persons/:personId',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
        personId: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id/persons/:personId',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        personId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/persons/:personId',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        personId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
      }),
    ),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/persons/:personId/details',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
        personId: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/persons/:personId/details',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        personId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
      }),
    ),
    sValidator(
      'json',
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
          Email: v.array(v.pipe(v.string(), v.metadata({ examples: [['bertrand@monmail.com']] }))),
          Phone: v.array(v.pipe(v.string(), v.metadata({ examples: [['+33606060606']] }))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id/persons/:personId/details/:designation',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        personId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        designation: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/persons/:personId/folders',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
        personId: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
      }),
    ),
    sValidator(
      'query',
      v.partial(v.object({ Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/persons/:personId/groups',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
        personId: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/persons/:personId/portfolios',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
        personId: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/persons/:personId/portfolios',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P198746'] })),
        personId: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
      }),
    ),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/portfolios/:portfolioId/persons/:memberId',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        memberId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        portfolioId: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
      }),
    ),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/professional-vehicles',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({ Designation: v.pipe(v.string(), v.metadata({ examples: ['peugeot'] })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/professional-vehicles',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P198746'] })) }),
    ),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/settings/nf203/logs',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/settings/nf203/logs',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P198746'] })) }),
    ),
    sValidator(
      'json',
      v.partial(v.object({ Enabled: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/status',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/status',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })) })),
    sValidator(
      'json',
      v.partial(
        v.object({
          Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['my first code'] })),
          Label: v.pipe(v.string(), v.metadata({ examples: ['code 1'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id/status/:code',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        code: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/tax-contracts',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/tax-contracts',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P198746'] })) }),
    ),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/triggers',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/triggers/:name',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P198746'] })),
        name: v.pipe(v.string(), v.metadata({ examples: ['collect'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id/triggers/:name',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P198746'] })),
        name: v.pipe(v.string(), v.metadata({ examples: ['collect'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/common-folders/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/common-folders/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/company-entities/:id/follow-ups',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/customers',
    sValidator(
      'param',
      v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
    ),
    sValidator(
      'query',
      v.partial(v.object({ CustomerNumber: v.string(), WithContractingPartner: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/customers/all',
    sValidator(
      'param',
      v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
    ),
    sValidator(
      'query',
      v.partial(v.object({ CustomerNumber: v.string(), WithContractingPartner: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/documents',
    sValidator(
      'param',
      v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          FullText: v.pipe(v.string(), v.metadata({ examples: ['durand'] })),
          Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
          Class: v.pipe(v.string(), v.metadata({ examples: ['payslip'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/documents/:documentId',
    sValidator(
      'param',
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      }),
    ),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/documents/:documentId/extend',
    sValidator(
      'param',
      v.object({
        documentId: v.pipe(v.string(), v.metadata({ examples: ['P15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/documents/:documentId/extend',
    sValidator(
      'param',
      v.object({
        documentId: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/documents/:documentId/folders',
    sValidator(
      'param',
      v.object({
        documentId: v.pipe(v.string(), v.metadata({ examples: ['P15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/documents/:documentId/mailing',
    sValidator(
      'param',
      v.object({
        documentId: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/documents/:documentId/mailingprice',
    sValidator(
      'param',
      v.object({
        documentId: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/documents/:documentId/versions',
    sValidator(
      'param',
      v.object({
        documentId: v.pipe(v.string(), v.metadata({ examples: ['P15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/documents/:documentId/versions',
    sValidator(
      'param',
      v.object({
        documentId: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator(
      'json',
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
    sValidator(
      'form',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/documents/:documentId/versions/current',
    sValidator(
      'param',
      v.object({
        documentId: v.pipe(v.string(), v.metadata({ examples: ['P15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/documents/:id/access',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/documents/:id/accounting',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/documents/:id/download',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/employees',
    sValidator(
      'param',
      v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          SSNumber: v.string(),
          EmployeeNumber: v.string(),
          WithContractingPartner: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/employees/all',
    sValidator(
      'param',
      v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          SSNumber: v.string(),
          EmployeeNumber: v.string(),
          WithContractingPartner: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/employers',
    sValidator(
      'param',
      v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
    ),
    sValidator(
      'query',
      v.partial(v.object({ EmployeeNumber: v.string(), WithContractingPartner: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/employers/all',
    sValidator(
      'param',
      v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
    ),
    sValidator(
      'query',
      v.partial(v.object({ EmployeeNumber: v.string(), WithContractingPartner: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/extend',
    sValidator(
      'param',
      v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/extend',
    sValidator(
      'param',
      v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
    ),
    sValidator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders',
    sValidator(
      'param',
      v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          Name: v.pipe(v.string(), v.metadata({ examples: ['Secrétariat juridique'] })),
          Keywords: v.pipe(v.string(), v.metadata({ examples: ['juridique'] })),
          RootFolders: v.pipe(v.literal('all'), v.metadata({ examples: ['all'] })),
          Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
          Class: v.pipe(v.string(), v.metadata({ examples: ['social'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/all',
    sValidator(
      'param',
      v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          Name: v.pipe(v.string(), v.metadata({ examples: ['Secrétariat juridique'] })),
          Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
          Keywords: v.pipe(v.string(), v.metadata({ examples: ['juridique'] })),
          Class: v.pipe(v.string(), v.metadata({ examples: ['social'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/bank-statements/:documentId',
    sValidator(
      'param',
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/bank-statements/:documentId',
    sValidator(
      'param',
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          Balance: v.pipe(v.number(), v.metadata({ examples: [1352.63] })),
          Number: v.pipe(v.number(), v.metadata({ examples: ['10015848'] })),
          StatementDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/contractual-documents/:documentId',
    sValidator(
      'param',
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/contractual-documents/:documentId',
    sValidator(
      'param',
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      }),
    ),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/corporate-tax-declarations/:documentId',
    sValidator(
      'param',
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/corporate-tax-declarations/:documentId',
    sValidator(
      'param',
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      }),
    ),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/expense-proofs/:documentId',
    sValidator(
      'param',
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/expense-proofs/:documentId',
    sValidator(
      'param',
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      }),
    ),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/expense-reports/:documentId',
    sValidator(
      'param',
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/expense-reports/:documentId',
    sValidator(
      'param',
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      }),
    ),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/invoices/:documentId',
    sValidator(
      'param',
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/invoices/:documentId',
    sValidator(
      'param',
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      }),
    ),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:folderId/nominative-social-declarations/:documentId',
    sValidator(
      'param',
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/other-taxes/:documentId',
    sValidator(
      'param',
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/other-taxes/:documentId',
    sValidator(
      'param',
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      }),
    ),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/payrolls/:documentId',
    sValidator(
      'param',
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/payrolls/:documentId',
    sValidator(
      'param',
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      }),
    ),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:folderId/payrolls/:documentId/refresh',
    sValidator(
      'param',
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/payslips/:documentId',
    sValidator(
      'param',
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/payslips/:documentId',
    sValidator(
      'param',
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      }),
    ),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/social-contracts/:documentId',
    sValidator(
      'param',
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/social-contracts/:documentId',
    sValidator(
      'param',
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      }),
    ),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/social-declarations/:documentId',
    sValidator(
      'param',
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/social-declarations/:documentId',
    sValidator(
      'param',
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      }),
    ),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/vat-declarations/:documentId',
    sValidator(
      'param',
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/vat-declarations/:documentId',
    sValidator(
      'param',
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      }),
    ),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/accounting-year',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/accounting-year',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/accountings',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          Date: v.pipe(v.string(), v.metadata({ examples: ['20160321,null'] })),
          FolderDate: v.pipe(v.string(), v.metadata({ examples: ['20180306,null'] })),
          Title: v.pipe(v.string(), v.metadata({ examples: ['Accounting'] })),
          Workbook: v.pipe(v.string(), v.metadata({ examples: ['Accounting'] })),
          Class: v.pipe(v.string(), v.metadata({ examples: ['Invoice'] })),
          AccountedOn: v.pipe(v.string(), v.metadata({ examples: ['20180201,null'] })),
          WithFolders: v.pipe(v.string(), v.metadata({ examples: ['yes'] })),
          Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/accountings-journal',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          DeliveryDate: v.pipe(v.string(), v.metadata({ examples: ['20191123082536,null'] })),
          AccountingDate: v.pipe(v.string(), v.metadata({ examples: ['20170215,null'] })),
          Number: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: ['12,17'] }),
          ),
          Workbook: v.pipe(v.string(), v.metadata({ examples: ['cashwoucher'] })),
          YearMonth: v.pipe(v.string(), v.metadata({ examples: ['201802'] })),
          Class: v.pipe(v.string(), v.metadata({ examples: ['invoice'] })),
          Code: v.pipe(v.string(), v.metadata({ examples: ['delivered'] })),
          TargetFolderName: v.pipe(v.string(), v.metadata({ examples: ['Exercice*'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/bank',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/bank',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/bank',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/bank-statements',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          Date: v.pipe(v.string(), v.metadata({ examples: ['20160321, null'] })),
          Number: v.pipe(v.string(), v.metadata({ examples: ['201603'] })),
          Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/bank-statements',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator(
      'json',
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
    sValidator(
      'form',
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
          Balance: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1352.63] }),
          ),
          Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
          Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
          File: v.file(),
          Number: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: ['10015848'] }),
          ),
          StatementDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
          Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/collective-decision',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/common-folders',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          Name: v.pipe(v.string(), v.metadata({ examples: ['Folder one'] })),
          Keywords: v.pipe(v.string(), v.metadata({ examples: ['juridique'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/common-folders',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/common-folders/all',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          Name: v.pipe(v.string(), v.metadata({ examples: ['Folder one'] })),
          Keywords: v.pipe(v.string(), v.metadata({ examples: ['juridique'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/contracting-partner',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/contracting-partner/space',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/contractual-documents',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          Date: v.pipe(v.string(), v.metadata({ examples: ['20160321,null'] })),
          FolderDate: v.pipe(v.string(), v.metadata({ examples: ['20180306,null'] })),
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
            v.metadata({ examples: ['amendment'] }),
          ),
          Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/contractual-documents',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator(
      'json',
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
    sValidator(
      'form',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/contractual-relationship',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/coporate-tax-declarations',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          Date: v.pipe(v.string(), v.metadata({ examples: ['20160321, null'] })),
          Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/coporate-tax-declarations',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator(
      'json',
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
    sValidator(
      'form',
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
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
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
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [10.63] }),
          ),
          TaxBase: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [123.36] }),
          ),
          Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/customer',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/customer',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/customer',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator(
      'json',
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
          SecondaryPortfolioId: v.pipe(v.string(), v.metadata({ examples: ['T1OJFOAZ7449420F'] })),
          Start: v.pipe(v.string(), v.metadata({ examples: ['20180630'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/deliveries-journal',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          DeliveryDate: v.pipe(v.string(), v.metadata({ examples: ['20191123082536,null'] })),
          AccountingDate: v.pipe(v.string(), v.metadata({ examples: ['20170215,null'] })),
          Number: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: ['12,17'] }),
          ),
          Class: v.pipe(v.string(), v.metadata({ examples: ['invoice'] })),
          TargetFolderName: v.pipe(v.string(), v.metadata({ examples: ['Exercice*'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/documents',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          Date: v.pipe(v.string(), v.metadata({ examples: ['20160321,null'] })),
          Title: v.pipe(v.string(), v.metadata({ examples: ['Facture EDF'] })),
          FolderDate: v.pipe(v.string(), v.metadata({ examples: ['20180306,null'] })),
          Class: v.pipe(v.string(), v.metadata({ examples: ['Contract'] })),
          Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/documents',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator(
      'json',
      v.union([
        v.partial(
          v.object({ DocumentId: v.pipe(v.string(), v.metadata({ examples: ['PBUFBAUBF1531'] })) }),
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
    sValidator(
      'form',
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/documents/:documentId/detach',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/employee',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/employee',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/employee',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/expense-proofs',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          Date: v.pipe(v.string(), v.metadata({ examples: ['20160321,null'] })),
          FolderDate: v.pipe(v.string(), v.metadata({ examples: ['20180306,null'] })),
          Status: v.pipe(v.picklist(['R', 'W', 'V']), v.metadata({ examples: ['R'] })),
          NoExpenseReport: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: ['1'] }),
          ),
          Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/expense-proofs',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator(
      'json',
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
    sValidator(
      'form',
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
          BeforeVAT: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1000] }),
          ),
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
          VAT: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [19.5] }),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          Date: v.pipe(v.string(), v.metadata({ examples: ['20160321,null'] })),
          FolderDate: v.pipe(v.string(), v.metadata({ examples: ['20180306,null'] })),
          WithExtend: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: ['true'] })),
          Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
          ProcessingDate: v.pipe(v.string(), v.metadata({ examples: ['20180526,null'] })),
          ExpenseDate: v.pipe(v.any(), v.metadata({ examples: ['20180526,null'] })),
          SortOrder: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
          SortName: v.pipe(
            v.picklist(['ExpenseDate', 'InclVAT', 'Title']),
            v.metadata({ examples: ['ExpenseDate'] }),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator(
      'json',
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
    sValidator(
      'form',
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
          BeforeVAT: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1000] }),
          ),
          Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
          Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
          ExpenseDate: v.pipe(v.string(), v.metadata({ examples: ['20200202'] })),
          File: v.file(),
          InclVAT: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1200] }),
          ),
          ProcessingDate: v.pipe(v.string(), v.metadata({ examples: ['20200203'] })),
          Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
          VAT: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [19.5] }),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        expenseReportId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          Date: v.pipe(v.string(), v.metadata({ examples: ['20160321'] })),
          Status: v.pipe(v.picklist(['R', 'W', 'V']), v.metadata({ examples: ['R'] })),
          FolderDate: v.pipe(v.string(), v.metadata({ examples: [20180202000000] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/insurance',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/insurance',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/insurance',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/invoices',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          Title: v.pipe(v.string(), v.metadata({ examples: ['factrure'] })),
          Date: v.pipe(v.string(), v.metadata({ examples: ['20160321,null'] })),
          Number: v.pipe(v.string(), v.metadata({ examples: [23585] })),
          InclVAT: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: ['100.50,123.69'] }),
          ),
          BeforeVAT: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: ['102.50,123.69'] }),
          ),
          DueDate: v.pipe(v.string(), v.metadata({ examples: ['20201231,20211231'] })),
          PaymentDate: v.pipe(v.string(), v.metadata({ examples: ['20201201,20211201'] })),
          InvoiceDate: v.pipe(v.string(), v.metadata({ examples: ['20201201'] })),
          FolderDate: v.pipe(v.string(), v.metadata({ examples: ['20180306,null'] })),
          AccountedOn: v.pipe(v.string(), v.metadata({ examples: ['20220101'] })),
          WithExtend: v.pipe(v.string(), v.metadata({ examples: ['202102,null'] })),
          Extend: v.pipe(
            v.string(),
            v.metadata({
              examples: [
                '[{"Name":"field1","Equals":"test"},{"Name":"field2","Start":"20180101"},{"Name":"field3","End":"20190101"}]',
              ],
            }),
          ),
          Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
          SortOrder: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
          SortName: v.pipe(
            v.picklist([
              'DueDate',
              'PaymentDate',
              'InvoiceDate',
              'InclVAT',
              'Contracting',
              'Title',
            ]),
            v.metadata({ examples: ['PaymentDate'] }),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator(
      'json',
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
    sValidator(
      'form',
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
          BeforeVAT: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1000] }),
          ),
          Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
          Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
          DueDate: v.pipe(v.string(), v.metadata({ examples: [20190130] })),
          File: v.file(),
          InclVAT: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1200] }),
          ),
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
          VAT: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [19.5] }),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/loan',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/loan',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/loan',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/messages',
    sValidator(
      'param',
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          Text: v.pipe(v.string(), v.metadata({ examples: ['*welcom*'] })),
          Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
          MessageDate: v.pipe(v.string(), v.metadata({ examples: ['20190202'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/messages',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/messages/:messageId',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        messageId: v.pipe(v.string(), v.metadata({ examples: ['TJOFJAFA8Y'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/messages/:messageId',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        messageId: v.pipe(v.string(), v.metadata({ examples: ['TJOFJAFA8Y'] })),
      }),
    ),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/nominative-social-declarations',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          Date: v.pipe(v.string(), v.metadata({ examples: ['20160321, null'] })),
          Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/other-taxes',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          Date: v.pipe(v.string(), v.metadata({ examples: ['20160321, null'] })),
          Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/other-taxes',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator(
      'json',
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
    sValidator(
      'form',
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
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/passwords',
    sValidator(
      'param',
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/passwords',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/passwords/:passwordId',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        passwordId: v.pipe(v.string(), v.metadata({ examples: ['TJOFJAFA8Y'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/passwords/:passwordId',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        passwordId: v.pipe(v.string(), v.metadata({ examples: ['TJOFJAFA8Y'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/passwords/:passwordId',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        passwordId: v.pipe(v.string(), v.metadata({ examples: ['TJOFJAFA8Y'] })),
      }),
    ),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/payrolls',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          Date: v.pipe(v.string(), v.metadata({ examples: ['20160321, null'] })),
          Begin: v.pipe(v.string(), v.metadata({ examples: ['20160321,null'] })),
          End: v.pipe(v.string(), v.metadata({ examples: ['20160321,null'] })),
          Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/payrolls',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator(
      'json',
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
    sValidator(
      'form',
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
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1352.63] }),
          ),
          EmployerContributions: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [132.63] }),
          ),
          End: v.pipe(v.string(), v.metadata({ examples: ['20160831'] })),
          File: v.file(),
          NetAmount: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1005.63] }),
          ),
          Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
          TotalGrossAmount: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1548.63] }),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        payrollId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator(
      'json',
      v.union([
        v.partial(
          v.object({ DocumentId: v.pipe(v.string(), v.metadata({ examples: ['PBUFBAUBF1531'] })) }),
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
    sValidator(
      'form',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/payrolls/:payrollId/nominative-social-declaration',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        payrollId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/payslips',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          Date: v.pipe(v.string(), v.metadata({ examples: ['20160321, null'] })),
          Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/payslips',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator(
      'json',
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
    sValidator(
      'form',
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
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [2000.5] }),
          ),
          EmployerContributions: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [400.5] }),
          ),
          End: v.pipe(v.string(), v.metadata({ examples: ['20160831'] })),
          File: v.file(),
          FixedGrossAmount: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1352.63] }),
          ),
          NetAmount: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1005.63] }),
          ),
          Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
          TotalGrossAmount: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1548.63] }),
          ),
          Vacation: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [20.5] }),
          ),
          VariableGrossAmount: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [132.63] }),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        portfolioId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/professional-vehicle',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/professional-vehicle',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/provider',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/provider',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/provider',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/required-documents',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/required-documents/:requireddocumentid',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        requireddocumentid: v.pipe(v.string(), v.metadata({ examples: ['T156HUFHA476'] })),
      }),
    ),
    sValidator(
      'json',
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
    sValidator(
      'form',
      v.partial(
        v.object({
          File: v.file(),
          Name: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/required-documents/:requireddocumentid',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        requireddocumentid: v.pipe(v.string(), v.metadata({ examples: ['T156HUFHA476'] })),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          Status: v.pipe(
            v.picklist(['waiting', 'ended', 'validated']),
            v.metadata({ examples: ['waiting'] }),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        requireddocumentid: v.pipe(v.string(), v.metadata({ examples: ['T156HUFHA476'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/sections',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/social-contracts',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          Date: v.pipe(v.string(), v.metadata({ examples: ['20160321, null'] })),
          Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/social-contracts',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator(
      'json',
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
    sValidator(
      'form',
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
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1548.63] }),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          Date: v.pipe(v.string(), v.metadata({ examples: ['20160321, null'] })),
          Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/social-declarations',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator(
      'json',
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
    sValidator(
      'form',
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
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/social-regimes',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/social-regimes',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/social-regimes',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/sum-invoices',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          Number: v.pipe(v.string(), v.metadata({ examples: [23585] })),
          InclVat: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: ['100.50,101.50'] }),
          ),
          BeforeVAT: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: ['102.50,101.50'] }),
          ),
          DueDate: v.pipe(v.string(), v.metadata({ examples: ['20201231'] })),
          PaymentDate: v.pipe(v.string(), v.metadata({ examples: ['20201201,null'] })),
          InvoiceDate: v.pipe(v.string(), v.metadata({ examples: ['20201201,null'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/tax-contract',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/tax-contract',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/vat-declarations',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          Date: v.pipe(v.string(), v.metadata({ examples: ['20160321, null'] })),
          Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/vat-declarations',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator(
      'json',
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
    sValidator(
      'form',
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
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1548.63] }),
          ),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
          CreditVAT: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [400.5] }),
          ),
          Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
          DeductibleVAT: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [20.5] }),
          ),
          End: v.pipe(v.string(), v.metadata({ examples: ['20160831'] })),
          ExemptTurnover: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [132.63] }),
          ),
          File: v.file(),
          Number: v.pipe(v.string(), v.metadata({ examples: ['153126'] })),
          PayableVAT: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [2000.5] }),
          ),
          TaxableTurnover: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1352.63] }),
          ),
          Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/:documentClass',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        documentClass: v.pipe(v.string(), v.metadata({ examples: ['birthCertificate'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/:documentClass',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        documentClass: v.pipe(v.string(), v.metadata({ examples: ['birthCertificate'] })),
      }),
    ),
    sValidator(
      'json',
      v.union([
        v.partial(
          v.object({ DocumentId: v.pipe(v.string(), v.metadata({ examples: ['PBUFBAUBF1531'] })) }),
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
    sValidator(
      'form',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/:documentClass',
    sValidator(
      'param',
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        id: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentClass: v.pipe(v.string(), v.metadata({ examples: ['birthCertificate'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/banks',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/legal-entities/:id/banks',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T1987HGFA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/banks/all',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/contracts',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/contractual-relationships',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/contractual-relationships/all',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/customers',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/legal-entities/:id/customers',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T1987HGFA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/customers/all',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/insurances',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/legal-entities/:id/insurances',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T1987HGFA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/insurances/all',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/loans',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/legal-entities/:id/loans',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T1987HGFA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/loans/all',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/providers',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/legal-entities/:id/providers',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/providers/all',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/social-regimes',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/legal-entities/:id/social-regimes',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/social-regimes/all',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/loans',
    sValidator(
      'param',
      v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/loans/all',
    sValidator(
      'param',
      v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/persons/:id/call-for-document',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P198NFNIAJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator('json', CallForDocumentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/persons/:id/call-for-document',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P198NFNIAJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator('json', ModifyCollectSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/persons/:id/employees',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15HBGUFA76'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/persons/:id/employees',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P198JFUAFA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/persons/:id/employees/all',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15HBGUFA76'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/persons/:id/exchange',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/persons/:id/follow-ups',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/persons/:id/guest-in-space',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P198NFNIAJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator('json', GuestInSpaceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/persons/:id/guest-in-space',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P198NFNIAJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/persons/:id/guest-in-space',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P198NFNIAJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator('json', ModifyInvitationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/persons/:id/invitation',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P198NFNIAJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/persons/:id/invitation',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P198NFNIAJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/persons/:id/invitation',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P198NFNIAJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/persons/:id/invitation',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P198NFNIAJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/persons/:id/invitation/:invitationId/send',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P198NFNIAJFAA46'] })),
        invitationId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          Contact: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
          Message: v.pipe(
            v.string(),
            v.metadata({ examples: ["<p> Bienvenue dans l'espace de l'envtreprise SOCIETE </p>"] }),
          ),
          Signature: v.pipe(v.string(), v.metadata({ examples: ['cordialement'] })),
          Subject: v.pipe(v.string(), v.metadata({ examples: ['invitation sur le coffre'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/persons/:memberId/folders/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        memberId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/persons/:memberId/folders/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        memberId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/providers',
    sValidator(
      'param',
      v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
    ),
    sValidator('query', v.partial(v.object({ WithContractingPartner: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/providers/all',
    sValidator(
      'param',
      v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
    ),
    sValidator('query', v.partial(v.object({ WithContractingPartner: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/search',
    sValidator(
      'param',
      v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          Query: v.pipe(v.string(), v.metadata({ examples: ['durand'] })),
          Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
          QueryContext: v.partial(
            v.object({
              Class: v.pipe(
                v.picklist(['Folder', 'Document', 'Message']),
                v.metadata({ examples: ['Folder'] }),
              ),
              Filters: v.partial(
                v.object({
                  DocumentClass: v.pipe(v.string(), v.metadata({ examples: ['payslip'] })),
                  ExcludedFolders: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  IncludedFolders: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.metadata({ examples: [['POJFA9492']] }))),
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
      v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
    ),
    sValidator('query', v.partial(v.object({ WithContractingPartner: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/social-regimes/all',
    sValidator(
      'param',
      v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
    ),
    sValidator('query', v.partial(v.object({ WithContractingPartner: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/spaces-invoicings',
    sValidator(
      'param',
      v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({ Date: v.pipe(v.string(), v.metadata({ examples: ['20160321,null'] })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
