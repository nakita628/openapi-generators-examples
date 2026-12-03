import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getAccessRequestsApproveKey() {
  return ['accessRequests.approve'] as const
}

export function getAccessRequestsCreateKey() {
  return ['accessRequests.create'] as const
}

export function getAccessRequestsDismissKey() {
  return ['accessRequests.dismiss'] as const
}

export function getAccessRequestsInfoKey() {
  return ['accessRequests.info'] as const
}

export function getApiKeysCreateKey() {
  return ['apiKeys.create'] as const
}

export function getApiKeysDeleteKey() {
  return ['apiKeys.delete'] as const
}

export function getApiKeysListKey() {
  return ['apiKeys.list'] as const
}

export function getAttachmentsCreateKey() {
  return ['attachments.create'] as const
}

export function getAttachmentsCreateFromUrlKey() {
  return ['attachments.createFromUrl'] as const
}

export function getAttachmentsDeleteKey() {
  return ['attachments.delete'] as const
}

export function getAttachmentsListKey() {
  return ['attachments.list'] as const
}

export function getAttachmentsRedirectKey() {
  return ['attachments.redirect'] as const
}

export function getAuthConfigKey() {
  return ['auth.config'] as const
}

export function getAuthDeleteKey() {
  return ['auth.delete'] as const
}

export function getAuthInfoKey() {
  return ['auth.info'] as const
}

export function getCollectionsAddGroupKey() {
  return ['collections.add_group'] as const
}

export function getCollectionsAddUserKey() {
  return ['collections.add_user'] as const
}

export function getCollectionsArchiveKey() {
  return ['collections.archive'] as const
}

export function getCollectionsCreateKey() {
  return ['collections.create'] as const
}

export function getCollectionsDeleteKey() {
  return ['collections.delete'] as const
}

export function getCollectionsDocumentsKey() {
  return ['collections.documents'] as const
}

export function getCollectionsDuplicateKey() {
  return ['collections.duplicate'] as const
}

export function getCollectionsExportKey() {
  return ['collections.export'] as const
}

export function getCollectionsExportAllKey() {
  return ['collections.export_all'] as const
}

export function getCollectionsGroupMembershipsKey() {
  return ['collections.group_memberships'] as const
}

export function getCollectionsImportKey() {
  return ['collections.import'] as const
}

export function getCollectionsInfoKey() {
  return ['collections.info'] as const
}

export function getCollectionsListKey() {
  return ['collections.list'] as const
}

export function getCollectionsMembershipsKey() {
  return ['collections.memberships'] as const
}

export function getCollectionsMoveKey() {
  return ['collections.move'] as const
}

export function getCollectionsRemoveGroupKey() {
  return ['collections.remove_group'] as const
}

export function getCollectionsRemoveUserKey() {
  return ['collections.remove_user'] as const
}

export function getCollectionsRestoreKey() {
  return ['collections.restore'] as const
}

export function getCollectionsUpdateKey() {
  return ['collections.update'] as const
}

export function getCommentsAddReactionKey() {
  return ['comments.add_reaction'] as const
}

export function getCommentsCreateKey() {
  return ['comments.create'] as const
}

export function getCommentsDeleteKey() {
  return ['comments.delete'] as const
}

export function getCommentsInfoKey() {
  return ['comments.info'] as const
}

export function getCommentsListKey() {
  return ['comments.list'] as const
}

export function getCommentsRemoveReactionKey() {
  return ['comments.remove_reaction'] as const
}

export function getCommentsResolveKey() {
  return ['comments.resolve'] as const
}

export function getCommentsUnresolveKey() {
  return ['comments.unresolve'] as const
}

export function getCommentsUpdateKey() {
  return ['comments.update'] as const
}

export function getDataAttributesCreateKey() {
  return ['dataAttributes.create'] as const
}

export function getDataAttributesDeleteKey() {
  return ['dataAttributes.delete'] as const
}

export function getDataAttributesInfoKey() {
  return ['dataAttributes.info'] as const
}

export function getDataAttributesListKey() {
  return ['dataAttributes.list'] as const
}

export function getDataAttributesUpdateKey() {
  return ['dataAttributes.update'] as const
}

export function getDocumentsAddGroupKey() {
  return ['documents.add_group'] as const
}

export function getDocumentsAddUserKey() {
  return ['documents.add_user'] as const
}

export function getDocumentsAnswerQuestionKey() {
  return ['documents.answerQuestion'] as const
}

export function getDocumentsArchiveKey() {
  return ['documents.archive'] as const
}

export function getDocumentsArchivedKey() {
  return ['documents.archived'] as const
}

export function getDocumentsCreateKey() {
  return ['documents.create'] as const
}

export function getDocumentsDeleteKey() {
  return ['documents.delete'] as const
}

export function getDocumentsDeletedKey() {
  return ['documents.deleted'] as const
}

export function getDocumentsDocumentsKey() {
  return ['documents.documents'] as const
}

export function getDocumentsDraftsKey() {
  return ['documents.drafts'] as const
}

export function getDocumentsDuplicateKey() {
  return ['documents.duplicate'] as const
}

export function getDocumentsEmptyTrashKey() {
  return ['documents.empty_trash'] as const
}

export function getDocumentsExportKey() {
  return ['documents.export'] as const
}

export function getDocumentsGroupMembershipsKey() {
  return ['documents.group_memberships'] as const
}

export function getDocumentsImportKey() {
  return ['documents.import'] as const
}

export function getDocumentsInfoKey() {
  return ['documents.info'] as const
}

export function getDocumentsInsightsKey() {
  return ['documents.insights'] as const
}

export function getDocumentsListKey() {
  return ['documents.list'] as const
}

export function getDocumentsMembershipsKey() {
  return ['documents.memberships'] as const
}

export function getDocumentsMoveKey() {
  return ['documents.move'] as const
}

export function getDocumentsRemoveGroupKey() {
  return ['documents.remove_group'] as const
}

export function getDocumentsRemoveUserKey() {
  return ['documents.remove_user'] as const
}

export function getDocumentsRestoreKey() {
  return ['documents.restore'] as const
}

export function getDocumentsSearchKey() {
  return ['documents.search'] as const
}

export function getDocumentsSearchTitlesKey() {
  return ['documents.search_titles'] as const
}

export function getDocumentsTemplatizeKey() {
  return ['documents.templatize'] as const
}

export function getDocumentsUnpublishKey() {
  return ['documents.unpublish'] as const
}

export function getDocumentsUpdateKey() {
  return ['documents.update'] as const
}

export function getDocumentsUsersKey() {
  return ['documents.users'] as const
}

export function getDocumentsViewedKey() {
  return ['documents.viewed'] as const
}

export function getEventsListKey() {
  return ['events.list'] as const
}

export function getFileOperationsDeleteKey() {
  return ['fileOperations.delete'] as const
}

export function getFileOperationsInfoKey() {
  return ['fileOperations.info'] as const
}

export function getFileOperationsListKey() {
  return ['fileOperations.list'] as const
}

export function getFileOperationsRedirectKey() {
  return ['fileOperations.redirect'] as const
}

export function getGroupMembershipsListKey() {
  return ['groupMemberships.list'] as const
}

export function getGroupsAddUserKey() {
  return ['groups.add_user'] as const
}

export function getGroupsCreateKey() {
  return ['groups.create'] as const
}

export function getGroupsDeleteKey() {
  return ['groups.delete'] as const
}

export function getGroupsInfoKey() {
  return ['groups.info'] as const
}

export function getGroupsListKey() {
  return ['groups.list'] as const
}

export function getGroupsMembershipsKey() {
  return ['groups.memberships'] as const
}

export function getGroupsRemoveUserKey() {
  return ['groups.remove_user'] as const
}

export function getGroupsUpdateKey() {
  return ['groups.update'] as const
}

export function getGroupsUpdateUserKey() {
  return ['groups.update_user'] as const
}

export function getNotificationsListKey() {
  return ['notifications.list'] as const
}

export function getNotificationsUpdateKey() {
  return ['notifications.update'] as const
}

export function getNotificationsUpdateAllKey() {
  return ['notifications.update_all'] as const
}

export function getOauthAuthenticationsDeleteKey() {
  return ['oauthAuthentications.delete'] as const
}

export function getOauthAuthenticationsListKey() {
  return ['oauthAuthentications.list'] as const
}

export function getOauthClientsCreateKey() {
  return ['oauthClients.create'] as const
}

export function getOauthClientsDeleteKey() {
  return ['oauthClients.delete'] as const
}

export function getOauthClientsInfoKey() {
  return ['oauthClients.info'] as const
}

export function getOauthClientsListKey() {
  return ['oauthClients.list'] as const
}

export function getOauthClientsRotateSecretKey() {
  return ['oauthClients.rotate_secret'] as const
}

export function getOauthClientsUpdateKey() {
  return ['oauthClients.update'] as const
}

export function getPinsCreateKey() {
  return ['pins.create'] as const
}

export function getPinsDeleteKey() {
  return ['pins.delete'] as const
}

export function getPinsInfoKey() {
  return ['pins.info'] as const
}

export function getPinsListKey() {
  return ['pins.list'] as const
}

export function getPinsUpdateKey() {
  return ['pins.update'] as const
}

export function getReactionsListKey() {
  return ['reactions.list'] as const
}

export function getRevisionsDeleteKey() {
  return ['revisions.delete'] as const
}

export function getRevisionsExportKey() {
  return ['revisions.export'] as const
}

export function getRevisionsInfoKey() {
  return ['revisions.info'] as const
}

export function getRevisionsListKey() {
  return ['revisions.list'] as const
}

export function getRevisionsUpdateKey() {
  return ['revisions.update'] as const
}

export function getSharesCreateKey() {
  return ['shares.create'] as const
}

export function getSharesInfoKey() {
  return ['shares.info'] as const
}

export function getSharesListKey() {
  return ['shares.list'] as const
}

export function getSharesRevokeKey() {
  return ['shares.revoke'] as const
}

export function getSharesUpdateKey() {
  return ['shares.update'] as const
}

export function getStarsCreateKey() {
  return ['stars.create'] as const
}

export function getStarsDeleteKey() {
  return ['stars.delete'] as const
}

export function getStarsListKey() {
  return ['stars.list'] as const
}

export function getStarsUpdateKey() {
  return ['stars.update'] as const
}

export function getSubscriptionsCreateKey() {
  return ['subscriptions.create'] as const
}

export function getSubscriptionsDeleteKey() {
  return ['subscriptions.delete'] as const
}

export function getSubscriptionsInfoKey() {
  return ['subscriptions.info'] as const
}

export function getSubscriptionsListKey() {
  return ['subscriptions.list'] as const
}

export function getTemplatesCreateKey() {
  return ['templates.create'] as const
}

export function getTemplatesDeleteKey() {
  return ['templates.delete'] as const
}

export function getTemplatesDuplicateKey() {
  return ['templates.duplicate'] as const
}

export function getTemplatesInfoKey() {
  return ['templates.info'] as const
}

export function getTemplatesListKey() {
  return ['templates.list'] as const
}

export function getTemplatesRestoreKey() {
  return ['templates.restore'] as const
}

export function getTemplatesUpdateKey() {
  return ['templates.update'] as const
}

export function getUserMembershipsListKey() {
  return ['userMemberships.list'] as const
}

export function getUserMembershipsUpdateKey() {
  return ['userMemberships.update'] as const
}

export function getUsersActivateKey() {
  return ['users.activate'] as const
}

export function getUsersDeleteKey() {
  return ['users.delete'] as const
}

export function getUsersInfoKey() {
  return ['users.info'] as const
}

export function getUsersInviteKey() {
  return ['users.invite'] as const
}

export function getUsersListKey() {
  return ['users.list'] as const
}

export function getUsersNotificationsSubscribeKey() {
  return ['users.notificationsSubscribe'] as const
}

export function getUsersNotificationsUnsubscribeKey() {
  return ['users.notificationsUnsubscribe'] as const
}

export function getUsersResendInviteKey() {
  return ['users.resendInvite'] as const
}

export function getUsersSuspendKey() {
  return ['users.suspend'] as const
}

export function getUsersUpdateKey() {
  return ['users.update'] as const
}

export function getUsersUpdateRoleKey() {
  return ['users.update_role'] as const
}

export function getViewsListKey() {
  return ['views.list'] as const
}

export function getWebhookSubscriptionsCreateKey() {
  return ['webhookSubscriptions.create'] as const
}

export function getWebhookSubscriptionsDeleteKey() {
  return ['webhookSubscriptions.delete'] as const
}

export function getWebhookSubscriptionsListKey() {
  return ['webhookSubscriptions.list'] as const
}

export function getWebhookSubscriptionsUpdateKey() {
  return ['webhookSubscriptions.update'] as const
}

export function getPostAccessRequestsCreateMutationKey() {
  return ['accessRequests.create', '/accessRequests.create', 'POST'] as const
}

export function getPostAccessRequestsCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['accessRequests.create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['accessRequests.create']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['accessRequests.create']['post']>[0]
      options?: Parameters<(typeof client)['accessRequests.create']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccessRequestsCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['accessRequests.create'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAccessRequestsCreate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['accessRequests.create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['accessRequests.create']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['accessRequests.create']['post']>[0]
            options?: Parameters<(typeof client)['accessRequests.create']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccessRequestsCreateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAccessRequestsInfoMutationKey() {
  return ['accessRequests.info', '/accessRequests.info', 'POST'] as const
}

export function getPostAccessRequestsInfoMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['accessRequests.info']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['accessRequests.info']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['accessRequests.info']['post']>[0]
      options?: Parameters<(typeof client)['accessRequests.info']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccessRequestsInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['accessRequests.info'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAccessRequestsInfo<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['accessRequests.info']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['accessRequests.info']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['accessRequests.info']['post']>[0]
            options?: Parameters<(typeof client)['accessRequests.info']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccessRequestsInfoMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAccessRequestsApproveMutationKey() {
  return ['accessRequests.approve', '/accessRequests.approve', 'POST'] as const
}

export function getPostAccessRequestsApproveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['accessRequests.approve']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['accessRequests.approve']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['accessRequests.approve']['post']>[0]
      options?: Parameters<(typeof client)['accessRequests.approve']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccessRequestsApproveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['accessRequests.approve'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAccessRequestsApprove<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['accessRequests.approve']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['accessRequests.approve']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['accessRequests.approve']['post']>[0]
            options?: Parameters<(typeof client)['accessRequests.approve']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccessRequestsApproveMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAccessRequestsDismissMutationKey() {
  return ['accessRequests.dismiss', '/accessRequests.dismiss', 'POST'] as const
}

export function getPostAccessRequestsDismissMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['accessRequests.dismiss']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['accessRequests.dismiss']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['accessRequests.dismiss']['post']>[0]
      options?: Parameters<(typeof client)['accessRequests.dismiss']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccessRequestsDismissMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['accessRequests.dismiss'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAccessRequestsDismiss<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['accessRequests.dismiss']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['accessRequests.dismiss']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['accessRequests.dismiss']['post']>[0]
            options?: Parameters<(typeof client)['accessRequests.dismiss']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccessRequestsDismissMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiKeysCreateMutationKey() {
  return ['apiKeys.create', '/apiKeys.create', 'POST'] as const
}

export function getPostApiKeysCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['apiKeys.create']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['apiKeys.create']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['apiKeys.create']['post']>[0]
      options?: Parameters<(typeof client)['apiKeys.create']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiKeysCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['apiKeys.create'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiKeysCreate<
  TError = Exclude<Awaited<ReturnType<(typeof client)['apiKeys.create']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['apiKeys.create']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['apiKeys.create']['post']>[0]
            options?: Parameters<(typeof client)['apiKeys.create']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiKeysCreateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiKeysListMutationKey() {
  return ['apiKeys.list', '/apiKeys.list', 'POST'] as const
}

export function getPostApiKeysListMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['apiKeys.list']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['apiKeys.list']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['apiKeys.list']['post']>[0]
      options?: Parameters<(typeof client)['apiKeys.list']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiKeysListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['apiKeys.list'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiKeysList<
  TError = Exclude<Awaited<ReturnType<(typeof client)['apiKeys.list']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['apiKeys.list']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['apiKeys.list']['post']>[0]
            options?: Parameters<(typeof client)['apiKeys.list']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiKeysListMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiKeysDeleteMutationKey() {
  return ['apiKeys.delete', '/apiKeys.delete', 'POST'] as const
}

export function getPostApiKeysDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['apiKeys.delete']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['apiKeys.delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['apiKeys.delete']['post']>[0]
      options?: Parameters<(typeof client)['apiKeys.delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiKeysDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['apiKeys.delete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiKeysDelete<
  TError = Exclude<Awaited<ReturnType<(typeof client)['apiKeys.delete']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['apiKeys.delete']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['apiKeys.delete']['post']>[0]
            options?: Parameters<(typeof client)['apiKeys.delete']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiKeysDeleteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAttachmentsCreateMutationKey() {
  return ['attachments.create', '/attachments.create', 'POST'] as const
}

export function getPostAttachmentsCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['attachments.create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['attachments.create']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['attachments.create']['post']>[0]
      options?: Parameters<(typeof client)['attachments.create']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAttachmentsCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['attachments.create'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAttachmentsCreate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['attachments.create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['attachments.create']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['attachments.create']['post']>[0]
            options?: Parameters<(typeof client)['attachments.create']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAttachmentsCreateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAttachmentsRedirectMutationKey() {
  return ['attachments.redirect', '/attachments.redirect', 'POST'] as const
}

export function getPostAttachmentsRedirectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['attachments.redirect']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['attachments.redirect']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['attachments.redirect']['post']>[0]
      options?: Parameters<(typeof client)['attachments.redirect']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAttachmentsRedirectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['attachments.redirect'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAttachmentsRedirect<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['attachments.redirect']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['attachments.redirect']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['attachments.redirect']['post']>[0]
            options?: Parameters<(typeof client)['attachments.redirect']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAttachmentsRedirectMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAttachmentsDeleteMutationKey() {
  return ['attachments.delete', '/attachments.delete', 'POST'] as const
}

export function getPostAttachmentsDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['attachments.delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['attachments.delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['attachments.delete']['post']>[0]
      options?: Parameters<(typeof client)['attachments.delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAttachmentsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['attachments.delete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAttachmentsDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['attachments.delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['attachments.delete']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['attachments.delete']['post']>[0]
            options?: Parameters<(typeof client)['attachments.delete']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAttachmentsDeleteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAttachmentsListMutationKey() {
  return ['attachments.list', '/attachments.list', 'POST'] as const
}

export function getPostAttachmentsListMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['attachments.list']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['attachments.list']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['attachments.list']['post']>[0]
      options?: Parameters<(typeof client)['attachments.list']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAttachmentsListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['attachments.list'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAttachmentsList<
  TError = Exclude<Awaited<ReturnType<(typeof client)['attachments.list']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['attachments.list']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['attachments.list']['post']>[0]
            options?: Parameters<(typeof client)['attachments.list']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAttachmentsListMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAttachmentsCreateFromUrlMutationKey() {
  return ['attachments.createFromUrl', '/attachments.createFromUrl', 'POST'] as const
}

export function getPostAttachmentsCreateFromUrlMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['attachments.createFromUrl']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['attachments.createFromUrl']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['attachments.createFromUrl']['post']>[0]
      options?: Parameters<(typeof client)['attachments.createFromUrl']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAttachmentsCreateFromUrlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['attachments.createFromUrl'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAttachmentsCreateFromUrl<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['attachments.createFromUrl']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['attachments.createFromUrl']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['attachments.createFromUrl']['post']>[0]
            options?: Parameters<(typeof client)['attachments.createFromUrl']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAttachmentsCreateFromUrlMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAuthInfoMutationKey() {
  return ['auth.info', '/auth.info', 'POST'] as const
}

export function getPostAuthInfoMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['auth.info']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['auth.info']['post']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<(typeof client)['auth.info']['post']>[0]
      options?: Parameters<(typeof client)['auth.info']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['auth.info'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAuthInfo<
  TError = Exclude<Awaited<ReturnType<(typeof client)['auth.info']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['auth.info']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client)['auth.info']['post']>[0]
            options?: Parameters<(typeof client)['auth.info']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAuthInfoMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAuthConfigMutationKey() {
  return ['auth.config', '/auth.config', 'POST'] as const
}

export function getPostAuthConfigMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['auth.config']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['auth.config']['post']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<(typeof client)['auth.config']['post']>[0]
      options?: Parameters<(typeof client)['auth.config']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['auth.config'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAuthConfig<
  TError = Exclude<Awaited<ReturnType<(typeof client)['auth.config']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['auth.config']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client)['auth.config']['post']>[0]
            options?: Parameters<(typeof client)['auth.config']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAuthConfigMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAuthDeleteMutationKey() {
  return ['auth.delete', '/auth.delete', 'POST'] as const
}

export function getPostAuthDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['auth.delete']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['auth.delete']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['auth.delete']['post']>[0]
      options?: Parameters<(typeof client)['auth.delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['auth.delete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAuthDelete<
  TError = Exclude<Awaited<ReturnType<(typeof client)['auth.delete']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['auth.delete']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['auth.delete']['post']>[0]
            options?: Parameters<(typeof client)['auth.delete']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAuthDeleteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCollectionsInfoMutationKey() {
  return ['collections.info', '/collections.info', 'POST'] as const
}

export function getPostCollectionsInfoMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['collections.info']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['collections.info']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['collections.info']['post']>[0]
      options?: Parameters<(typeof client)['collections.info']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['collections.info'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCollectionsInfo<
  TError = Exclude<Awaited<ReturnType<(typeof client)['collections.info']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['collections.info']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['collections.info']['post']>[0]
            options?: Parameters<(typeof client)['collections.info']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCollectionsInfoMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCollectionsDocumentsMutationKey() {
  return ['collections.documents', '/collections.documents', 'POST'] as const
}

export function getPostCollectionsDocumentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['collections.documents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['collections.documents']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['collections.documents']['post']>[0]
      options?: Parameters<(typeof client)['collections.documents']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['collections.documents'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCollectionsDocuments<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['collections.documents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['collections.documents']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['collections.documents']['post']>[0]
            options?: Parameters<(typeof client)['collections.documents']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCollectionsDocumentsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCollectionsListMutationKey() {
  return ['collections.list', '/collections.list', 'POST'] as const
}

export function getPostCollectionsListMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['collections.list']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['collections.list']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['collections.list']['post']>[0]
      options?: Parameters<(typeof client)['collections.list']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['collections.list'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCollectionsList<
  TError = Exclude<Awaited<ReturnType<(typeof client)['collections.list']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['collections.list']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['collections.list']['post']>[0]
            options?: Parameters<(typeof client)['collections.list']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCollectionsListMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCollectionsCreateMutationKey() {
  return ['collections.create', '/collections.create', 'POST'] as const
}

export function getPostCollectionsCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['collections.create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['collections.create']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['collections.create']['post']>[0]
      options?: Parameters<(typeof client)['collections.create']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['collections.create'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCollectionsCreate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['collections.create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['collections.create']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['collections.create']['post']>[0]
            options?: Parameters<(typeof client)['collections.create']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCollectionsCreateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCollectionsDuplicateMutationKey() {
  return ['collections.duplicate', '/collections.duplicate', 'POST'] as const
}

export function getPostCollectionsDuplicateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['collections.duplicate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['collections.duplicate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['collections.duplicate']['post']>[0]
      options?: Parameters<(typeof client)['collections.duplicate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsDuplicateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['collections.duplicate'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCollectionsDuplicate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['collections.duplicate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['collections.duplicate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['collections.duplicate']['post']>[0]
            options?: Parameters<(typeof client)['collections.duplicate']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCollectionsDuplicateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCollectionsUpdateMutationKey() {
  return ['collections.update', '/collections.update', 'POST'] as const
}

export function getPostCollectionsUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['collections.update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['collections.update']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['collections.update']['post']>[0]
      options?: Parameters<(typeof client)['collections.update']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['collections.update'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCollectionsUpdate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['collections.update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['collections.update']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['collections.update']['post']>[0]
            options?: Parameters<(typeof client)['collections.update']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCollectionsUpdateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCollectionsAddUserMutationKey() {
  return ['collections.add_user', '/collections.add_user', 'POST'] as const
}

export function getPostCollectionsAddUserMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['collections.add_user']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['collections.add_user']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['collections.add_user']['post']>[0]
      options?: Parameters<(typeof client)['collections.add_user']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsAddUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['collections.add_user'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCollectionsAddUser<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['collections.add_user']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['collections.add_user']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['collections.add_user']['post']>[0]
            options?: Parameters<(typeof client)['collections.add_user']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCollectionsAddUserMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCollectionsRemoveUserMutationKey() {
  return ['collections.remove_user', '/collections.remove_user', 'POST'] as const
}

export function getPostCollectionsRemoveUserMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['collections.remove_user']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['collections.remove_user']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['collections.remove_user']['post']>[0]
      options?: Parameters<(typeof client)['collections.remove_user']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsRemoveUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['collections.remove_user'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCollectionsRemoveUser<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['collections.remove_user']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['collections.remove_user']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['collections.remove_user']['post']>[0]
            options?: Parameters<(typeof client)['collections.remove_user']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCollectionsRemoveUserMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCollectionsMembershipsMutationKey() {
  return ['collections.memberships', '/collections.memberships', 'POST'] as const
}

export function getPostCollectionsMembershipsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['collections.memberships']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['collections.memberships']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['collections.memberships']['post']>[0]
      options?: Parameters<(typeof client)['collections.memberships']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsMembershipsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['collections.memberships'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCollectionsMemberships<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['collections.memberships']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['collections.memberships']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['collections.memberships']['post']>[0]
            options?: Parameters<(typeof client)['collections.memberships']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCollectionsMembershipsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCollectionsAddGroupMutationKey() {
  return ['collections.add_group', '/collections.add_group', 'POST'] as const
}

export function getPostCollectionsAddGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['collections.add_group']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['collections.add_group']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['collections.add_group']['post']>[0]
      options?: Parameters<(typeof client)['collections.add_group']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsAddGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['collections.add_group'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCollectionsAddGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['collections.add_group']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['collections.add_group']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['collections.add_group']['post']>[0]
            options?: Parameters<(typeof client)['collections.add_group']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCollectionsAddGroupMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCollectionsRemoveGroupMutationKey() {
  return ['collections.remove_group', '/collections.remove_group', 'POST'] as const
}

export function getPostCollectionsRemoveGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['collections.remove_group']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['collections.remove_group']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['collections.remove_group']['post']>[0]
      options?: Parameters<(typeof client)['collections.remove_group']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsRemoveGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['collections.remove_group'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCollectionsRemoveGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['collections.remove_group']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['collections.remove_group']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['collections.remove_group']['post']>[0]
            options?: Parameters<(typeof client)['collections.remove_group']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCollectionsRemoveGroupMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCollectionsGroupMembershipsMutationKey() {
  return ['collections.group_memberships', '/collections.group_memberships', 'POST'] as const
}

export function getPostCollectionsGroupMembershipsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['collections.group_memberships']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['collections.group_memberships']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['collections.group_memberships']['post']>[0]
      options?: Parameters<(typeof client)['collections.group_memberships']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsGroupMembershipsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['collections.group_memberships'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCollectionsGroupMemberships<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['collections.group_memberships']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['collections.group_memberships']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['collections.group_memberships']['post']>[0]
            options?: Parameters<(typeof client)['collections.group_memberships']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCollectionsGroupMembershipsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCollectionsDeleteMutationKey() {
  return ['collections.delete', '/collections.delete', 'POST'] as const
}

export function getPostCollectionsDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['collections.delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['collections.delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['collections.delete']['post']>[0]
      options?: Parameters<(typeof client)['collections.delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['collections.delete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCollectionsDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['collections.delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['collections.delete']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['collections.delete']['post']>[0]
            options?: Parameters<(typeof client)['collections.delete']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCollectionsDeleteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCollectionsExportMutationKey() {
  return ['collections.export', '/collections.export', 'POST'] as const
}

export function getPostCollectionsExportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['collections.export']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['collections.export']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['collections.export']['post']>[0]
      options?: Parameters<(typeof client)['collections.export']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['collections.export'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCollectionsExport<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['collections.export']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['collections.export']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['collections.export']['post']>[0]
            options?: Parameters<(typeof client)['collections.export']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCollectionsExportMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCollectionsExportAllMutationKey() {
  return ['collections.export_all', '/collections.export_all', 'POST'] as const
}

export function getPostCollectionsExportAllMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['collections.export_all']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['collections.export_all']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['collections.export_all']['post']>[0]
      options?: Parameters<(typeof client)['collections.export_all']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsExportAllMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['collections.export_all'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCollectionsExportAll<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['collections.export_all']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['collections.export_all']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['collections.export_all']['post']>[0]
            options?: Parameters<(typeof client)['collections.export_all']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCollectionsExportAllMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCollectionsArchiveMutationKey() {
  return ['collections.archive', '/collections.archive', 'POST'] as const
}

export function getPostCollectionsArchiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['collections.archive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['collections.archive']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['collections.archive']['post']>[0]
      options?: Parameters<(typeof client)['collections.archive']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['collections.archive'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCollectionsArchive<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['collections.archive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['collections.archive']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['collections.archive']['post']>[0]
            options?: Parameters<(typeof client)['collections.archive']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCollectionsArchiveMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCollectionsRestoreMutationKey() {
  return ['collections.restore', '/collections.restore', 'POST'] as const
}

export function getPostCollectionsRestoreMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['collections.restore']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['collections.restore']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['collections.restore']['post']>[0]
      options?: Parameters<(typeof client)['collections.restore']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsRestoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['collections.restore'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCollectionsRestore<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['collections.restore']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['collections.restore']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['collections.restore']['post']>[0]
            options?: Parameters<(typeof client)['collections.restore']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCollectionsRestoreMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCollectionsMoveMutationKey() {
  return ['collections.move', '/collections.move', 'POST'] as const
}

export function getPostCollectionsMoveMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['collections.move']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['collections.move']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['collections.move']['post']>[0]
      options?: Parameters<(typeof client)['collections.move']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsMoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['collections.move'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCollectionsMove<
  TError = Exclude<Awaited<ReturnType<(typeof client)['collections.move']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['collections.move']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['collections.move']['post']>[0]
            options?: Parameters<(typeof client)['collections.move']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCollectionsMoveMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCollectionsImportMutationKey() {
  return ['collections.import', '/collections.import', 'POST'] as const
}

export function getPostCollectionsImportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['collections.import']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['collections.import']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['collections.import']['post']>[0]
      options?: Parameters<(typeof client)['collections.import']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['collections.import'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCollectionsImport<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['collections.import']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['collections.import']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['collections.import']['post']>[0]
            options?: Parameters<(typeof client)['collections.import']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCollectionsImportMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCommentsCreateMutationKey() {
  return ['comments.create', '/comments.create', 'POST'] as const
}

export function getPostCommentsCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['comments.create']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['comments.create']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['comments.create']['post']>[0]
      options?: Parameters<(typeof client)['comments.create']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCommentsCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['comments.create'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCommentsCreate<
  TError = Exclude<Awaited<ReturnType<(typeof client)['comments.create']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['comments.create']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['comments.create']['post']>[0]
            options?: Parameters<(typeof client)['comments.create']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCommentsCreateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCommentsInfoMutationKey() {
  return ['comments.info', '/comments.info', 'POST'] as const
}

export function getPostCommentsInfoMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['comments.info']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['comments.info']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['comments.info']['post']>[0]
      options?: Parameters<(typeof client)['comments.info']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCommentsInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['comments.info'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCommentsInfo<
  TError = Exclude<Awaited<ReturnType<(typeof client)['comments.info']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['comments.info']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['comments.info']['post']>[0]
            options?: Parameters<(typeof client)['comments.info']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCommentsInfoMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCommentsUpdateMutationKey() {
  return ['comments.update', '/comments.update', 'POST'] as const
}

export function getPostCommentsUpdateMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['comments.update']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['comments.update']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['comments.update']['post']>[0]
      options?: Parameters<(typeof client)['comments.update']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCommentsUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['comments.update'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCommentsUpdate<
  TError = Exclude<Awaited<ReturnType<(typeof client)['comments.update']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['comments.update']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['comments.update']['post']>[0]
            options?: Parameters<(typeof client)['comments.update']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCommentsUpdateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCommentsDeleteMutationKey() {
  return ['comments.delete', '/comments.delete', 'POST'] as const
}

export function getPostCommentsDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['comments.delete']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['comments.delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['comments.delete']['post']>[0]
      options?: Parameters<(typeof client)['comments.delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCommentsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['comments.delete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCommentsDelete<
  TError = Exclude<Awaited<ReturnType<(typeof client)['comments.delete']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['comments.delete']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['comments.delete']['post']>[0]
            options?: Parameters<(typeof client)['comments.delete']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCommentsDeleteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCommentsListMutationKey() {
  return ['comments.list', '/comments.list', 'POST'] as const
}

export function getPostCommentsListMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['comments.list']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['comments.list']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['comments.list']['post']>[0]
      options?: Parameters<(typeof client)['comments.list']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCommentsListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['comments.list'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCommentsList<
  TError = Exclude<Awaited<ReturnType<(typeof client)['comments.list']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['comments.list']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['comments.list']['post']>[0]
            options?: Parameters<(typeof client)['comments.list']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCommentsListMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCommentsResolveMutationKey() {
  return ['comments.resolve', '/comments.resolve', 'POST'] as const
}

export function getPostCommentsResolveMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['comments.resolve']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['comments.resolve']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['comments.resolve']['post']>[0]
      options?: Parameters<(typeof client)['comments.resolve']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCommentsResolveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['comments.resolve'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCommentsResolve<
  TError = Exclude<Awaited<ReturnType<(typeof client)['comments.resolve']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['comments.resolve']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['comments.resolve']['post']>[0]
            options?: Parameters<(typeof client)['comments.resolve']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCommentsResolveMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCommentsUnresolveMutationKey() {
  return ['comments.unresolve', '/comments.unresolve', 'POST'] as const
}

export function getPostCommentsUnresolveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['comments.unresolve']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['comments.unresolve']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['comments.unresolve']['post']>[0]
      options?: Parameters<(typeof client)['comments.unresolve']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCommentsUnresolveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['comments.unresolve'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCommentsUnresolve<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['comments.unresolve']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['comments.unresolve']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['comments.unresolve']['post']>[0]
            options?: Parameters<(typeof client)['comments.unresolve']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCommentsUnresolveMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCommentsAddReactionMutationKey() {
  return ['comments.add_reaction', '/comments.add_reaction', 'POST'] as const
}

export function getPostCommentsAddReactionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['comments.add_reaction']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['comments.add_reaction']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['comments.add_reaction']['post']>[0]
      options?: Parameters<(typeof client)['comments.add_reaction']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCommentsAddReactionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['comments.add_reaction'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCommentsAddReaction<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['comments.add_reaction']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['comments.add_reaction']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['comments.add_reaction']['post']>[0]
            options?: Parameters<(typeof client)['comments.add_reaction']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCommentsAddReactionMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCommentsRemoveReactionMutationKey() {
  return ['comments.remove_reaction', '/comments.remove_reaction', 'POST'] as const
}

export function getPostCommentsRemoveReactionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['comments.remove_reaction']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['comments.remove_reaction']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['comments.remove_reaction']['post']>[0]
      options?: Parameters<(typeof client)['comments.remove_reaction']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCommentsRemoveReactionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['comments.remove_reaction'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCommentsRemoveReaction<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['comments.remove_reaction']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['comments.remove_reaction']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['comments.remove_reaction']['post']>[0]
            options?: Parameters<(typeof client)['comments.remove_reaction']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCommentsRemoveReactionMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDataAttributesInfoMutationKey() {
  return ['dataAttributes.info', '/dataAttributes.info', 'POST'] as const
}

export function getPostDataAttributesInfoMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dataAttributes.info']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['dataAttributes.info']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['dataAttributes.info']['post']>[0]
      options?: Parameters<(typeof client)['dataAttributes.info']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataAttributesInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dataAttributes.info'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDataAttributesInfo<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dataAttributes.info']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['dataAttributes.info']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['dataAttributes.info']['post']>[0]
            options?: Parameters<(typeof client)['dataAttributes.info']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDataAttributesInfoMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDataAttributesListMutationKey() {
  return ['dataAttributes.list', '/dataAttributes.list', 'POST'] as const
}

export function getPostDataAttributesListMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dataAttributes.list']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['dataAttributes.list']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['dataAttributes.list']['post']>[0]
      options?: Parameters<(typeof client)['dataAttributes.list']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataAttributesListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dataAttributes.list'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDataAttributesList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dataAttributes.list']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['dataAttributes.list']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['dataAttributes.list']['post']>[0]
            options?: Parameters<(typeof client)['dataAttributes.list']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDataAttributesListMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDataAttributesCreateMutationKey() {
  return ['dataAttributes.create', '/dataAttributes.create', 'POST'] as const
}

export function getPostDataAttributesCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dataAttributes.create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['dataAttributes.create']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['dataAttributes.create']['post']>[0]
      options?: Parameters<(typeof client)['dataAttributes.create']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataAttributesCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dataAttributes.create'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDataAttributesCreate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dataAttributes.create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['dataAttributes.create']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['dataAttributes.create']['post']>[0]
            options?: Parameters<(typeof client)['dataAttributes.create']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDataAttributesCreateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDataAttributesUpdateMutationKey() {
  return ['dataAttributes.update', '/dataAttributes.update', 'POST'] as const
}

export function getPostDataAttributesUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dataAttributes.update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['dataAttributes.update']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['dataAttributes.update']['post']>[0]
      options?: Parameters<(typeof client)['dataAttributes.update']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataAttributesUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dataAttributes.update'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDataAttributesUpdate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dataAttributes.update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['dataAttributes.update']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['dataAttributes.update']['post']>[0]
            options?: Parameters<(typeof client)['dataAttributes.update']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDataAttributesUpdateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDataAttributesDeleteMutationKey() {
  return ['dataAttributes.delete', '/dataAttributes.delete', 'POST'] as const
}

export function getPostDataAttributesDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dataAttributes.delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['dataAttributes.delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['dataAttributes.delete']['post']>[0]
      options?: Parameters<(typeof client)['dataAttributes.delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataAttributesDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dataAttributes.delete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDataAttributesDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dataAttributes.delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['dataAttributes.delete']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['dataAttributes.delete']['post']>[0]
            options?: Parameters<(typeof client)['dataAttributes.delete']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDataAttributesDeleteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDocumentsInfoMutationKey() {
  return ['documents.info', '/documents.info', 'POST'] as const
}

export function getPostDocumentsInfoMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['documents.info']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['documents.info']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['documents.info']['post']>[0]
      options?: Parameters<(typeof client)['documents.info']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDocumentsInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['documents.info'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDocumentsInfo<
  TError = Exclude<Awaited<ReturnType<(typeof client)['documents.info']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['documents.info']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['documents.info']['post']>[0]
            options?: Parameters<(typeof client)['documents.info']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDocumentsInfoMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDocumentsInsightsMutationKey() {
  return ['documents.insights', '/documents.insights', 'POST'] as const
}

export function getPostDocumentsInsightsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['documents.insights']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['documents.insights']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['documents.insights']['post']>[0]
      options?: Parameters<(typeof client)['documents.insights']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDocumentsInsightsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['documents.insights'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDocumentsInsights<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['documents.insights']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['documents.insights']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['documents.insights']['post']>[0]
            options?: Parameters<(typeof client)['documents.insights']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDocumentsInsightsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDocumentsImportMutationKey() {
  return ['documents.import', '/documents.import', 'POST'] as const
}

export function getPostDocumentsImportMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['documents.import']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['documents.import']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['documents.import']['post']>[0]
      options?: Parameters<(typeof client)['documents.import']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDocumentsImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['documents.import'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDocumentsImport<
  TError = Exclude<Awaited<ReturnType<(typeof client)['documents.import']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['documents.import']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['documents.import']['post']>[0]
            options?: Parameters<(typeof client)['documents.import']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDocumentsImportMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDocumentsExportMutationKey() {
  return ['documents.export', '/documents.export', 'POST'] as const
}

export function getPostDocumentsExportMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['documents.export']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['documents.export']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['documents.export']['post']>[0]
      options?: Parameters<(typeof client)['documents.export']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDocumentsExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['documents.export'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDocumentsExport<
  TError = Exclude<Awaited<ReturnType<(typeof client)['documents.export']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['documents.export']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['documents.export']['post']>[0]
            options?: Parameters<(typeof client)['documents.export']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDocumentsExportMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDocumentsListMutationKey() {
  return ['documents.list', '/documents.list', 'POST'] as const
}

export function getPostDocumentsListMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['documents.list']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['documents.list']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['documents.list']['post']>[0]
      options?: Parameters<(typeof client)['documents.list']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDocumentsListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['documents.list'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDocumentsList<
  TError = Exclude<Awaited<ReturnType<(typeof client)['documents.list']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['documents.list']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['documents.list']['post']>[0]
            options?: Parameters<(typeof client)['documents.list']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDocumentsListMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDocumentsDocumentsMutationKey() {
  return ['documents.documents', '/documents.documents', 'POST'] as const
}

export function getPostDocumentsDocumentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['documents.documents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['documents.documents']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['documents.documents']['post']>[0]
      options?: Parameters<(typeof client)['documents.documents']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDocumentsDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['documents.documents'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDocumentsDocuments<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['documents.documents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['documents.documents']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['documents.documents']['post']>[0]
            options?: Parameters<(typeof client)['documents.documents']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDocumentsDocumentsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDocumentsDraftsMutationKey() {
  return ['documents.drafts', '/documents.drafts', 'POST'] as const
}

export function getPostDocumentsDraftsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['documents.drafts']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['documents.drafts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['documents.drafts']['post']>[0]
      options?: Parameters<(typeof client)['documents.drafts']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDocumentsDraftsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['documents.drafts'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDocumentsDrafts<
  TError = Exclude<Awaited<ReturnType<(typeof client)['documents.drafts']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['documents.drafts']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['documents.drafts']['post']>[0]
            options?: Parameters<(typeof client)['documents.drafts']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDocumentsDraftsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDocumentsViewedMutationKey() {
  return ['documents.viewed', '/documents.viewed', 'POST'] as const
}

export function getPostDocumentsViewedMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['documents.viewed']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['documents.viewed']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['documents.viewed']['post']>[0]
      options?: Parameters<(typeof client)['documents.viewed']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDocumentsViewedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['documents.viewed'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDocumentsViewed<
  TError = Exclude<Awaited<ReturnType<(typeof client)['documents.viewed']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['documents.viewed']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['documents.viewed']['post']>[0]
            options?: Parameters<(typeof client)['documents.viewed']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDocumentsViewedMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDocumentsAnswerQuestionMutationKey() {
  return ['documents.answerQuestion', '/documents.answerQuestion', 'POST'] as const
}

export function getPostDocumentsAnswerQuestionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['documents.answerQuestion']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['documents.answerQuestion']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['documents.answerQuestion']['post']>[0]
      options?: Parameters<(typeof client)['documents.answerQuestion']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDocumentsAnswerQuestionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['documents.answerQuestion'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDocumentsAnswerQuestion<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['documents.answerQuestion']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['documents.answerQuestion']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['documents.answerQuestion']['post']>[0]
            options?: Parameters<(typeof client)['documents.answerQuestion']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDocumentsAnswerQuestionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDocumentsSearchTitlesMutationKey() {
  return ['documents.search_titles', '/documents.search_titles', 'POST'] as const
}

export function getPostDocumentsSearchTitlesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['documents.search_titles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['documents.search_titles']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['documents.search_titles']['post']>[0]
      options?: Parameters<(typeof client)['documents.search_titles']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDocumentsSearchTitlesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['documents.search_titles'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDocumentsSearchTitles<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['documents.search_titles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['documents.search_titles']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['documents.search_titles']['post']>[0]
            options?: Parameters<(typeof client)['documents.search_titles']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDocumentsSearchTitlesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDocumentsSearchMutationKey() {
  return ['documents.search', '/documents.search', 'POST'] as const
}

export function getPostDocumentsSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['documents.search']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['documents.search']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['documents.search']['post']>[0]
      options?: Parameters<(typeof client)['documents.search']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDocumentsSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['documents.search'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDocumentsSearch<
  TError = Exclude<Awaited<ReturnType<(typeof client)['documents.search']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['documents.search']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['documents.search']['post']>[0]
            options?: Parameters<(typeof client)['documents.search']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDocumentsSearchMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDocumentsCreateMutationKey() {
  return ['documents.create', '/documents.create', 'POST'] as const
}

export function getPostDocumentsCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['documents.create']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['documents.create']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['documents.create']['post']>[0]
      options?: Parameters<(typeof client)['documents.create']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDocumentsCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['documents.create'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDocumentsCreate<
  TError = Exclude<Awaited<ReturnType<(typeof client)['documents.create']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['documents.create']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['documents.create']['post']>[0]
            options?: Parameters<(typeof client)['documents.create']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDocumentsCreateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDocumentsUpdateMutationKey() {
  return ['documents.update', '/documents.update', 'POST'] as const
}

export function getPostDocumentsUpdateMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['documents.update']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['documents.update']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['documents.update']['post']>[0]
      options?: Parameters<(typeof client)['documents.update']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDocumentsUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['documents.update'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDocumentsUpdate<
  TError = Exclude<Awaited<ReturnType<(typeof client)['documents.update']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['documents.update']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['documents.update']['post']>[0]
            options?: Parameters<(typeof client)['documents.update']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDocumentsUpdateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDocumentsTemplatizeMutationKey() {
  return ['documents.templatize', '/documents.templatize', 'POST'] as const
}

export function getPostDocumentsTemplatizeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['documents.templatize']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['documents.templatize']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['documents.templatize']['post']>[0]
      options?: Parameters<(typeof client)['documents.templatize']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDocumentsTemplatizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['documents.templatize'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDocumentsTemplatize<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['documents.templatize']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['documents.templatize']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['documents.templatize']['post']>[0]
            options?: Parameters<(typeof client)['documents.templatize']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDocumentsTemplatizeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDocumentsUnpublishMutationKey() {
  return ['documents.unpublish', '/documents.unpublish', 'POST'] as const
}

export function getPostDocumentsUnpublishMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['documents.unpublish']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['documents.unpublish']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['documents.unpublish']['post']>[0]
      options?: Parameters<(typeof client)['documents.unpublish']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDocumentsUnpublishMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['documents.unpublish'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDocumentsUnpublish<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['documents.unpublish']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['documents.unpublish']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['documents.unpublish']['post']>[0]
            options?: Parameters<(typeof client)['documents.unpublish']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDocumentsUnpublishMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDocumentsMoveMutationKey() {
  return ['documents.move', '/documents.move', 'POST'] as const
}

export function getPostDocumentsMoveMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['documents.move']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['documents.move']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['documents.move']['post']>[0]
      options?: Parameters<(typeof client)['documents.move']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDocumentsMoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['documents.move'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDocumentsMove<
  TError = Exclude<Awaited<ReturnType<(typeof client)['documents.move']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['documents.move']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['documents.move']['post']>[0]
            options?: Parameters<(typeof client)['documents.move']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDocumentsMoveMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDocumentsArchiveMutationKey() {
  return ['documents.archive', '/documents.archive', 'POST'] as const
}

export function getPostDocumentsArchiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['documents.archive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['documents.archive']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['documents.archive']['post']>[0]
      options?: Parameters<(typeof client)['documents.archive']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDocumentsArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['documents.archive'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDocumentsArchive<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['documents.archive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['documents.archive']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['documents.archive']['post']>[0]
            options?: Parameters<(typeof client)['documents.archive']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDocumentsArchiveMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDocumentsRestoreMutationKey() {
  return ['documents.restore', '/documents.restore', 'POST'] as const
}

export function getPostDocumentsRestoreMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['documents.restore']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['documents.restore']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['documents.restore']['post']>[0]
      options?: Parameters<(typeof client)['documents.restore']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDocumentsRestoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['documents.restore'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDocumentsRestore<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['documents.restore']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['documents.restore']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['documents.restore']['post']>[0]
            options?: Parameters<(typeof client)['documents.restore']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDocumentsRestoreMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDocumentsDeleteMutationKey() {
  return ['documents.delete', '/documents.delete', 'POST'] as const
}

export function getPostDocumentsDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['documents.delete']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['documents.delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['documents.delete']['post']>[0]
      options?: Parameters<(typeof client)['documents.delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDocumentsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['documents.delete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDocumentsDelete<
  TError = Exclude<Awaited<ReturnType<(typeof client)['documents.delete']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['documents.delete']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['documents.delete']['post']>[0]
            options?: Parameters<(typeof client)['documents.delete']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDocumentsDeleteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDocumentsUsersMutationKey() {
  return ['documents.users', '/documents.users', 'POST'] as const
}

export function getPostDocumentsUsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['documents.users']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['documents.users']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['documents.users']['post']>[0]
      options?: Parameters<(typeof client)['documents.users']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDocumentsUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['documents.users'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDocumentsUsers<
  TError = Exclude<Awaited<ReturnType<(typeof client)['documents.users']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['documents.users']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['documents.users']['post']>[0]
            options?: Parameters<(typeof client)['documents.users']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDocumentsUsersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDocumentsMembershipsMutationKey() {
  return ['documents.memberships', '/documents.memberships', 'POST'] as const
}

export function getPostDocumentsMembershipsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['documents.memberships']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['documents.memberships']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['documents.memberships']['post']>[0]
      options?: Parameters<(typeof client)['documents.memberships']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDocumentsMembershipsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['documents.memberships'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDocumentsMemberships<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['documents.memberships']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['documents.memberships']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['documents.memberships']['post']>[0]
            options?: Parameters<(typeof client)['documents.memberships']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDocumentsMembershipsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDocumentsAddUserMutationKey() {
  return ['documents.add_user', '/documents.add_user', 'POST'] as const
}

export function getPostDocumentsAddUserMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['documents.add_user']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['documents.add_user']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['documents.add_user']['post']>[0]
      options?: Parameters<(typeof client)['documents.add_user']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDocumentsAddUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['documents.add_user'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDocumentsAddUser<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['documents.add_user']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['documents.add_user']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['documents.add_user']['post']>[0]
            options?: Parameters<(typeof client)['documents.add_user']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDocumentsAddUserMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDocumentsRemoveUserMutationKey() {
  return ['documents.remove_user', '/documents.remove_user', 'POST'] as const
}

export function getPostDocumentsRemoveUserMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['documents.remove_user']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['documents.remove_user']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['documents.remove_user']['post']>[0]
      options?: Parameters<(typeof client)['documents.remove_user']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDocumentsRemoveUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['documents.remove_user'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDocumentsRemoveUser<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['documents.remove_user']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['documents.remove_user']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['documents.remove_user']['post']>[0]
            options?: Parameters<(typeof client)['documents.remove_user']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDocumentsRemoveUserMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDocumentsArchivedMutationKey() {
  return ['documents.archived', '/documents.archived', 'POST'] as const
}

export function getPostDocumentsArchivedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['documents.archived']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['documents.archived']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['documents.archived']['post']>[0]
      options?: Parameters<(typeof client)['documents.archived']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDocumentsArchivedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['documents.archived'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDocumentsArchived<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['documents.archived']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['documents.archived']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['documents.archived']['post']>[0]
            options?: Parameters<(typeof client)['documents.archived']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDocumentsArchivedMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDocumentsDeletedMutationKey() {
  return ['documents.deleted', '/documents.deleted', 'POST'] as const
}

export function getPostDocumentsDeletedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['documents.deleted']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['documents.deleted']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['documents.deleted']['post']>[0]
      options?: Parameters<(typeof client)['documents.deleted']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDocumentsDeletedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['documents.deleted'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDocumentsDeleted<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['documents.deleted']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['documents.deleted']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['documents.deleted']['post']>[0]
            options?: Parameters<(typeof client)['documents.deleted']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDocumentsDeletedMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDocumentsDuplicateMutationKey() {
  return ['documents.duplicate', '/documents.duplicate', 'POST'] as const
}

export function getPostDocumentsDuplicateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['documents.duplicate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['documents.duplicate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['documents.duplicate']['post']>[0]
      options?: Parameters<(typeof client)['documents.duplicate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDocumentsDuplicateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['documents.duplicate'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDocumentsDuplicate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['documents.duplicate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['documents.duplicate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['documents.duplicate']['post']>[0]
            options?: Parameters<(typeof client)['documents.duplicate']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDocumentsDuplicateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDocumentsAddGroupMutationKey() {
  return ['documents.add_group', '/documents.add_group', 'POST'] as const
}

export function getPostDocumentsAddGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['documents.add_group']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['documents.add_group']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['documents.add_group']['post']>[0]
      options?: Parameters<(typeof client)['documents.add_group']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDocumentsAddGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['documents.add_group'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDocumentsAddGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['documents.add_group']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['documents.add_group']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['documents.add_group']['post']>[0]
            options?: Parameters<(typeof client)['documents.add_group']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDocumentsAddGroupMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDocumentsRemoveGroupMutationKey() {
  return ['documents.remove_group', '/documents.remove_group', 'POST'] as const
}

export function getPostDocumentsRemoveGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['documents.remove_group']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['documents.remove_group']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['documents.remove_group']['post']>[0]
      options?: Parameters<(typeof client)['documents.remove_group']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDocumentsRemoveGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['documents.remove_group'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDocumentsRemoveGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['documents.remove_group']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['documents.remove_group']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['documents.remove_group']['post']>[0]
            options?: Parameters<(typeof client)['documents.remove_group']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDocumentsRemoveGroupMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDocumentsGroupMembershipsMutationKey() {
  return ['documents.group_memberships', '/documents.group_memberships', 'POST'] as const
}

export function getPostDocumentsGroupMembershipsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['documents.group_memberships']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['documents.group_memberships']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['documents.group_memberships']['post']>[0]
      options?: Parameters<(typeof client)['documents.group_memberships']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDocumentsGroupMembershipsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['documents.group_memberships'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDocumentsGroupMemberships<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['documents.group_memberships']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['documents.group_memberships']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['documents.group_memberships']['post']>[0]
            options?: Parameters<(typeof client)['documents.group_memberships']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDocumentsGroupMembershipsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDocumentsEmptyTrashMutationKey() {
  return ['documents.empty_trash', '/documents.empty_trash', 'POST'] as const
}

export function getPostDocumentsEmptyTrashMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['documents.empty_trash']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['documents.empty_trash']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['documents.empty_trash']['post']>[0]
      options?: Parameters<(typeof client)['documents.empty_trash']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDocumentsEmptyTrashMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['documents.empty_trash'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDocumentsEmptyTrash<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['documents.empty_trash']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['documents.empty_trash']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client)['documents.empty_trash']['post']>[0]
            options?: Parameters<(typeof client)['documents.empty_trash']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDocumentsEmptyTrashMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostEventsListMutationKey() {
  return ['events.list', '/events.list', 'POST'] as const
}

export function getPostEventsListMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['events.list']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['events.list']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['events.list']['post']>[0]
      options?: Parameters<(typeof client)['events.list']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEventsListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['events.list'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEventsList<
  TError = Exclude<Awaited<ReturnType<(typeof client)['events.list']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['events.list']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['events.list']['post']>[0]
            options?: Parameters<(typeof client)['events.list']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostEventsListMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostFileOperationsInfoMutationKey() {
  return ['fileOperations.info', '/fileOperations.info', 'POST'] as const
}

export function getPostFileOperationsInfoMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['fileOperations.info']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['fileOperations.info']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['fileOperations.info']['post']>[0]
      options?: Parameters<(typeof client)['fileOperations.info']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFileOperationsInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['fileOperations.info'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFileOperationsInfo<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['fileOperations.info']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['fileOperations.info']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['fileOperations.info']['post']>[0]
            options?: Parameters<(typeof client)['fileOperations.info']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostFileOperationsInfoMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostFileOperationsDeleteMutationKey() {
  return ['fileOperations.delete', '/fileOperations.delete', 'POST'] as const
}

export function getPostFileOperationsDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['fileOperations.delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['fileOperations.delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['fileOperations.delete']['post']>[0]
      options?: Parameters<(typeof client)['fileOperations.delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFileOperationsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['fileOperations.delete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFileOperationsDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['fileOperations.delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['fileOperations.delete']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['fileOperations.delete']['post']>[0]
            options?: Parameters<(typeof client)['fileOperations.delete']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostFileOperationsDeleteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostFileOperationsRedirectMutationKey() {
  return ['fileOperations.redirect', '/fileOperations.redirect', 'POST'] as const
}

export function getPostFileOperationsRedirectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['fileOperations.redirect']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['fileOperations.redirect']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['fileOperations.redirect']['post']>[0]
      options?: Parameters<(typeof client)['fileOperations.redirect']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFileOperationsRedirectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['fileOperations.redirect'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFileOperationsRedirect<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['fileOperations.redirect']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['fileOperations.redirect']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['fileOperations.redirect']['post']>[0]
            options?: Parameters<(typeof client)['fileOperations.redirect']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostFileOperationsRedirectMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostFileOperationsListMutationKey() {
  return ['fileOperations.list', '/fileOperations.list', 'POST'] as const
}

export function getPostFileOperationsListMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['fileOperations.list']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['fileOperations.list']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['fileOperations.list']['post']>[0]
      options?: Parameters<(typeof client)['fileOperations.list']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFileOperationsListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['fileOperations.list'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFileOperationsList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['fileOperations.list']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['fileOperations.list']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['fileOperations.list']['post']>[0]
            options?: Parameters<(typeof client)['fileOperations.list']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostFileOperationsListMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGroupMembershipsListMutationKey() {
  return ['groupMemberships.list', '/groupMemberships.list', 'POST'] as const
}

export function getPostGroupMembershipsListMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['groupMemberships.list']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['groupMemberships.list']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['groupMemberships.list']['post']>[0]
      options?: Parameters<(typeof client)['groupMemberships.list']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupMembershipsListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['groupMemberships.list'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGroupMembershipsList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['groupMemberships.list']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['groupMemberships.list']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['groupMemberships.list']['post']>[0]
            options?: Parameters<(typeof client)['groupMemberships.list']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGroupMembershipsListMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGroupsInfoMutationKey() {
  return ['groups.info', '/groups.info', 'POST'] as const
}

export function getPostGroupsInfoMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['groups.info']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['groups.info']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['groups.info']['post']>[0]
      options?: Parameters<(typeof client)['groups.info']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupsInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['groups.info'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGroupsInfo<
  TError = Exclude<Awaited<ReturnType<(typeof client)['groups.info']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['groups.info']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['groups.info']['post']>[0]
            options?: Parameters<(typeof client)['groups.info']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGroupsInfoMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGroupsListMutationKey() {
  return ['groups.list', '/groups.list', 'POST'] as const
}

export function getPostGroupsListMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['groups.list']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['groups.list']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['groups.list']['post']>[0]
      options?: Parameters<(typeof client)['groups.list']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupsListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['groups.list'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGroupsList<
  TError = Exclude<Awaited<ReturnType<(typeof client)['groups.list']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['groups.list']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['groups.list']['post']>[0]
            options?: Parameters<(typeof client)['groups.list']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGroupsListMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGroupsCreateMutationKey() {
  return ['groups.create', '/groups.create', 'POST'] as const
}

export function getPostGroupsCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['groups.create']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['groups.create']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['groups.create']['post']>[0]
      options?: Parameters<(typeof client)['groups.create']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupsCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['groups.create'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGroupsCreate<
  TError = Exclude<Awaited<ReturnType<(typeof client)['groups.create']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['groups.create']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['groups.create']['post']>[0]
            options?: Parameters<(typeof client)['groups.create']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGroupsCreateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGroupsUpdateMutationKey() {
  return ['groups.update', '/groups.update', 'POST'] as const
}

export function getPostGroupsUpdateMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['groups.update']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['groups.update']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['groups.update']['post']>[0]
      options?: Parameters<(typeof client)['groups.update']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupsUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['groups.update'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGroupsUpdate<
  TError = Exclude<Awaited<ReturnType<(typeof client)['groups.update']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['groups.update']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['groups.update']['post']>[0]
            options?: Parameters<(typeof client)['groups.update']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGroupsUpdateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGroupsDeleteMutationKey() {
  return ['groups.delete', '/groups.delete', 'POST'] as const
}

export function getPostGroupsDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['groups.delete']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['groups.delete']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['groups.delete']['post']>[0]
      options?: Parameters<(typeof client)['groups.delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['groups.delete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGroupsDelete<
  TError = Exclude<Awaited<ReturnType<(typeof client)['groups.delete']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['groups.delete']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['groups.delete']['post']>[0]
            options?: Parameters<(typeof client)['groups.delete']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGroupsDeleteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGroupsMembershipsMutationKey() {
  return ['groups.memberships', '/groups.memberships', 'POST'] as const
}

export function getPostGroupsMembershipsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['groups.memberships']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['groups.memberships']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['groups.memberships']['post']>[0]
      options?: Parameters<(typeof client)['groups.memberships']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupsMembershipsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['groups.memberships'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGroupsMemberships<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['groups.memberships']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['groups.memberships']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['groups.memberships']['post']>[0]
            options?: Parameters<(typeof client)['groups.memberships']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGroupsMembershipsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGroupsAddUserMutationKey() {
  return ['groups.add_user', '/groups.add_user', 'POST'] as const
}

export function getPostGroupsAddUserMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['groups.add_user']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['groups.add_user']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['groups.add_user']['post']>[0]
      options?: Parameters<(typeof client)['groups.add_user']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupsAddUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['groups.add_user'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGroupsAddUser<
  TError = Exclude<Awaited<ReturnType<(typeof client)['groups.add_user']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['groups.add_user']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['groups.add_user']['post']>[0]
            options?: Parameters<(typeof client)['groups.add_user']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGroupsAddUserMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGroupsRemoveUserMutationKey() {
  return ['groups.remove_user', '/groups.remove_user', 'POST'] as const
}

export function getPostGroupsRemoveUserMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['groups.remove_user']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['groups.remove_user']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['groups.remove_user']['post']>[0]
      options?: Parameters<(typeof client)['groups.remove_user']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupsRemoveUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['groups.remove_user'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGroupsRemoveUser<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['groups.remove_user']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['groups.remove_user']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['groups.remove_user']['post']>[0]
            options?: Parameters<(typeof client)['groups.remove_user']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGroupsRemoveUserMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGroupsUpdateUserMutationKey() {
  return ['groups.update_user', '/groups.update_user', 'POST'] as const
}

export function getPostGroupsUpdateUserMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['groups.update_user']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['groups.update_user']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['groups.update_user']['post']>[0]
      options?: Parameters<(typeof client)['groups.update_user']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupsUpdateUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['groups.update_user'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGroupsUpdateUser<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['groups.update_user']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['groups.update_user']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['groups.update_user']['post']>[0]
            options?: Parameters<(typeof client)['groups.update_user']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGroupsUpdateUserMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostNotificationsListMutationKey() {
  return ['notifications.list', '/notifications.list', 'POST'] as const
}

export function getPostNotificationsListMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['notifications.list']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['notifications.list']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['notifications.list']['post']>[0]
      options?: Parameters<(typeof client)['notifications.list']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNotificationsListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['notifications.list'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostNotificationsList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['notifications.list']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['notifications.list']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['notifications.list']['post']>[0]
            options?: Parameters<(typeof client)['notifications.list']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNotificationsListMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostNotificationsUpdateMutationKey() {
  return ['notifications.update', '/notifications.update', 'POST'] as const
}

export function getPostNotificationsUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['notifications.update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['notifications.update']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['notifications.update']['post']>[0]
      options?: Parameters<(typeof client)['notifications.update']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNotificationsUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['notifications.update'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostNotificationsUpdate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['notifications.update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['notifications.update']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['notifications.update']['post']>[0]
            options?: Parameters<(typeof client)['notifications.update']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNotificationsUpdateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostNotificationsUpdateAllMutationKey() {
  return ['notifications.update_all', '/notifications.update_all', 'POST'] as const
}

export function getPostNotificationsUpdateAllMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['notifications.update_all']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['notifications.update_all']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['notifications.update_all']['post']>[0]
      options?: Parameters<(typeof client)['notifications.update_all']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNotificationsUpdateAllMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['notifications.update_all'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostNotificationsUpdateAll<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['notifications.update_all']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['notifications.update_all']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['notifications.update_all']['post']>[0]
            options?: Parameters<(typeof client)['notifications.update_all']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNotificationsUpdateAllMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOauthAuthenticationsListMutationKey() {
  return ['oauthAuthentications.list', '/oauthAuthentications.list', 'POST'] as const
}

export function getPostOauthAuthenticationsListMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['oauthAuthentications.list']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['oauthAuthentications.list']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['oauthAuthentications.list']['post']>[0]
      options?: Parameters<(typeof client)['oauthAuthentications.list']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauthAuthenticationsListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['oauthAuthentications.list'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOauthAuthenticationsList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['oauthAuthentications.list']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['oauthAuthentications.list']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['oauthAuthentications.list']['post']>[0]
            options?: Parameters<(typeof client)['oauthAuthentications.list']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOauthAuthenticationsListMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOauthAuthenticationsDeleteMutationKey() {
  return ['oauthAuthentications.delete', '/oauthAuthentications.delete', 'POST'] as const
}

export function getPostOauthAuthenticationsDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['oauthAuthentications.delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['oauthAuthentications.delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['oauthAuthentications.delete']['post']>[0]
      options?: Parameters<(typeof client)['oauthAuthentications.delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauthAuthenticationsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['oauthAuthentications.delete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOauthAuthenticationsDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['oauthAuthentications.delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['oauthAuthentications.delete']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['oauthAuthentications.delete']['post']>[0]
            options?: Parameters<(typeof client)['oauthAuthentications.delete']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOauthAuthenticationsDeleteMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOauthClientsInfoMutationKey() {
  return ['oauthClients.info', '/oauthClients.info', 'POST'] as const
}

export function getPostOauthClientsInfoMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['oauthClients.info']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['oauthClients.info']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['oauthClients.info']['post']>[0]
      options?: Parameters<(typeof client)['oauthClients.info']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauthClientsInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['oauthClients.info'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOauthClientsInfo<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['oauthClients.info']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['oauthClients.info']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['oauthClients.info']['post']>[0]
            options?: Parameters<(typeof client)['oauthClients.info']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOauthClientsInfoMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOauthClientsListMutationKey() {
  return ['oauthClients.list', '/oauthClients.list', 'POST'] as const
}

export function getPostOauthClientsListMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['oauthClients.list']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['oauthClients.list']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['oauthClients.list']['post']>[0]
      options?: Parameters<(typeof client)['oauthClients.list']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauthClientsListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['oauthClients.list'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOauthClientsList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['oauthClients.list']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['oauthClients.list']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['oauthClients.list']['post']>[0]
            options?: Parameters<(typeof client)['oauthClients.list']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOauthClientsListMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOauthClientsCreateMutationKey() {
  return ['oauthClients.create', '/oauthClients.create', 'POST'] as const
}

export function getPostOauthClientsCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['oauthClients.create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['oauthClients.create']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['oauthClients.create']['post']>[0]
      options?: Parameters<(typeof client)['oauthClients.create']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauthClientsCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['oauthClients.create'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOauthClientsCreate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['oauthClients.create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['oauthClients.create']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['oauthClients.create']['post']>[0]
            options?: Parameters<(typeof client)['oauthClients.create']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOauthClientsCreateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOauthClientsUpdateMutationKey() {
  return ['oauthClients.update', '/oauthClients.update', 'POST'] as const
}

export function getPostOauthClientsUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['oauthClients.update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['oauthClients.update']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['oauthClients.update']['post']>[0]
      options?: Parameters<(typeof client)['oauthClients.update']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauthClientsUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['oauthClients.update'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOauthClientsUpdate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['oauthClients.update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['oauthClients.update']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['oauthClients.update']['post']>[0]
            options?: Parameters<(typeof client)['oauthClients.update']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOauthClientsUpdateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOauthClientsRotateSecretMutationKey() {
  return ['oauthClients.rotate_secret', '/oauthClients.rotate_secret', 'POST'] as const
}

export function getPostOauthClientsRotateSecretMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['oauthClients.rotate_secret']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['oauthClients.rotate_secret']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['oauthClients.rotate_secret']['post']>[0]
      options?: Parameters<(typeof client)['oauthClients.rotate_secret']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauthClientsRotateSecretMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['oauthClients.rotate_secret'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOauthClientsRotateSecret<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['oauthClients.rotate_secret']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['oauthClients.rotate_secret']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['oauthClients.rotate_secret']['post']>[0]
            options?: Parameters<(typeof client)['oauthClients.rotate_secret']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOauthClientsRotateSecretMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOauthClientsDeleteMutationKey() {
  return ['oauthClients.delete', '/oauthClients.delete', 'POST'] as const
}

export function getPostOauthClientsDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['oauthClients.delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['oauthClients.delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['oauthClients.delete']['post']>[0]
      options?: Parameters<(typeof client)['oauthClients.delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauthClientsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['oauthClients.delete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOauthClientsDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['oauthClients.delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['oauthClients.delete']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['oauthClients.delete']['post']>[0]
            options?: Parameters<(typeof client)['oauthClients.delete']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOauthClientsDeleteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPinsCreateMutationKey() {
  return ['pins.create', '/pins.create', 'POST'] as const
}

export function getPostPinsCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['pins.create']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['pins.create']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['pins.create']['post']>[0]
      options?: Parameters<(typeof client)['pins.create']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPinsCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['pins.create'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPinsCreate<
  TError = Exclude<Awaited<ReturnType<(typeof client)['pins.create']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['pins.create']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['pins.create']['post']>[0]
            options?: Parameters<(typeof client)['pins.create']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPinsCreateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPinsInfoMutationKey() {
  return ['pins.info', '/pins.info', 'POST'] as const
}

export function getPostPinsInfoMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['pins.info']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['pins.info']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['pins.info']['post']>[0]
      options?: Parameters<(typeof client)['pins.info']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPinsInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['pins.info'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPinsInfo<
  TError = Exclude<Awaited<ReturnType<(typeof client)['pins.info']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['pins.info']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['pins.info']['post']>[0]
            options?: Parameters<(typeof client)['pins.info']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPinsInfoMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPinsListMutationKey() {
  return ['pins.list', '/pins.list', 'POST'] as const
}

export function getPostPinsListMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['pins.list']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['pins.list']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['pins.list']['post']>[0]
      options?: Parameters<(typeof client)['pins.list']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPinsListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['pins.list'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPinsList<
  TError = Exclude<Awaited<ReturnType<(typeof client)['pins.list']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['pins.list']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['pins.list']['post']>[0]
            options?: Parameters<(typeof client)['pins.list']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPinsListMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPinsUpdateMutationKey() {
  return ['pins.update', '/pins.update', 'POST'] as const
}

export function getPostPinsUpdateMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['pins.update']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['pins.update']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['pins.update']['post']>[0]
      options?: Parameters<(typeof client)['pins.update']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPinsUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['pins.update'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPinsUpdate<
  TError = Exclude<Awaited<ReturnType<(typeof client)['pins.update']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['pins.update']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['pins.update']['post']>[0]
            options?: Parameters<(typeof client)['pins.update']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPinsUpdateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPinsDeleteMutationKey() {
  return ['pins.delete', '/pins.delete', 'POST'] as const
}

export function getPostPinsDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['pins.delete']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['pins.delete']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['pins.delete']['post']>[0]
      options?: Parameters<(typeof client)['pins.delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPinsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['pins.delete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPinsDelete<
  TError = Exclude<Awaited<ReturnType<(typeof client)['pins.delete']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['pins.delete']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['pins.delete']['post']>[0]
            options?: Parameters<(typeof client)['pins.delete']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPinsDeleteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostReactionsListMutationKey() {
  return ['reactions.list', '/reactions.list', 'POST'] as const
}

export function getPostReactionsListMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['reactions.list']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['reactions.list']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['reactions.list']['post']>[0]
      options?: Parameters<(typeof client)['reactions.list']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReactionsListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['reactions.list'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostReactionsList<
  TError = Exclude<Awaited<ReturnType<(typeof client)['reactions.list']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['reactions.list']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['reactions.list']['post']>[0]
            options?: Parameters<(typeof client)['reactions.list']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostReactionsListMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostRevisionsInfoMutationKey() {
  return ['revisions.info', '/revisions.info', 'POST'] as const
}

export function getPostRevisionsInfoMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['revisions.info']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['revisions.info']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['revisions.info']['post']>[0]
      options?: Parameters<(typeof client)['revisions.info']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRevisionsInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['revisions.info'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRevisionsInfo<
  TError = Exclude<Awaited<ReturnType<(typeof client)['revisions.info']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['revisions.info']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['revisions.info']['post']>[0]
            options?: Parameters<(typeof client)['revisions.info']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRevisionsInfoMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostRevisionsListMutationKey() {
  return ['revisions.list', '/revisions.list', 'POST'] as const
}

export function getPostRevisionsListMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['revisions.list']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['revisions.list']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['revisions.list']['post']>[0]
      options?: Parameters<(typeof client)['revisions.list']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRevisionsListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['revisions.list'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRevisionsList<
  TError = Exclude<Awaited<ReturnType<(typeof client)['revisions.list']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['revisions.list']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['revisions.list']['post']>[0]
            options?: Parameters<(typeof client)['revisions.list']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRevisionsListMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostRevisionsUpdateMutationKey() {
  return ['revisions.update', '/revisions.update', 'POST'] as const
}

export function getPostRevisionsUpdateMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['revisions.update']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['revisions.update']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['revisions.update']['post']>[0]
      options?: Parameters<(typeof client)['revisions.update']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRevisionsUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['revisions.update'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRevisionsUpdate<
  TError = Exclude<Awaited<ReturnType<(typeof client)['revisions.update']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['revisions.update']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['revisions.update']['post']>[0]
            options?: Parameters<(typeof client)['revisions.update']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRevisionsUpdateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostRevisionsDeleteMutationKey() {
  return ['revisions.delete', '/revisions.delete', 'POST'] as const
}

export function getPostRevisionsDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['revisions.delete']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['revisions.delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['revisions.delete']['post']>[0]
      options?: Parameters<(typeof client)['revisions.delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRevisionsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['revisions.delete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRevisionsDelete<
  TError = Exclude<Awaited<ReturnType<(typeof client)['revisions.delete']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['revisions.delete']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['revisions.delete']['post']>[0]
            options?: Parameters<(typeof client)['revisions.delete']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRevisionsDeleteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostRevisionsExportMutationKey() {
  return ['revisions.export', '/revisions.export', 'POST'] as const
}

export function getPostRevisionsExportMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['revisions.export']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['revisions.export']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['revisions.export']['post']>[0]
      options?: Parameters<(typeof client)['revisions.export']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRevisionsExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['revisions.export'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRevisionsExport<
  TError = Exclude<Awaited<ReturnType<(typeof client)['revisions.export']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['revisions.export']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['revisions.export']['post']>[0]
            options?: Parameters<(typeof client)['revisions.export']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRevisionsExportMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSharesInfoMutationKey() {
  return ['shares.info', '/shares.info', 'POST'] as const
}

export function getPostSharesInfoMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['shares.info']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['shares.info']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['shares.info']['post']>[0]
      options?: Parameters<(typeof client)['shares.info']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSharesInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['shares.info'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSharesInfo<
  TError = Exclude<Awaited<ReturnType<(typeof client)['shares.info']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['shares.info']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['shares.info']['post']>[0]
            options?: Parameters<(typeof client)['shares.info']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSharesInfoMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSharesListMutationKey() {
  return ['shares.list', '/shares.list', 'POST'] as const
}

export function getPostSharesListMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['shares.list']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['shares.list']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['shares.list']['post']>[0]
      options?: Parameters<(typeof client)['shares.list']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSharesListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['shares.list'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSharesList<
  TError = Exclude<Awaited<ReturnType<(typeof client)['shares.list']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['shares.list']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['shares.list']['post']>[0]
            options?: Parameters<(typeof client)['shares.list']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSharesListMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSharesCreateMutationKey() {
  return ['shares.create', '/shares.create', 'POST'] as const
}

export function getPostSharesCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['shares.create']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['shares.create']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['shares.create']['post']>[0]
      options?: Parameters<(typeof client)['shares.create']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSharesCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['shares.create'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSharesCreate<
  TError = Exclude<Awaited<ReturnType<(typeof client)['shares.create']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['shares.create']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['shares.create']['post']>[0]
            options?: Parameters<(typeof client)['shares.create']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSharesCreateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSharesUpdateMutationKey() {
  return ['shares.update', '/shares.update', 'POST'] as const
}

export function getPostSharesUpdateMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['shares.update']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['shares.update']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['shares.update']['post']>[0]
      options?: Parameters<(typeof client)['shares.update']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSharesUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['shares.update'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSharesUpdate<
  TError = Exclude<Awaited<ReturnType<(typeof client)['shares.update']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['shares.update']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['shares.update']['post']>[0]
            options?: Parameters<(typeof client)['shares.update']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSharesUpdateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSharesRevokeMutationKey() {
  return ['shares.revoke', '/shares.revoke', 'POST'] as const
}

export function getPostSharesRevokeMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['shares.revoke']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['shares.revoke']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['shares.revoke']['post']>[0]
      options?: Parameters<(typeof client)['shares.revoke']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSharesRevokeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['shares.revoke'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSharesRevoke<
  TError = Exclude<Awaited<ReturnType<(typeof client)['shares.revoke']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['shares.revoke']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['shares.revoke']['post']>[0]
            options?: Parameters<(typeof client)['shares.revoke']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSharesRevokeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostStarsCreateMutationKey() {
  return ['stars.create', '/stars.create', 'POST'] as const
}

export function getPostStarsCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['stars.create']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['stars.create']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['stars.create']['post']>[0]
      options?: Parameters<(typeof client)['stars.create']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStarsCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['stars.create'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostStarsCreate<
  TError = Exclude<Awaited<ReturnType<(typeof client)['stars.create']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['stars.create']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['stars.create']['post']>[0]
            options?: Parameters<(typeof client)['stars.create']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostStarsCreateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostStarsListMutationKey() {
  return ['stars.list', '/stars.list', 'POST'] as const
}

export function getPostStarsListMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['stars.list']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['stars.list']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['stars.list']['post']>[0]
      options?: Parameters<(typeof client)['stars.list']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStarsListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['stars.list'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostStarsList<
  TError = Exclude<Awaited<ReturnType<(typeof client)['stars.list']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['stars.list']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['stars.list']['post']>[0]
            options?: Parameters<(typeof client)['stars.list']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostStarsListMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostStarsUpdateMutationKey() {
  return ['stars.update', '/stars.update', 'POST'] as const
}

export function getPostStarsUpdateMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['stars.update']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['stars.update']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['stars.update']['post']>[0]
      options?: Parameters<(typeof client)['stars.update']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStarsUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['stars.update'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostStarsUpdate<
  TError = Exclude<Awaited<ReturnType<(typeof client)['stars.update']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['stars.update']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['stars.update']['post']>[0]
            options?: Parameters<(typeof client)['stars.update']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostStarsUpdateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostStarsDeleteMutationKey() {
  return ['stars.delete', '/stars.delete', 'POST'] as const
}

export function getPostStarsDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['stars.delete']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['stars.delete']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['stars.delete']['post']>[0]
      options?: Parameters<(typeof client)['stars.delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStarsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['stars.delete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostStarsDelete<
  TError = Exclude<Awaited<ReturnType<(typeof client)['stars.delete']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['stars.delete']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['stars.delete']['post']>[0]
            options?: Parameters<(typeof client)['stars.delete']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostStarsDeleteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSubscriptionsListMutationKey() {
  return ['subscriptions.list', '/subscriptions.list', 'POST'] as const
}

export function getPostSubscriptionsListMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['subscriptions.list']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['subscriptions.list']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['subscriptions.list']['post']>[0]
      options?: Parameters<(typeof client)['subscriptions.list']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSubscriptionsListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['subscriptions.list'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSubscriptionsList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['subscriptions.list']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['subscriptions.list']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['subscriptions.list']['post']>[0]
            options?: Parameters<(typeof client)['subscriptions.list']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSubscriptionsListMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSubscriptionsInfoMutationKey() {
  return ['subscriptions.info', '/subscriptions.info', 'POST'] as const
}

export function getPostSubscriptionsInfoMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['subscriptions.info']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['subscriptions.info']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['subscriptions.info']['post']>[0]
      options?: Parameters<(typeof client)['subscriptions.info']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSubscriptionsInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['subscriptions.info'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSubscriptionsInfo<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['subscriptions.info']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['subscriptions.info']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['subscriptions.info']['post']>[0]
            options?: Parameters<(typeof client)['subscriptions.info']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSubscriptionsInfoMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSubscriptionsCreateMutationKey() {
  return ['subscriptions.create', '/subscriptions.create', 'POST'] as const
}

export function getPostSubscriptionsCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['subscriptions.create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['subscriptions.create']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['subscriptions.create']['post']>[0]
      options?: Parameters<(typeof client)['subscriptions.create']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSubscriptionsCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['subscriptions.create'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSubscriptionsCreate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['subscriptions.create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['subscriptions.create']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['subscriptions.create']['post']>[0]
            options?: Parameters<(typeof client)['subscriptions.create']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSubscriptionsCreateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSubscriptionsDeleteMutationKey() {
  return ['subscriptions.delete', '/subscriptions.delete', 'POST'] as const
}

export function getPostSubscriptionsDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['subscriptions.delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['subscriptions.delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['subscriptions.delete']['post']>[0]
      options?: Parameters<(typeof client)['subscriptions.delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSubscriptionsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['subscriptions.delete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSubscriptionsDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['subscriptions.delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['subscriptions.delete']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['subscriptions.delete']['post']>[0]
            options?: Parameters<(typeof client)['subscriptions.delete']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSubscriptionsDeleteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTemplatesCreateMutationKey() {
  return ['templates.create', '/templates.create', 'POST'] as const
}

export function getPostTemplatesCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['templates.create']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['templates.create']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['templates.create']['post']>[0]
      options?: Parameters<(typeof client)['templates.create']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTemplatesCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['templates.create'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTemplatesCreate<
  TError = Exclude<Awaited<ReturnType<(typeof client)['templates.create']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['templates.create']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['templates.create']['post']>[0]
            options?: Parameters<(typeof client)['templates.create']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTemplatesCreateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTemplatesListMutationKey() {
  return ['templates.list', '/templates.list', 'POST'] as const
}

export function getPostTemplatesListMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['templates.list']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['templates.list']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['templates.list']['post']>[0]
      options?: Parameters<(typeof client)['templates.list']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTemplatesListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['templates.list'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTemplatesList<
  TError = Exclude<Awaited<ReturnType<(typeof client)['templates.list']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['templates.list']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['templates.list']['post']>[0]
            options?: Parameters<(typeof client)['templates.list']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTemplatesListMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTemplatesInfoMutationKey() {
  return ['templates.info', '/templates.info', 'POST'] as const
}

export function getPostTemplatesInfoMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['templates.info']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['templates.info']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['templates.info']['post']>[0]
      options?: Parameters<(typeof client)['templates.info']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTemplatesInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['templates.info'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTemplatesInfo<
  TError = Exclude<Awaited<ReturnType<(typeof client)['templates.info']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['templates.info']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['templates.info']['post']>[0]
            options?: Parameters<(typeof client)['templates.info']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTemplatesInfoMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTemplatesUpdateMutationKey() {
  return ['templates.update', '/templates.update', 'POST'] as const
}

export function getPostTemplatesUpdateMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['templates.update']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['templates.update']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['templates.update']['post']>[0]
      options?: Parameters<(typeof client)['templates.update']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTemplatesUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['templates.update'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTemplatesUpdate<
  TError = Exclude<Awaited<ReturnType<(typeof client)['templates.update']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['templates.update']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['templates.update']['post']>[0]
            options?: Parameters<(typeof client)['templates.update']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTemplatesUpdateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTemplatesDeleteMutationKey() {
  return ['templates.delete', '/templates.delete', 'POST'] as const
}

export function getPostTemplatesDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['templates.delete']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['templates.delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['templates.delete']['post']>[0]
      options?: Parameters<(typeof client)['templates.delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTemplatesDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['templates.delete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTemplatesDelete<
  TError = Exclude<Awaited<ReturnType<(typeof client)['templates.delete']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['templates.delete']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['templates.delete']['post']>[0]
            options?: Parameters<(typeof client)['templates.delete']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTemplatesDeleteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTemplatesRestoreMutationKey() {
  return ['templates.restore', '/templates.restore', 'POST'] as const
}

export function getPostTemplatesRestoreMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['templates.restore']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['templates.restore']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['templates.restore']['post']>[0]
      options?: Parameters<(typeof client)['templates.restore']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTemplatesRestoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['templates.restore'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTemplatesRestore<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['templates.restore']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['templates.restore']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['templates.restore']['post']>[0]
            options?: Parameters<(typeof client)['templates.restore']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTemplatesRestoreMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTemplatesDuplicateMutationKey() {
  return ['templates.duplicate', '/templates.duplicate', 'POST'] as const
}

export function getPostTemplatesDuplicateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['templates.duplicate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['templates.duplicate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['templates.duplicate']['post']>[0]
      options?: Parameters<(typeof client)['templates.duplicate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTemplatesDuplicateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['templates.duplicate'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTemplatesDuplicate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['templates.duplicate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['templates.duplicate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['templates.duplicate']['post']>[0]
            options?: Parameters<(typeof client)['templates.duplicate']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTemplatesDuplicateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUserMembershipsListMutationKey() {
  return ['userMemberships.list', '/userMemberships.list', 'POST'] as const
}

export function getPostUserMembershipsListMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['userMemberships.list']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['userMemberships.list']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['userMemberships.list']['post']>[0]
      options?: Parameters<(typeof client)['userMemberships.list']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserMembershipsListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['userMemberships.list'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUserMembershipsList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['userMemberships.list']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['userMemberships.list']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['userMemberships.list']['post']>[0]
            options?: Parameters<(typeof client)['userMemberships.list']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUserMembershipsListMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUserMembershipsUpdateMutationKey() {
  return ['userMemberships.update', '/userMemberships.update', 'POST'] as const
}

export function getPostUserMembershipsUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['userMemberships.update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['userMemberships.update']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['userMemberships.update']['post']>[0]
      options?: Parameters<(typeof client)['userMemberships.update']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserMembershipsUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['userMemberships.update'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUserMembershipsUpdate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['userMemberships.update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['userMemberships.update']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['userMemberships.update']['post']>[0]
            options?: Parameters<(typeof client)['userMemberships.update']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUserMembershipsUpdateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUsersInviteMutationKey() {
  return ['users.invite', '/users.invite', 'POST'] as const
}

export function getPostUsersInviteMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['users.invite']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['users.invite']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['users.invite']['post']>[0]
      options?: Parameters<(typeof client)['users.invite']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersInviteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['users.invite'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsersInvite<
  TError = Exclude<Awaited<ReturnType<(typeof client)['users.invite']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['users.invite']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['users.invite']['post']>[0]
            options?: Parameters<(typeof client)['users.invite']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUsersInviteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUsersInfoMutationKey() {
  return ['users.info', '/users.info', 'POST'] as const
}

export function getPostUsersInfoMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['users.info']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['users.info']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['users.info']['post']>[0]
      options?: Parameters<(typeof client)['users.info']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['users.info'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsersInfo<
  TError = Exclude<Awaited<ReturnType<(typeof client)['users.info']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['users.info']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['users.info']['post']>[0]
            options?: Parameters<(typeof client)['users.info']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUsersInfoMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUsersListMutationKey() {
  return ['users.list', '/users.list', 'POST'] as const
}

export function getPostUsersListMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['users.list']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['users.list']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['users.list']['post']>[0]
      options?: Parameters<(typeof client)['users.list']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['users.list'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsersList<
  TError = Exclude<Awaited<ReturnType<(typeof client)['users.list']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['users.list']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['users.list']['post']>[0]
            options?: Parameters<(typeof client)['users.list']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUsersListMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUsersUpdateMutationKey() {
  return ['users.update', '/users.update', 'POST'] as const
}

export function getPostUsersUpdateMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['users.update']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['users.update']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['users.update']['post']>[0]
      options?: Parameters<(typeof client)['users.update']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['users.update'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsersUpdate<
  TError = Exclude<Awaited<ReturnType<(typeof client)['users.update']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['users.update']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['users.update']['post']>[0]
            options?: Parameters<(typeof client)['users.update']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUsersUpdateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUsersUpdateRoleMutationKey() {
  return ['users.update_role', '/users.update_role', 'POST'] as const
}

export function getPostUsersUpdateRoleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['users.update_role']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['users.update_role']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['users.update_role']['post']>[0]
      options?: Parameters<(typeof client)['users.update_role']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUpdateRoleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['users.update_role'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsersUpdateRole<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['users.update_role']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['users.update_role']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['users.update_role']['post']>[0]
            options?: Parameters<(typeof client)['users.update_role']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUsersUpdateRoleMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUsersSuspendMutationKey() {
  return ['users.suspend', '/users.suspend', 'POST'] as const
}

export function getPostUsersSuspendMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['users.suspend']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['users.suspend']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['users.suspend']['post']>[0]
      options?: Parameters<(typeof client)['users.suspend']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersSuspendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['users.suspend'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsersSuspend<
  TError = Exclude<Awaited<ReturnType<(typeof client)['users.suspend']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['users.suspend']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['users.suspend']['post']>[0]
            options?: Parameters<(typeof client)['users.suspend']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUsersSuspendMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUsersActivateMutationKey() {
  return ['users.activate', '/users.activate', 'POST'] as const
}

export function getPostUsersActivateMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['users.activate']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['users.activate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['users.activate']['post']>[0]
      options?: Parameters<(typeof client)['users.activate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersActivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['users.activate'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsersActivate<
  TError = Exclude<Awaited<ReturnType<(typeof client)['users.activate']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['users.activate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['users.activate']['post']>[0]
            options?: Parameters<(typeof client)['users.activate']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUsersActivateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUsersDeleteMutationKey() {
  return ['users.delete', '/users.delete', 'POST'] as const
}

export function getPostUsersDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['users.delete']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['users.delete']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['users.delete']['post']>[0]
      options?: Parameters<(typeof client)['users.delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['users.delete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsersDelete<
  TError = Exclude<Awaited<ReturnType<(typeof client)['users.delete']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['users.delete']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['users.delete']['post']>[0]
            options?: Parameters<(typeof client)['users.delete']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUsersDeleteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUsersResendInviteMutationKey() {
  return ['users.resendInvite', '/users.resendInvite', 'POST'] as const
}

export function getPostUsersResendInviteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['users.resendInvite']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['users.resendInvite']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['users.resendInvite']['post']>[0]
      options?: Parameters<(typeof client)['users.resendInvite']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersResendInviteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['users.resendInvite'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsersResendInvite<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['users.resendInvite']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['users.resendInvite']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['users.resendInvite']['post']>[0]
            options?: Parameters<(typeof client)['users.resendInvite']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUsersResendInviteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUsersNotificationsSubscribeMutationKey() {
  return ['users.notificationsSubscribe', '/users.notificationsSubscribe', 'POST'] as const
}

export function getPostUsersNotificationsSubscribeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['users.notificationsSubscribe']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['users.notificationsSubscribe']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['users.notificationsSubscribe']['post']>[0]
      options?: Parameters<(typeof client)['users.notificationsSubscribe']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersNotificationsSubscribeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['users.notificationsSubscribe'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsersNotificationsSubscribe<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['users.notificationsSubscribe']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['users.notificationsSubscribe']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['users.notificationsSubscribe']['post']>[0]
            options?: Parameters<(typeof client)['users.notificationsSubscribe']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUsersNotificationsSubscribeMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUsersNotificationsUnsubscribeMutationKey() {
  return ['users.notificationsUnsubscribe', '/users.notificationsUnsubscribe', 'POST'] as const
}

export function getPostUsersNotificationsUnsubscribeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['users.notificationsUnsubscribe']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['users.notificationsUnsubscribe']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['users.notificationsUnsubscribe']['post']>[0]
      options?: Parameters<(typeof client)['users.notificationsUnsubscribe']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersNotificationsUnsubscribeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['users.notificationsUnsubscribe'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsersNotificationsUnsubscribe<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['users.notificationsUnsubscribe']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['users.notificationsUnsubscribe']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['users.notificationsUnsubscribe']['post']>[0]
            options?: Parameters<(typeof client)['users.notificationsUnsubscribe']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUsersNotificationsUnsubscribeMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostViewsListMutationKey() {
  return ['views.list', '/views.list', 'POST'] as const
}

export function getPostViewsListMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['views.list']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['views.list']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['views.list']['post']>[0]
      options?: Parameters<(typeof client)['views.list']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostViewsListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['views.list'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostViewsList<
  TError = Exclude<Awaited<ReturnType<(typeof client)['views.list']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['views.list']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['views.list']['post']>[0]
            options?: Parameters<(typeof client)['views.list']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostViewsListMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostWebhookSubscriptionsListMutationKey() {
  return ['webhookSubscriptions.list', '/webhookSubscriptions.list', 'POST'] as const
}

export function getPostWebhookSubscriptionsListMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['webhookSubscriptions.list']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['webhookSubscriptions.list']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['webhookSubscriptions.list']['post']>[0]
      options?: Parameters<(typeof client)['webhookSubscriptions.list']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhookSubscriptionsListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['webhookSubscriptions.list'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostWebhookSubscriptionsList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['webhookSubscriptions.list']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['webhookSubscriptions.list']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['webhookSubscriptions.list']['post']>[0]
            options?: Parameters<(typeof client)['webhookSubscriptions.list']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostWebhookSubscriptionsListMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostWebhookSubscriptionsCreateMutationKey() {
  return ['webhookSubscriptions.create', '/webhookSubscriptions.create', 'POST'] as const
}

export function getPostWebhookSubscriptionsCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['webhookSubscriptions.create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['webhookSubscriptions.create']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['webhookSubscriptions.create']['post']>[0]
      options?: Parameters<(typeof client)['webhookSubscriptions.create']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhookSubscriptionsCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['webhookSubscriptions.create'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostWebhookSubscriptionsCreate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['webhookSubscriptions.create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['webhookSubscriptions.create']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['webhookSubscriptions.create']['post']>[0]
            options?: Parameters<(typeof client)['webhookSubscriptions.create']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostWebhookSubscriptionsCreateMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostWebhookSubscriptionsUpdateMutationKey() {
  return ['webhookSubscriptions.update', '/webhookSubscriptions.update', 'POST'] as const
}

export function getPostWebhookSubscriptionsUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['webhookSubscriptions.update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['webhookSubscriptions.update']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['webhookSubscriptions.update']['post']>[0]
      options?: Parameters<(typeof client)['webhookSubscriptions.update']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhookSubscriptionsUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['webhookSubscriptions.update'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostWebhookSubscriptionsUpdate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['webhookSubscriptions.update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['webhookSubscriptions.update']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['webhookSubscriptions.update']['post']>[0]
            options?: Parameters<(typeof client)['webhookSubscriptions.update']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostWebhookSubscriptionsUpdateMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostWebhookSubscriptionsDeleteMutationKey() {
  return ['webhookSubscriptions.delete', '/webhookSubscriptions.delete', 'POST'] as const
}

export function getPostWebhookSubscriptionsDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['webhookSubscriptions.delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['webhookSubscriptions.delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['webhookSubscriptions.delete']['post']>[0]
      options?: Parameters<(typeof client)['webhookSubscriptions.delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhookSubscriptionsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['webhookSubscriptions.delete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostWebhookSubscriptionsDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['webhookSubscriptions.delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['webhookSubscriptions.delete']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['webhookSubscriptions.delete']['post']>[0]
            options?: Parameters<(typeof client)['webhookSubscriptions.delete']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostWebhookSubscriptionsDeleteMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
