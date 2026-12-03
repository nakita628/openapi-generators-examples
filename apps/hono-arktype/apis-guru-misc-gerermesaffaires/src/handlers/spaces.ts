import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'Name?': 'string',
        'Type?': "'private' | 'enterprise' | 'company' | 'association'",
        'RegistrationNumber?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces',
    sValidator(
      'json',
      type({
        'LegalStatut?': 'string',
        'Logo?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
        'Name?': 'string',
        'RegistrationNumber?': 'string',
        'TemplateSpaceId?': 'string',
        'Type?': "'enterprise' | 'company' | 'association'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/all',
    sValidator(
      'query',
      type({ 'Name?': 'string', 'Type?': "'private' | 'enterprise' | 'company' | 'association'" }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/spaces/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/spaces/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/spaces/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'json',
      type({
        'Logo?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
        'Name?': 'string',
        'TemplateSpaceId?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/accounting-year',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'End?': 'string', 'EffectiveDate?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/accounting-year',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/collective-decision',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'Date?': 'string',
        'Event?': 'string',
        'Range?': 'string',
        'HasCompanyRegistrationCertificate?': "'true' | 'false'",
        'HasStatus?': "'true' | 'false'",
        'HasSireneRegister?': "'true' | 'false'",
        'HasMinutes?': "'true' | 'false'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/collective-decision',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/company-entities',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({ 'Name?': 'string', 'LegalName?': 'string', 'RegistrationNumber?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/company-entities',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/company-entities/all',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'Name?': 'string', 'RegistrationNumber?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/company-entities/:companyId',
    sValidator('param', type({ id: 'string', companyId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/company-entities/:companyId',
    sValidator('param', type({ id: 'string', companyId: 'string' })),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/company-entities/:personId/details',
    sValidator('param', type({ id: 'string', personId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/company-entities/:personId/details',
    sValidator('param', type({ id: 'string', personId: 'string' })),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id/company-entities/:personId/details/:designation',
    sValidator('param', type({ id: 'string', personId: 'string', designation: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/documents/download',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', type({ 'DocumentId?': 'string[]' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/folders/:folderId/persons/:memberId',
    sValidator('param', type({ id: 'string', memberId: 'string', folderId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/folders/:folderId/persons/:memberId',
    sValidator('param', type({ id: 'string', memberId: 'string', folderId: 'string' })),
    sValidator(
      'json',
      type({
        'Groups?':
          "'tax' | 'wealth management' | 'social' | 'social manager' | 'purchases' | 'sales' | 'legal' | 'accounting'",
        'IsAdmin?': 'boolean',
        'Role?': "'collaborator' | 'assistant' | 'empty'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/folders/:folderId/persons/:memberId/activeaccess',
    sValidator('param', type({ id: 'string', memberId: 'string', folderId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/folders/:folderId/persons/:memberId/unactiveaccess',
    sValidator('param', type({ id: 'string', memberId: 'string', folderId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/folders/:folderId/persons/:personId/guest-in-space',
    sValidator('param', type({ folderId: 'string', personId: 'string', id: 'string' })),
    sValidator('json', InvitationPersonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/groups',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'Name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/groups',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', type({ 'EndDate?': 'string', 'Name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/groups/all',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'Name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/groups/:groupId',
    sValidator('param', type({ id: 'string', groupId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/groups/:groupId',
    sValidator('param', type({ id: 'string', groupId: 'string' })),
    sValidator('json', type({ 'EndDate?': 'string', 'Name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id/groups/:groupId/folders/:folderId',
    sValidator('param', type({ id: 'string', groupId: 'string', folderId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/groups/:groupId/folders/:folderId',
    sValidator('param', type({ id: 'string', groupId: 'string', folderId: 'string' })),
    sValidator('json', type({ 'Right?': "'read' | 'write'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id/groups/:groupId/persons/:memberId',
    sValidator('param', type({ id: 'string', groupId: 'string', memberId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/groups/:groupId/persons/:memberId',
    sValidator('param', type({ id: 'string', groupId: 'string', memberId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/spaces/:id/legal', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/spaces/:id/legal',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', LegalSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/spaces/:id/logo', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/spaces/:id/persons',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'Function?': 'string',
        'Range?': 'string',
        'Name?': 'string',
        'Validated?': "'true' | 'false'",
        'Email?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/persons',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/persons/all',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'Name?': 'string',
        'Function?': 'string',
        'Range?': 'string',
        'Validated?': "'true' | 'false'",
        'Email?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/persons/:memberId/player',
    sValidator('param', type({ id: 'string', memberId: 'string' })),
    sValidator(
      'json',
      type({
        'ClientManagement?': "'no' | 'manager' | 'adn'",
        'IsAdmin?': 'boolean',
        Player: "'guest' | 'owner' | 'manager' | 'assistant' | 'collaborator'",
        'PlayerEnd?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/persons/:personId',
    sValidator('param', type({ id: 'string', personId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id/persons/:personId',
    sValidator('param', type({ id: 'string', personId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/persons/:personId',
    sValidator('param', type({ id: 'string', personId: 'string' })),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/persons/:personId/details',
    sValidator('param', type({ id: 'string', personId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/persons/:personId/details',
    sValidator('param', type({ id: 'string', personId: 'string' })),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id/persons/:personId/details/:designation',
    sValidator('param', type({ id: 'string', personId: 'string', designation: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/persons/:personId/folders',
    sValidator('param', type({ id: 'string', personId: 'string' })),
    sValidator('query', type({ 'Range?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/persons/:personId/groups',
    sValidator('param', type({ id: 'string', personId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/persons/:personId/portfolios',
    sValidator('param', type({ id: 'string', personId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/persons/:personId/portfolios',
    sValidator('param', type({ id: 'string', personId: 'string' })),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/portfolios/:portfolioId/persons/:memberId',
    sValidator('param', type({ id: 'string', memberId: 'string', portfolioId: 'string' })),
    sValidator(
      'json',
      type({
        'Apply?': 'boolean',
        'Groups?':
          "'tax' | 'wealth management' | 'social' | 'social manager' | 'purchases' | 'sales' | 'legal' | 'accounting'",
        'IsAdmin?': 'boolean',
        'Role?': "'collaborator' | 'assistant' | 'empty'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/professional-vehicles',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'Designation?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/professional-vehicles',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get('/spaces/:id/settings/nf203/logs', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/spaces/:id/settings/nf203/logs',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', type({ 'Enabled?': 'boolean' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/spaces/:id/status', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/spaces/:id/status',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', type({ 'Code?': 'string', 'Comment?': 'string', 'Label?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id/status/:code',
    sValidator('param', type({ id: 'string', code: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/spaces/:id/tax-contracts', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/spaces/:id/tax-contracts',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get('/spaces/:id/triggers', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/spaces/:id/triggers/:name',
    sValidator('param', type({ id: 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id/triggers/:name',
    sValidator('param', type({ id: 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/common-folders/:id',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/common-folders/:id',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    sValidator(
      'json',
      type({
        'About?': 'string',
        'ArchivalDate?': 'string',
        'Home?': 'boolean',
        'Keywords?': 'string[]',
        'Level?': "'confidential' | 'regular' | 'public'",
        'Name?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/company-entities/:id/follow-ups',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/customers',
    sValidator('param', type({ spaceId: 'string' })),
    sValidator('query', type({ 'CustomerNumber?': 'string', 'WithContractingPartner?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/customers/all',
    sValidator('param', type({ spaceId: 'string' })),
    sValidator('query', type({ 'CustomerNumber?': 'string', 'WithContractingPartner?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/documents',
    sValidator('param', type({ spaceId: 'string' })),
    sValidator('query', type({ 'FullText?': 'string', 'Range?': 'string', 'Class?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/documents/:documentId',
    sValidator('param', type({ spaceId: 'string', documentId: 'string' })),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/documents/:documentId/extend',
    sValidator('param', type({ documentId: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/documents/:documentId/extend',
    sValidator('param', type({ documentId: 'string', spaceId: 'string' })),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/documents/:documentId/folders',
    sValidator('param', type({ documentId: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/documents/:documentId/mailing',
    sValidator('param', type({ documentId: 'string', spaceId: 'string' })),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/documents/:documentId/mailingprice',
    sValidator('param', type({ documentId: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/documents/:documentId/versions',
    sValidator('param', type({ documentId: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/documents/:documentId/versions',
    sValidator('param', type({ documentId: 'string', spaceId: 'string' })),
    sValidator(
      'json',
      type({
        'Author?': 'string',
        'Code?': 'string',
        'Comment?': 'string',
        'Date?': 'string',
        'File?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
        'Title?': 'string',
      }),
    ),
    sValidator(
      'form',
      type({
        'Author?': 'string',
        'Code?': 'string',
        'Comment?': 'string',
        'Date?': 'string',
        'File?': 'File',
        'Title?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/documents/:documentId/versions/current',
    sValidator('param', type({ documentId: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/documents/:id/access',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/documents/:id/accounting',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/documents/:id/download',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/employees',
    sValidator('param', type({ spaceId: 'string' })),
    sValidator(
      'query',
      type({
        'SSNumber?': 'string',
        'EmployeeNumber?': 'string',
        'WithContractingPartner?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/employees/all',
    sValidator('param', type({ spaceId: 'string' })),
    sValidator(
      'query',
      type({
        'SSNumber?': 'string',
        'EmployeeNumber?': 'string',
        'WithContractingPartner?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/employers',
    sValidator('param', type({ spaceId: 'string' })),
    sValidator('query', type({ 'EmployeeNumber?': 'string', 'WithContractingPartner?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/employers/all',
    sValidator('param', type({ spaceId: 'string' })),
    sValidator('query', type({ 'EmployeeNumber?': 'string', 'WithContractingPartner?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/spaces/:spaceId/extend', sValidator('param', type({ spaceId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/spaces/:spaceId/extend',
    sValidator('param', type({ spaceId: 'string' })),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders',
    sValidator('param', type({ spaceId: 'string' })),
    sValidator(
      'query',
      type({
        'Name?': 'string',
        'Keywords?': 'string',
        'RootFolders?': "'all'",
        'Range?': 'string',
        'Class?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/all',
    sValidator('param', type({ spaceId: 'string' })),
    sValidator(
      'query',
      type({ 'Name?': 'string', 'Range?': 'string', 'Keywords?': 'string', 'Class?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/bank-statements/:documentId',
    sValidator('param', type({ spaceId: 'string', folderId: 'string', documentId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/bank-statements/:documentId',
    sValidator('param', type({ spaceId: 'string', folderId: 'string', documentId: 'string' })),
    sValidator(
      'json',
      type({ 'Balance?': 'number', 'Number?': 'number', 'StatementDate?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/contractual-documents/:documentId',
    sValidator('param', type({ spaceId: 'string', folderId: 'string', documentId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/contractual-documents/:documentId',
    sValidator('param', type({ spaceId: 'string', folderId: 'string', documentId: 'string' })),
    sValidator(
      'json',
      type({
        'Amount?': 'string',
        'Designation?': 'string',
        'Reference?': 'string',
        'StartDate?': 'string',
        'Type?':
          "'contract' | 'engagement-letter' | 'amendment' | 'purchase-order' | 'delivery-order' | 'quotation' | 'other'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/corporate-tax-declarations/:documentId',
    sValidator('param', type({ spaceId: 'string', folderId: 'string', documentId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/corporate-tax-declarations/:documentId',
    sValidator('param', type({ spaceId: 'string', folderId: 'string', documentId: 'string' })),
    sValidator(
      'json',
      type({
        'Amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'DeclarationDate?': 'string',
        'Order?':
          "'1st advance' | '2nd advance' | '3rd advance' | '4th advance' | 'regularization'",
        'Rate?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'TaxBase?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/expense-proofs/:documentId',
    sValidator('param', type({ spaceId: 'string', folderId: 'string', documentId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/expense-proofs/:documentId',
    sValidator('param', type({ spaceId: 'string', folderId: 'string', documentId: 'string' })),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/expense-reports/:documentId',
    sValidator('param', type({ spaceId: 'string', folderId: 'string', documentId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/expense-reports/:documentId',
    sValidator('param', type({ spaceId: 'string', folderId: 'string', documentId: 'string' })),
    sValidator(
      'json',
      type({
        'BeforeVAT?': 'number',
        'ExpenseDate?': 'string',
        'InclVAT?': 'number',
        'ProcessingDate?': 'string',
        'VAT?': 'number',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/invoices/:documentId',
    sValidator('param', type({ spaceId: 'string', folderId: 'string', documentId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/invoices/:documentId',
    sValidator('param', type({ spaceId: 'string', folderId: 'string', documentId: 'string' })),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:folderId/nominative-social-declarations/:documentId',
    sValidator('param', type({ spaceId: 'string', folderId: 'string', documentId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/other-taxes/:documentId',
    sValidator('param', type({ spaceId: 'string', folderId: 'string', documentId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/other-taxes/:documentId',
    sValidator('param', type({ spaceId: 'string', folderId: 'string', documentId: 'string' })),
    sValidator(
      'json',
      type({
        'Amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'DeclarationDate?': 'string',
        'Reference?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/payrolls/:documentId',
    sValidator('param', type({ spaceId: 'string', folderId: 'string', documentId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/payrolls/:documentId',
    sValidator('param', type({ spaceId: 'string', folderId: 'string', documentId: 'string' })),
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:folderId/payrolls/:documentId/refresh',
    sValidator('param', type({ spaceId: 'string', folderId: 'string', documentId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/payslips/:documentId',
    sValidator('param', type({ spaceId: 'string', folderId: 'string', documentId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/payslips/:documentId',
    sValidator('param', type({ spaceId: 'string', folderId: 'string', documentId: 'string' })),
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/social-contracts/:documentId',
    sValidator('param', type({ spaceId: 'string', folderId: 'string', documentId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/social-contracts/:documentId',
    sValidator('param', type({ spaceId: 'string', folderId: 'string', documentId: 'string' })),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/social-declarations/:documentId',
    sValidator('param', type({ spaceId: 'string', folderId: 'string', documentId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/social-declarations/:documentId',
    sValidator('param', type({ spaceId: 'string', folderId: 'string', documentId: 'string' })),
    sValidator(
      'json',
      type({
        'Amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'DeclarationDate?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/vat-declarations/:documentId',
    sValidator('param', type({ spaceId: 'string', folderId: 'string', documentId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/vat-declarations/:documentId',
    sValidator('param', type({ spaceId: 'string', folderId: 'string', documentId: 'string' })),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    sValidator(
      'json',
      type({
        'About?': 'string',
        'Home?': 'boolean',
        'Keywords?': 'string[]',
        'Level?': "'confidential' | 'regular' | 'public'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/accounting-year',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/accounting-year',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/accountings',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    sValidator(
      'query',
      type({
        'Date?': 'string',
        'FolderDate?': 'string',
        'Title?': 'string',
        'Workbook?': 'string',
        'Class?': 'string',
        'AccountedOn?': 'string',
        'WithFolders?': 'string',
        'Range?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/accountings-journal',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    sValidator(
      'query',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/bank',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/bank',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/bank',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/bank-statements',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    sValidator('query', type({ 'Date?': 'string', 'Number?': 'string', 'Range?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/bank-statements',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    sValidator(
      'json',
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
    sValidator(
      'form',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/collective-decision',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/common-folders',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    sValidator('query', type({ 'Name?': 'string', 'Keywords?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/common-folders',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/common-folders/all',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    sValidator('query', type({ 'Name?': 'string', 'Keywords?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/contracting-partner',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/contracting-partner/space',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/contractual-documents',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    sValidator(
      'query',
      type({
        'Date?': 'string',
        'FolderDate?': 'string',
        'Type?':
          "'contract' | 'engagement-letter' | 'amendment' | 'purchase-order' | 'delivery-order' | 'quotation' | 'other'",
        'Range?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/contractual-documents',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    sValidator(
      'json',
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
    sValidator(
      'form',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/contractual-relationship',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/coporate-tax-declarations',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    sValidator('query', type({ 'Date?': 'string', 'Range?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/coporate-tax-declarations',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    sValidator(
      'json',
      type(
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
    ),
    sValidator(
      'form',
      type({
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
        'Order?':
          "'1st advance' | '2nd advance' | '3rd advance' | '4th advance' | 'regularization'",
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/customer',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/customer',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/customer',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/deliveries-journal',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    sValidator(
      'query',
      type({
        'DeliveryDate?': 'string',
        'AccountingDate?': 'string',
        'Number?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Class?': 'string',
        'TargetFolderName?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/documents',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    sValidator(
      'query',
      type({
        'Date?': 'string',
        'Title?': 'string',
        'FolderDate?': 'string',
        'Class?': 'string',
        'Range?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/documents',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    sValidator(
      'json',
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
    sValidator(
      'form',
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/documents/:documentId/detach',
    sValidator('param', type({ id: 'string', spaceId: 'string', documentId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/employee',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/employee',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/employee',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/expense-proofs',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    sValidator(
      'query',
      type({
        'Date?': 'string',
        'FolderDate?': 'string',
        'Status?': "'R' | 'W' | 'V'",
        'NoExpenseReport?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'Range?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/expense-proofs',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    sValidator(
      'json',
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
    sValidator(
      'form',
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/expense-reports',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    sValidator(
      'query',
      type({
        'Date?': 'string',
        'FolderDate?': 'string',
        'WithExtend?': "'true' | 'false'",
        'Range?': 'string',
        'ProcessingDate?': 'string',
        'ExpenseDate?': 'unknown',
        'SortOrder?': "'asc' | 'desc'",
        'SortName?': "'ExpenseDate' | 'InclVAT' | 'Title'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/expense-reports',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    sValidator(
      'json',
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
    sValidator(
      'form',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/expense-reports/:expenseReportId/expense-proofs',
    sValidator('param', type({ id: 'string', spaceId: 'string', expenseReportId: 'string' })),
    sValidator(
      'query',
      type({ 'Date?': 'string', 'Status?': "'R' | 'W' | 'V'", 'FolderDate?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/insurance',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/insurance',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/insurance',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/invoices',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    sValidator(
      'query',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/invoices',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    sValidator(
      'json',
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
    sValidator(
      'form',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/legal-entity',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/loan',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/loan',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/loan',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/messages',
    sValidator('param', type({ spaceId: 'string', id: 'string' })),
    sValidator('query', type({ 'Text?': 'string', 'Range?': 'string', 'MessageDate?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/messages',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    sValidator(
      'json',
      type({
        'Level?': "'confidential' | 'regular'",
        'MessageDate?': 'string',
        'Notify?': type({ 'How?': "'std' | 'mail' | 'sms'", 'MemberIds?': 'string[]' }),
        'Text?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/messages/:messageId',
    sValidator('param', type({ id: 'string', spaceId: 'string', messageId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/messages/:messageId',
    sValidator('param', type({ id: 'string', spaceId: 'string', messageId: 'string' })),
    sValidator(
      'json',
      type({
        'Level?': "'confidential' | 'regular'",
        'MessageDate?': 'string',
        'Notify?': type({ 'How?': "'std' | 'mail' | 'sms'", 'MemberIds?': 'string[]' }),
        'Text?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/nominative-social-declarations',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    sValidator('query', type({ 'Date?': 'string', 'Range?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/other-taxes',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    sValidator('query', type({ 'Date?': 'string', 'Range?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/other-taxes',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    sValidator(
      'json',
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
    sValidator(
      'form',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/passwords',
    sValidator('param', type({ spaceId: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/passwords',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    sValidator(
      'json',
      type({
        'Comment?': 'string',
        'Designation?': 'string',
        'Ident?': 'string',
        'Link?': 'string',
        'Password?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/passwords/:passwordId',
    sValidator('param', type({ id: 'string', spaceId: 'string', passwordId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/passwords/:passwordId',
    sValidator('param', type({ id: 'string', spaceId: 'string', passwordId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/passwords/:passwordId',
    sValidator('param', type({ id: 'string', spaceId: 'string', passwordId: 'string' })),
    sValidator(
      'json',
      type({
        'Comment?': 'string',
        'Designation?': 'string',
        'Ident?': 'string',
        'Link?': 'string',
        'Password?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/payrolls',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    sValidator(
      'query',
      type({ 'Date?': 'string', 'Begin?': 'string', 'End?': 'string', 'Range?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/payrolls',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    sValidator(
      'json',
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
    sValidator(
      'form',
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/payrolls/:payrollId/nominative-social-declaration',
    sValidator('param', type({ id: 'string', spaceId: 'string', payrollId: 'string' })),
    sValidator(
      'json',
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
    sValidator(
      'form',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/payrolls/:payrollId/nominative-social-declaration',
    sValidator('param', type({ id: 'string', spaceId: 'string', payrollId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/payslips',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    sValidator('query', type({ 'Date?': 'string', 'Range?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/payslips',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    sValidator(
      'json',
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
    ),
    sValidator(
      'form',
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/portfolio/:portfolioId',
    sValidator('param', type({ id: 'string', spaceId: 'string', portfolioId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/professional-vehicle',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/professional-vehicle',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/provider',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/provider',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/provider',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/required-documents',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/required-documents/:requireddocumentid',
    sValidator('param', type({ id: 'string', spaceId: 'string', requireddocumentid: 'string' })),
    sValidator(
      'json',
      type({ 'File?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }) }),
    ),
    sValidator('form', type({ 'File?': 'File', 'Name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/required-documents/:requireddocumentid',
    sValidator('param', type({ id: 'string', spaceId: 'string', requireddocumentid: 'string' })),
    sValidator('json', type({ 'Status?': "'waiting' | 'ended' | 'validated'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/required-documents/:requireddocumentid/documents/:documentId',
    sValidator(
      'param',
      type({ id: 'string', spaceId: 'string', requireddocumentid: 'string', documentId: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/sections',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/social-contracts',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    sValidator('query', type({ 'Date?': 'string', 'Range?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/social-contracts',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    sValidator(
      'json',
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
    sValidator(
      'form',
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
        'WageDevelopments?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/social-declarations',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    sValidator('query', type({ 'Date?': 'string', 'Range?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/social-declarations',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    sValidator(
      'json',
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
    sValidator(
      'form',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/social-regimes',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/social-regimes',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/social-regimes',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/sum-invoices',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    sValidator(
      'query',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/tax-contract',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/tax-contract',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/vat-declarations',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    sValidator('query', type({ 'Date?': 'string', 'Range?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/vat-declarations',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    sValidator(
      'json',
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
    sValidator(
      'form',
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/:documentClass',
    sValidator('param', type({ id: 'string', spaceId: 'string', documentClass: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/:documentClass',
    sValidator('param', type({ id: 'string', spaceId: 'string', documentClass: 'string' })),
    sValidator(
      'json',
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
    sValidator(
      'form',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/:documentClass',
    sValidator('param', type({ spaceId: 'string', id: 'string', documentClass: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/banks',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/legal-entities/:id/banks',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/banks/all',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/contracts',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/contractual-relationships',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/contractual-relationships/all',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/customers',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/legal-entities/:id/customers',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/customers/all',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/insurances',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/legal-entities/:id/insurances',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/insurances/all',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/loans',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/legal-entities/:id/loans',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/loans/all',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/providers',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/legal-entities/:id/providers',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/providers/all',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/social-regimes',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/legal-entities/:id/social-regimes',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/social-regimes/all',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/spaces/:spaceId/loans', sValidator('param', type({ spaceId: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/spaces/:spaceId/loans/all', sValidator('param', type({ spaceId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/spaces/:spaceId/persons/:id/call-for-document',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    sValidator('json', CallForDocumentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/persons/:id/call-for-document',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    sValidator('json', ModifyCollectSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/persons/:id/employees',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/persons/:id/employees',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/persons/:id/employees/all',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/persons/:id/exchange',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/persons/:id/follow-ups',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/persons/:id/guest-in-space',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    sValidator('json', GuestInSpaceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/persons/:id/guest-in-space',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/persons/:id/guest-in-space',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    sValidator('json', ModifyInvitationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/persons/:id/invitation',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/persons/:id/invitation',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/persons/:id/invitation',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/persons/:id/invitation',
    sValidator('param', type({ id: 'string', spaceId: 'string' })),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/persons/:id/invitation/:invitationId/send',
    sValidator('param', type({ id: 'string', invitationId: 'string', spaceId: 'string' })),
    sValidator(
      'json',
      type({
        'Contact?': 'string',
        'Message?': 'string',
        'Signature?': 'string',
        'Subject?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/persons/:memberId/folders/:id',
    sValidator('param', type({ id: 'string', spaceId: 'string', memberId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/persons/:memberId/folders/:id',
    sValidator('param', type({ id: 'string', spaceId: 'string', memberId: 'string' })),
    sValidator(
      'json',
      type(type({ 'Right?': "'write' | 'read' | 'none'" })).and(
        type({
          'About?': 'string',
          'Home?': 'boolean',
          'Keywords?': 'string[]',
          'Level?': "'confidential' | 'regular' | 'public'",
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/providers',
    sValidator('param', type({ spaceId: 'string' })),
    sValidator('query', type({ 'WithContractingPartner?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/providers/all',
    sValidator('param', type({ spaceId: 'string' })),
    sValidator('query', type({ 'WithContractingPartner?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/search',
    sValidator('param', type({ spaceId: 'string' })),
    sValidator(
      'query',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/social-regimes',
    sValidator('param', type({ spaceId: 'string' })),
    sValidator('query', type({ 'WithContractingPartner?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/social-regimes/all',
    sValidator('param', type({ spaceId: 'string' })),
    sValidator('query', type({ 'WithContractingPartner?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/spaces-invoicings',
    sValidator('param', type({ spaceId: 'string' })),
    sValidator('query', type({ 'Date?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
