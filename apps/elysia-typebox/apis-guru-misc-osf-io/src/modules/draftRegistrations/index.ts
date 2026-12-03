import { Elysia, t } from 'elysia'
import { DraftRegistrationsModel } from './model'

export const draftRegistrations = new Elysia()
  .get('/draft_registrations', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Draft Registrations'],
      summary: 'Retrieve a list of Draft Registrations',
      description:
        'Retrieve a list of all currently available Draft Registrations for that user.\n#### Permissions\nOnly Draft Registration contributors may view draft registrations.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested draft registration, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'draft_registrations_read',
    },
  })
  .post('/draft_registrations', ({ body }) => { throw new Error('Not implemented') }, {
    body: DraftRegistrationsModel.draft_registrations_createBody,
    response: { 201: t.Void() },
    detail: {
      tags: ['Draft Registrations'],
      summary: 'Create a Draft Registration',
      description:
        "This creates a Draft Registration that can be used to edit and register research.\nDraft Registrations contain Registration questions that will become part of the Registration. A Registration is a frozen version of the project that can never be deleted, but can be withdrawn and have it's metadata edited.\nA Draft Registration created by this endpoint will not have a Project linked with it by default, but if the user includes a `branched_from` attribute in their Draft Registration creation payload with the value of the `branched_from` being guid of a Project they have permissions for the Draft Registration will be linked to the Project. If you linked your Draft Registration on a Project, your original Project remains editable and will now have the Draft Registration linked to it. \n#### Permissions\nAny user can create a Draft Registration. If the `branched_from` attribute is provided, then the user must be an ADMIN contributor on the Project being registered.\n#### Required\nRequired fields for creating a Draft Registration include:\n\n&nbsp;&nbsp;&nbsp;&nbsp;`schema_id`\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the created Draft Registration, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.",
      operationId: 'draft_registrations_create',
    },
  })
  .get('/draft_registrations/:draft_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DraftRegistrationsModel.getDraft_registrationsByDraft_idParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Draft Registrations'],
      summary: 'Retrieve a Draft Registration',
      description:
        "Retrieve the details of a given Draft Registration\nDraft Registrations contain Registration questions that will become part of the Registration. A Registration is a frozen version of the project that can never be deleted, but can be withdrawn and have it's metadata edited.\n\nIf you based your Draft Registration on a Project, your original Project remains editable but will now have the Draft Registration linked to it.\n#### Permissions\nOnly draft registration contributors may view draft registrations.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested draft registration, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.",
      operationId: 'getDraft_registrationsByDraft_id',
    },
  })
  .delete('/draft_registrations/:draft_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DraftRegistrationsModel.deleteDraft_registrationsByDraft_idParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Draft Registrations'],
      summary: 'Delete a draft registration',
      description:
        'Permanently deletes a draft registration. A draft that has already been registered cannot be deleted.\n#### Permissions\nOnly draft registration contributors with ADMIN permissions may delete draft registrations\n#### Returns\nIf the request is successful, no content is returned.\nIf the request is unsuccessful, a JSON object with an `errors` key containing information about the failure will be returned. Refer to the [list of error codes]() to understand why this request may have failed.',
      operationId: 'deleteDraft_registrationsByDraft_id',
    },
  })
  .patch('/draft_registrations/:draft_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DraftRegistrationsModel.patchDraft_registrationsByDraft_idParams,
    body: DraftRegistrationsModel.patchDraft_registrationsByDraft_idBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Draft Registrations'],
      summary: 'Update a Draft Registration',
      description:
        "Updates a Draft Registration by setting the values of the attributes specified in the request body. Any unspecified attributes will be left unchanged. Note this will not register or change the machine state of a Draft Registration, it can only edit the Draft Registration's attributes prior to its registration.\n#### Permissions\nOnly draft registration contributors may view draft registrations and only draft registration contributors with WRITE or ADMIN permissions may update draft registrations.\n#### Returns\nReturns a JSON object with a `data` key containing the new representation of the updated draft registration, if the request is successful.\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.",
      operationId: 'patchDraft_registrationsByDraft_id',
    },
  })
  .get('/draft_registrations/:draft_id/contributors', ({ params }) => { throw new Error('Not implemented') }, {
    params: DraftRegistrationsModel.draft_registration_contributors_listParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Draft Registrations'],
      summary: 'Retreive a list Contributors from a Draft Registration',
      description:
        'Retrieves the details of all given Contributors for a Draft Registration.\nContributors are users who can make changes to the Draft Registration.\nContributors are categorized as either "bibliographic" or "non-bibliographic". From a permissions standpoint, both are the same, but bibliographic contributors are included in citations and are listed on the project overview page on the OSF, while non-bibliographic contributors are not.',
      operationId: 'draft_registration_contributors_list',
    },
  })
  .post('/draft_registrations/:draft_id/contributors', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DraftRegistrationsModel.draft_registration_contributors_createParams,
    body: DraftRegistrationsModel.draft_registration_contributors_createBody,
    response: { 201: t.Void() },
    detail: {
      tags: ['Draft Registrations'],
      summary: 'Add a contributor to a Draft Registration',
      description:
        'Adds a contributor to a Draft Registration, contributors can view, edit, register or delete a Draft Registration depending on their permissions.\nContributors are categorized as either "bibliographic" or "non-bibliographic" contributors. From a permissions standpoint, both are the same, but bibliographic contributors are included in citations and are listed on the project overview page on the OSF, while non-bibliographic contributors are not.\n#### Permissions\nOnly project administrators can add contributors to a Draft Registration.\n#### Required\nA relationship object with a `data` key, containing the `users` type and valid user ID is required.\nAll attributes describing the relationship between the node and the user are optional.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the new contributor, if the request is successful.\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'draft_registration_contributors_create',
    },
  })
  .get('/draft_registrations/:draft_id/contributors/:user_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DraftRegistrationsModel.getDraft_registrationsByDraft_idContributorsByUser_idParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Draft Registrations'],
      summary: 'Retreive a Contributor from a Draft Registration',
      description:
        'Retrieves the details of a given contributor.\n\nContributors are users who can view or edit to the Draft Registrations.\n\nContributors are categorized as either "bibliographic" or "non-bibliographic". From a permissions standpoint, both are the same, but bibliographic contributors are included in citations and are listed on the project overview page on the OSF, while non-bibliographic contributors are not.',
      operationId: 'getDraft_registrationsByDraft_idContributorsByUser_id',
    },
  })
  .get('/draft_registrations/:draft_id/institutions', ({ params }) => { throw new Error('Not implemented') }, {
    params: DraftRegistrationsModel.getDraft_registrationsByDraft_idInstitutionsParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Draft Registrations'],
      summary: 'Retrieve Institutions afilliated with a Draft Registration',
      description:
        'Once a properly authenticated user has marked their registration as affiliated with an institution, that institution and any others added will appear in this list.',
      operationId: 'getDraft_registrationsByDraft_idInstitutions',
    },
  })
  .get('/draft_registrations/:draft_id/subjects', ({ params }) => { throw new Error('Not implemented') }, {
    params: DraftRegistrationsModel.nodes_draft_registrations_subjectsParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Draft Registrations'],
      summary: 'Retrieve Subjects associated with a Draft Registration',
      description:
        'This retrieves a list of subjects associated with a Draft Registration. Subjects are formatted here in a flat paginated list, but are hierarchical and nested by specificity of subject matter.',
      operationId: 'nodes_draft_registrations_subjects',
    },
  })
