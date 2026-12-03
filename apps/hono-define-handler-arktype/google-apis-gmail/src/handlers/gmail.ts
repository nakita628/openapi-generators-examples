import { Hono } from 'hono'
import {
  getGmailV1UsersUserIdDraftsHandler,
  postGmailV1UsersUserIdDraftsHandler,
  postGmailV1UsersUserIdDraftsSendHandler,
  getGmailV1UsersUserIdDraftsIdHandler,
  putGmailV1UsersUserIdDraftsIdHandler,
  deleteGmailV1UsersUserIdDraftsIdHandler,
  getGmailV1UsersUserIdHistoryHandler,
  getGmailV1UsersUserIdLabelsHandler,
  postGmailV1UsersUserIdLabelsHandler,
  getGmailV1UsersUserIdLabelsIdHandler,
  putGmailV1UsersUserIdLabelsIdHandler,
  deleteGmailV1UsersUserIdLabelsIdHandler,
  patchGmailV1UsersUserIdLabelsIdHandler,
  getGmailV1UsersUserIdMessagesHandler,
  postGmailV1UsersUserIdMessagesHandler,
  postGmailV1UsersUserIdMessagesBatchDeleteHandler,
  postGmailV1UsersUserIdMessagesBatchModifyHandler,
  postGmailV1UsersUserIdMessagesImportHandler,
  postGmailV1UsersUserIdMessagesSendHandler,
  getGmailV1UsersUserIdMessagesIdHandler,
  deleteGmailV1UsersUserIdMessagesIdHandler,
  postGmailV1UsersUserIdMessagesIdModifyHandler,
  postGmailV1UsersUserIdMessagesIdTrashHandler,
  postGmailV1UsersUserIdMessagesIdUntrashHandler,
  getGmailV1UsersUserIdMessagesMessageIdAttachmentsIdHandler,
  getGmailV1UsersUserIdProfileHandler,
  getGmailV1UsersUserIdSettingsAutoForwardingHandler,
  putGmailV1UsersUserIdSettingsAutoForwardingHandler,
  getGmailV1UsersUserIdSettingsCseIdentitiesHandler,
  postGmailV1UsersUserIdSettingsCseIdentitiesHandler,
  getGmailV1UsersUserIdSettingsCseIdentitiesCseEmailAddressHandler,
  deleteGmailV1UsersUserIdSettingsCseIdentitiesCseEmailAddressHandler,
  patchGmailV1UsersUserIdSettingsCseIdentitiesEmailAddressHandler,
  getGmailV1UsersUserIdSettingsCseKeypairsHandler,
  postGmailV1UsersUserIdSettingsCseKeypairsHandler,
  getGmailV1UsersUserIdSettingsCseKeypairsKeyPairIdHandler,
  postGmailV1UsersUserIdSettingsCseKeypairsKeyPairIdDisableHandler,
  postGmailV1UsersUserIdSettingsCseKeypairsKeyPairIdEnableHandler,
  postGmailV1UsersUserIdSettingsCseKeypairsKeyPairIdObliterateHandler,
  getGmailV1UsersUserIdSettingsDelegatesHandler,
  postGmailV1UsersUserIdSettingsDelegatesHandler,
  getGmailV1UsersUserIdSettingsDelegatesDelegateEmailHandler,
  deleteGmailV1UsersUserIdSettingsDelegatesDelegateEmailHandler,
  getGmailV1UsersUserIdSettingsFiltersHandler,
  postGmailV1UsersUserIdSettingsFiltersHandler,
  getGmailV1UsersUserIdSettingsFiltersIdHandler,
  deleteGmailV1UsersUserIdSettingsFiltersIdHandler,
  getGmailV1UsersUserIdSettingsForwardingAddressesHandler,
  postGmailV1UsersUserIdSettingsForwardingAddressesHandler,
  getGmailV1UsersUserIdSettingsForwardingAddressesForwardingEmailHandler,
  deleteGmailV1UsersUserIdSettingsForwardingAddressesForwardingEmailHandler,
  getGmailV1UsersUserIdSettingsImapHandler,
  putGmailV1UsersUserIdSettingsImapHandler,
  getGmailV1UsersUserIdSettingsLanguageHandler,
  putGmailV1UsersUserIdSettingsLanguageHandler,
  getGmailV1UsersUserIdSettingsPopHandler,
  putGmailV1UsersUserIdSettingsPopHandler,
  getGmailV1UsersUserIdSettingsSendAsHandler,
  postGmailV1UsersUserIdSettingsSendAsHandler,
  getGmailV1UsersUserIdSettingsSendAsSendAsEmailHandler,
  putGmailV1UsersUserIdSettingsSendAsSendAsEmailHandler,
  deleteGmailV1UsersUserIdSettingsSendAsSendAsEmailHandler,
  patchGmailV1UsersUserIdSettingsSendAsSendAsEmailHandler,
  getGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoHandler,
  postGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoHandler,
  getGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoIdHandler,
  deleteGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoIdHandler,
  postGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoIdSetDefaultHandler,
  postGmailV1UsersUserIdSettingsSendAsSendAsEmailVerifyHandler,
  getGmailV1UsersUserIdSettingsVacationHandler,
  putGmailV1UsersUserIdSettingsVacationHandler,
  postGmailV1UsersUserIdStopHandler,
  getGmailV1UsersUserIdThreadsHandler,
  getGmailV1UsersUserIdThreadsIdHandler,
  deleteGmailV1UsersUserIdThreadsIdHandler,
  postGmailV1UsersUserIdThreadsIdModifyHandler,
  postGmailV1UsersUserIdThreadsIdTrashHandler,
  postGmailV1UsersUserIdThreadsIdUntrashHandler,
  postGmailV1UsersUserIdWatchHandler,
} from '../routes'

export const gmailHandler = new Hono()
  .get(
    '/gmail/v1/users/:userId/drafts',
    getGmailV1UsersUserIdDraftsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/gmail/v1/users/:userId/drafts',
    postGmailV1UsersUserIdDraftsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/gmail/v1/users/:userId/drafts/send',
    postGmailV1UsersUserIdDraftsSendHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gmail/v1/users/:userId/drafts/:id',
    getGmailV1UsersUserIdDraftsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/gmail/v1/users/:userId/drafts/:id',
    putGmailV1UsersUserIdDraftsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/gmail/v1/users/:userId/drafts/:id',
    deleteGmailV1UsersUserIdDraftsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gmail/v1/users/:userId/history',
    getGmailV1UsersUserIdHistoryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gmail/v1/users/:userId/labels',
    getGmailV1UsersUserIdLabelsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/gmail/v1/users/:userId/labels',
    postGmailV1UsersUserIdLabelsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gmail/v1/users/:userId/labels/:id',
    getGmailV1UsersUserIdLabelsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/gmail/v1/users/:userId/labels/:id',
    putGmailV1UsersUserIdLabelsIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/gmail/v1/users/:userId/labels/:id',
    deleteGmailV1UsersUserIdLabelsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/gmail/v1/users/:userId/labels/:id',
    patchGmailV1UsersUserIdLabelsIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gmail/v1/users/:userId/messages',
    getGmailV1UsersUserIdMessagesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/gmail/v1/users/:userId/messages',
    postGmailV1UsersUserIdMessagesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/gmail/v1/users/:userId/messages/batchDelete',
    postGmailV1UsersUserIdMessagesBatchDeleteHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/gmail/v1/users/:userId/messages/batchModify',
    postGmailV1UsersUserIdMessagesBatchModifyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/gmail/v1/users/:userId/messages/import',
    postGmailV1UsersUserIdMessagesImportHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/gmail/v1/users/:userId/messages/send',
    postGmailV1UsersUserIdMessagesSendHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gmail/v1/users/:userId/messages/:id',
    getGmailV1UsersUserIdMessagesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/gmail/v1/users/:userId/messages/:id',
    deleteGmailV1UsersUserIdMessagesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/gmail/v1/users/:userId/messages/:id/modify',
    postGmailV1UsersUserIdMessagesIdModifyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/gmail/v1/users/:userId/messages/:id/trash',
    postGmailV1UsersUserIdMessagesIdTrashHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/gmail/v1/users/:userId/messages/:id/untrash',
    postGmailV1UsersUserIdMessagesIdUntrashHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gmail/v1/users/:userId/messages/:messageId/attachments/:id',
    getGmailV1UsersUserIdMessagesMessageIdAttachmentsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gmail/v1/users/:userId/profile',
    getGmailV1UsersUserIdProfileHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gmail/v1/users/:userId/settings/autoForwarding',
    getGmailV1UsersUserIdSettingsAutoForwardingHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/gmail/v1/users/:userId/settings/autoForwarding',
    putGmailV1UsersUserIdSettingsAutoForwardingHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gmail/v1/users/:userId/settings/cse/identities',
    getGmailV1UsersUserIdSettingsCseIdentitiesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/gmail/v1/users/:userId/settings/cse/identities',
    postGmailV1UsersUserIdSettingsCseIdentitiesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gmail/v1/users/:userId/settings/cse/identities/:cseEmailAddress',
    getGmailV1UsersUserIdSettingsCseIdentitiesCseEmailAddressHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/gmail/v1/users/:userId/settings/cse/identities/:cseEmailAddress',
    deleteGmailV1UsersUserIdSettingsCseIdentitiesCseEmailAddressHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/gmail/v1/users/:userId/settings/cse/identities/:emailAddress',
    patchGmailV1UsersUserIdSettingsCseIdentitiesEmailAddressHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/gmail/v1/users/:userId/settings/cse/keypairs',
    getGmailV1UsersUserIdSettingsCseKeypairsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/gmail/v1/users/:userId/settings/cse/keypairs',
    postGmailV1UsersUserIdSettingsCseKeypairsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gmail/v1/users/:userId/settings/cse/keypairs/:keyPairId',
    getGmailV1UsersUserIdSettingsCseKeypairsKeyPairIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/gmail/v1/users/:userId/settings/cse/keypairs/:keyPairId:disable',
    postGmailV1UsersUserIdSettingsCseKeypairsKeyPairIdDisableHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/gmail/v1/users/:userId/settings/cse/keypairs/:keyPairId:enable',
    postGmailV1UsersUserIdSettingsCseKeypairsKeyPairIdEnableHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/gmail/v1/users/:userId/settings/cse/keypairs/:keyPairId:obliterate',
    postGmailV1UsersUserIdSettingsCseKeypairsKeyPairIdObliterateHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/gmail/v1/users/:userId/settings/delegates',
    getGmailV1UsersUserIdSettingsDelegatesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/gmail/v1/users/:userId/settings/delegates',
    postGmailV1UsersUserIdSettingsDelegatesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gmail/v1/users/:userId/settings/delegates/:delegateEmail',
    getGmailV1UsersUserIdSettingsDelegatesDelegateEmailHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/gmail/v1/users/:userId/settings/delegates/:delegateEmail',
    deleteGmailV1UsersUserIdSettingsDelegatesDelegateEmailHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/gmail/v1/users/:userId/settings/filters',
    getGmailV1UsersUserIdSettingsFiltersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/gmail/v1/users/:userId/settings/filters',
    postGmailV1UsersUserIdSettingsFiltersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gmail/v1/users/:userId/settings/filters/:id',
    getGmailV1UsersUserIdSettingsFiltersIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/gmail/v1/users/:userId/settings/filters/:id',
    deleteGmailV1UsersUserIdSettingsFiltersIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gmail/v1/users/:userId/settings/forwardingAddresses',
    getGmailV1UsersUserIdSettingsForwardingAddressesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/gmail/v1/users/:userId/settings/forwardingAddresses',
    postGmailV1UsersUserIdSettingsForwardingAddressesHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/gmail/v1/users/:userId/settings/forwardingAddresses/:forwardingEmail',
    getGmailV1UsersUserIdSettingsForwardingAddressesForwardingEmailHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/gmail/v1/users/:userId/settings/forwardingAddresses/:forwardingEmail',
    deleteGmailV1UsersUserIdSettingsForwardingAddressesForwardingEmailHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/gmail/v1/users/:userId/settings/imap',
    getGmailV1UsersUserIdSettingsImapHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/gmail/v1/users/:userId/settings/imap',
    putGmailV1UsersUserIdSettingsImapHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gmail/v1/users/:userId/settings/language',
    getGmailV1UsersUserIdSettingsLanguageHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/gmail/v1/users/:userId/settings/language',
    putGmailV1UsersUserIdSettingsLanguageHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gmail/v1/users/:userId/settings/pop',
    getGmailV1UsersUserIdSettingsPopHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/gmail/v1/users/:userId/settings/pop',
    putGmailV1UsersUserIdSettingsPopHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gmail/v1/users/:userId/settings/sendAs',
    getGmailV1UsersUserIdSettingsSendAsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/gmail/v1/users/:userId/settings/sendAs',
    postGmailV1UsersUserIdSettingsSendAsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gmail/v1/users/:userId/settings/sendAs/:sendAsEmail',
    getGmailV1UsersUserIdSettingsSendAsSendAsEmailHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/gmail/v1/users/:userId/settings/sendAs/:sendAsEmail',
    putGmailV1UsersUserIdSettingsSendAsSendAsEmailHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/gmail/v1/users/:userId/settings/sendAs/:sendAsEmail',
    deleteGmailV1UsersUserIdSettingsSendAsSendAsEmailHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/gmail/v1/users/:userId/settings/sendAs/:sendAsEmail',
    patchGmailV1UsersUserIdSettingsSendAsSendAsEmailHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/gmail/v1/users/:userId/settings/sendAs/:sendAsEmail/smimeInfo',
    getGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/gmail/v1/users/:userId/settings/sendAs/:sendAsEmail/smimeInfo',
    postGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/gmail/v1/users/:userId/settings/sendAs/:sendAsEmail/smimeInfo/:id',
    getGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/gmail/v1/users/:userId/settings/sendAs/:sendAsEmail/smimeInfo/:id',
    deleteGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/gmail/v1/users/:userId/settings/sendAs/:sendAsEmail/smimeInfo/:id/setDefault',
    postGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoIdSetDefaultHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/gmail/v1/users/:userId/settings/sendAs/:sendAsEmail/verify',
    postGmailV1UsersUserIdSettingsSendAsSendAsEmailVerifyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gmail/v1/users/:userId/settings/vacation',
    getGmailV1UsersUserIdSettingsVacationHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/gmail/v1/users/:userId/settings/vacation',
    putGmailV1UsersUserIdSettingsVacationHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/gmail/v1/users/:userId/stop',
    postGmailV1UsersUserIdStopHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gmail/v1/users/:userId/threads',
    getGmailV1UsersUserIdThreadsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gmail/v1/users/:userId/threads/:id',
    getGmailV1UsersUserIdThreadsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/gmail/v1/users/:userId/threads/:id',
    deleteGmailV1UsersUserIdThreadsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/gmail/v1/users/:userId/threads/:id/modify',
    postGmailV1UsersUserIdThreadsIdModifyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/gmail/v1/users/:userId/threads/:id/trash',
    postGmailV1UsersUserIdThreadsIdTrashHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/gmail/v1/users/:userId/threads/:id/untrash',
    postGmailV1UsersUserIdThreadsIdUntrashHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/gmail/v1/users/:userId/watch',
    postGmailV1UsersUserIdWatchHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
