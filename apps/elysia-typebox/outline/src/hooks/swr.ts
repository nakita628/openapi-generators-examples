import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostAccessRequestsCreateKey() {
  return ['accessRequests.create', '/accessRequests.create', 'POST'] as const
}

export function usePostAccessRequestsCreate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['accessRequests.create']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['accessRequests.create']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['accessRequests.create']['post']>[0]
      options?: Parameters<(typeof client)['accessRequests.create']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccessRequestsCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['accessRequests.create']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['accessRequests.create']['post']>[0]
        options?: Parameters<(typeof client)['accessRequests.create']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['accessRequests.create']['post']>[0]
            options?: Parameters<(typeof client)['accessRequests.create']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['accessRequests.create'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccessRequestsInfoKey() {
  return ['accessRequests.info', '/accessRequests.info', 'POST'] as const
}

export function usePostAccessRequestsInfo<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['accessRequests.info']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['accessRequests.info']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['accessRequests.info']['post']>[0]
      options?: Parameters<(typeof client)['accessRequests.info']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccessRequestsInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['accessRequests.info']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['accessRequests.info']['post']>[0]
        options?: Parameters<(typeof client)['accessRequests.info']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['accessRequests.info']['post']>[0]
            options?: Parameters<(typeof client)['accessRequests.info']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['accessRequests.info'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccessRequestsApproveKey() {
  return ['accessRequests.approve', '/accessRequests.approve', 'POST'] as const
}

export function usePostAccessRequestsApprove<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['accessRequests.approve']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['accessRequests.approve']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['accessRequests.approve']['post']>[0]
      options?: Parameters<(typeof client)['accessRequests.approve']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccessRequestsApproveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['accessRequests.approve']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['accessRequests.approve']['post']>[0]
        options?: Parameters<(typeof client)['accessRequests.approve']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['accessRequests.approve']['post']>[0]
            options?: Parameters<(typeof client)['accessRequests.approve']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['accessRequests.approve'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccessRequestsDismissKey() {
  return ['accessRequests.dismiss', '/accessRequests.dismiss', 'POST'] as const
}

export function usePostAccessRequestsDismiss<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['accessRequests.dismiss']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['accessRequests.dismiss']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['accessRequests.dismiss']['post']>[0]
      options?: Parameters<(typeof client)['accessRequests.dismiss']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccessRequestsDismissKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['accessRequests.dismiss']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['accessRequests.dismiss']['post']>[0]
        options?: Parameters<(typeof client)['accessRequests.dismiss']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['accessRequests.dismiss']['post']>[0]
            options?: Parameters<(typeof client)['accessRequests.dismiss']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['accessRequests.dismiss'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiKeysCreateKey() {
  return ['apiKeys.create', '/apiKeys.create', 'POST'] as const
}

export function usePostApiKeysCreate<
  TError = Exclude<Awaited<ReturnType<(typeof client)['apiKeys.create']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['apiKeys.create']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['apiKeys.create']['post']>[0]
      options?: Parameters<(typeof client)['apiKeys.create']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiKeysCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['apiKeys.create']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['apiKeys.create']['post']>[0]
        options?: Parameters<(typeof client)['apiKeys.create']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['apiKeys.create']['post']>[0]
            options?: Parameters<(typeof client)['apiKeys.create']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['apiKeys.create'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiKeysListKey() {
  return ['apiKeys.list', '/apiKeys.list', 'POST'] as const
}

export function usePostApiKeysList<
  TError = Exclude<Awaited<ReturnType<(typeof client)['apiKeys.list']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['apiKeys.list']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['apiKeys.list']['post']>[0]
      options?: Parameters<(typeof client)['apiKeys.list']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiKeysListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['apiKeys.list']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['apiKeys.list']['post']>[0]
        options?: Parameters<(typeof client)['apiKeys.list']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['apiKeys.list']['post']>[0]
            options?: Parameters<(typeof client)['apiKeys.list']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['apiKeys.list'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiKeysDeleteKey() {
  return ['apiKeys.delete', '/apiKeys.delete', 'POST'] as const
}

export function usePostApiKeysDelete<
  TError = Exclude<Awaited<ReturnType<(typeof client)['apiKeys.delete']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['apiKeys.delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['apiKeys.delete']['post']>[0]
      options?: Parameters<(typeof client)['apiKeys.delete']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiKeysDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['apiKeys.delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['apiKeys.delete']['post']>[0]
        options?: Parameters<(typeof client)['apiKeys.delete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['apiKeys.delete']['post']>[0]
            options?: Parameters<(typeof client)['apiKeys.delete']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['apiKeys.delete'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAttachmentsCreateKey() {
  return ['attachments.create', '/attachments.create', 'POST'] as const
}

export function usePostAttachmentsCreate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['attachments.create']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['attachments.create']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['attachments.create']['post']>[0]
      options?: Parameters<(typeof client)['attachments.create']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAttachmentsCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['attachments.create']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['attachments.create']['post']>[0]
        options?: Parameters<(typeof client)['attachments.create']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['attachments.create']['post']>[0]
            options?: Parameters<(typeof client)['attachments.create']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['attachments.create'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAttachmentsRedirectKey() {
  return ['attachments.redirect', '/attachments.redirect', 'POST'] as const
}

export function usePostAttachmentsRedirect<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['attachments.redirect']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['attachments.redirect']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['attachments.redirect']['post']>[0]
      options?: Parameters<(typeof client)['attachments.redirect']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAttachmentsRedirectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['attachments.redirect']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['attachments.redirect']['post']>[0]
        options?: Parameters<(typeof client)['attachments.redirect']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['attachments.redirect']['post']>[0]
            options?: Parameters<(typeof client)['attachments.redirect']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['attachments.redirect'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAttachmentsDeleteKey() {
  return ['attachments.delete', '/attachments.delete', 'POST'] as const
}

export function usePostAttachmentsDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['attachments.delete']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['attachments.delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['attachments.delete']['post']>[0]
      options?: Parameters<(typeof client)['attachments.delete']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAttachmentsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['attachments.delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['attachments.delete']['post']>[0]
        options?: Parameters<(typeof client)['attachments.delete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['attachments.delete']['post']>[0]
            options?: Parameters<(typeof client)['attachments.delete']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['attachments.delete'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAttachmentsListKey() {
  return ['attachments.list', '/attachments.list', 'POST'] as const
}

export function usePostAttachmentsList<
  TError = Exclude<Awaited<ReturnType<(typeof client)['attachments.list']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['attachments.list']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['attachments.list']['post']>[0]
      options?: Parameters<(typeof client)['attachments.list']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAttachmentsListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['attachments.list']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['attachments.list']['post']>[0]
        options?: Parameters<(typeof client)['attachments.list']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['attachments.list']['post']>[0]
            options?: Parameters<(typeof client)['attachments.list']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['attachments.list'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAttachmentsCreateFromUrlKey() {
  return ['attachments.createFromUrl', '/attachments.createFromUrl', 'POST'] as const
}

export function usePostAttachmentsCreateFromUrl<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['attachments.createFromUrl']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['attachments.createFromUrl']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['attachments.createFromUrl']['post']>[0]
      options?: Parameters<(typeof client)['attachments.createFromUrl']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAttachmentsCreateFromUrlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['attachments.createFromUrl']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['attachments.createFromUrl']['post']>[0]
        options?: Parameters<(typeof client)['attachments.createFromUrl']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['attachments.createFromUrl']['post']>[0]
            options?: Parameters<(typeof client)['attachments.createFromUrl']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['attachments.createFromUrl'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAuthInfoKey() {
  return ['auth.info', '/auth.info', 'POST'] as const
}

export function usePostAuthInfo<
  TError = Exclude<Awaited<ReturnType<(typeof client)['auth.info']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['auth.info']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['auth.info']['post']>[0]
      options?: Parameters<(typeof client)['auth.info']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['auth.info']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['auth.info']['post']>[0]
        options?: Parameters<(typeof client)['auth.info']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['auth.info']['post']>[0]
            options?: Parameters<(typeof client)['auth.info']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['auth.info'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAuthConfigKey() {
  return ['auth.config', '/auth.config', 'POST'] as const
}

export function usePostAuthConfig<
  TError = Exclude<Awaited<ReturnType<(typeof client)['auth.config']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['auth.config']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['auth.config']['post']>[0]
      options?: Parameters<(typeof client)['auth.config']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['auth.config']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['auth.config']['post']>[0]
        options?: Parameters<(typeof client)['auth.config']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['auth.config']['post']>[0]
            options?: Parameters<(typeof client)['auth.config']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['auth.config'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAuthDeleteKey() {
  return ['auth.delete', '/auth.delete', 'POST'] as const
}

export function usePostAuthDelete<
  TError = Exclude<Awaited<ReturnType<(typeof client)['auth.delete']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['auth.delete']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['auth.delete']['post']>[0]
      options?: Parameters<(typeof client)['auth.delete']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['auth.delete']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['auth.delete']['post']>[0]
        options?: Parameters<(typeof client)['auth.delete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['auth.delete']['post']>[0]
            options?: Parameters<(typeof client)['auth.delete']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['auth.delete'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCollectionsInfoKey() {
  return ['collections.info', '/collections.info', 'POST'] as const
}

export function usePostCollectionsInfo<
  TError = Exclude<Awaited<ReturnType<(typeof client)['collections.info']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['collections.info']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['collections.info']['post']>[0]
      options?: Parameters<(typeof client)['collections.info']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCollectionsInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['collections.info']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['collections.info']['post']>[0]
        options?: Parameters<(typeof client)['collections.info']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['collections.info']['post']>[0]
            options?: Parameters<(typeof client)['collections.info']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['collections.info'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCollectionsDocumentsKey() {
  return ['collections.documents', '/collections.documents', 'POST'] as const
}

export function usePostCollectionsDocuments<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['collections.documents']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['collections.documents']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['collections.documents']['post']>[0]
      options?: Parameters<(typeof client)['collections.documents']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCollectionsDocumentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['collections.documents']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['collections.documents']['post']>[0]
        options?: Parameters<(typeof client)['collections.documents']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['collections.documents']['post']>[0]
            options?: Parameters<(typeof client)['collections.documents']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['collections.documents'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCollectionsListKey() {
  return ['collections.list', '/collections.list', 'POST'] as const
}

export function usePostCollectionsList<
  TError = Exclude<Awaited<ReturnType<(typeof client)['collections.list']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['collections.list']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['collections.list']['post']>[0]
      options?: Parameters<(typeof client)['collections.list']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCollectionsListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['collections.list']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['collections.list']['post']>[0]
        options?: Parameters<(typeof client)['collections.list']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['collections.list']['post']>[0]
            options?: Parameters<(typeof client)['collections.list']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['collections.list'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCollectionsCreateKey() {
  return ['collections.create', '/collections.create', 'POST'] as const
}

export function usePostCollectionsCreate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['collections.create']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['collections.create']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['collections.create']['post']>[0]
      options?: Parameters<(typeof client)['collections.create']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCollectionsCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['collections.create']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['collections.create']['post']>[0]
        options?: Parameters<(typeof client)['collections.create']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['collections.create']['post']>[0]
            options?: Parameters<(typeof client)['collections.create']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['collections.create'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCollectionsDuplicateKey() {
  return ['collections.duplicate', '/collections.duplicate', 'POST'] as const
}

export function usePostCollectionsDuplicate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['collections.duplicate']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['collections.duplicate']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['collections.duplicate']['post']>[0]
      options?: Parameters<(typeof client)['collections.duplicate']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCollectionsDuplicateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['collections.duplicate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['collections.duplicate']['post']>[0]
        options?: Parameters<(typeof client)['collections.duplicate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['collections.duplicate']['post']>[0]
            options?: Parameters<(typeof client)['collections.duplicate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['collections.duplicate'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCollectionsUpdateKey() {
  return ['collections.update', '/collections.update', 'POST'] as const
}

export function usePostCollectionsUpdate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['collections.update']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['collections.update']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['collections.update']['post']>[0]
      options?: Parameters<(typeof client)['collections.update']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCollectionsUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['collections.update']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['collections.update']['post']>[0]
        options?: Parameters<(typeof client)['collections.update']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['collections.update']['post']>[0]
            options?: Parameters<(typeof client)['collections.update']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['collections.update'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCollectionsAddUserKey() {
  return ['collections.add_user', '/collections.add_user', 'POST'] as const
}

export function usePostCollectionsAddUser<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['collections.add_user']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['collections.add_user']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['collections.add_user']['post']>[0]
      options?: Parameters<(typeof client)['collections.add_user']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCollectionsAddUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['collections.add_user']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['collections.add_user']['post']>[0]
        options?: Parameters<(typeof client)['collections.add_user']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['collections.add_user']['post']>[0]
            options?: Parameters<(typeof client)['collections.add_user']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['collections.add_user'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCollectionsRemoveUserKey() {
  return ['collections.remove_user', '/collections.remove_user', 'POST'] as const
}

export function usePostCollectionsRemoveUser<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['collections.remove_user']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['collections.remove_user']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['collections.remove_user']['post']>[0]
      options?: Parameters<(typeof client)['collections.remove_user']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCollectionsRemoveUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['collections.remove_user']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['collections.remove_user']['post']>[0]
        options?: Parameters<(typeof client)['collections.remove_user']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['collections.remove_user']['post']>[0]
            options?: Parameters<(typeof client)['collections.remove_user']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['collections.remove_user'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCollectionsMembershipsKey() {
  return ['collections.memberships', '/collections.memberships', 'POST'] as const
}

export function usePostCollectionsMemberships<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['collections.memberships']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['collections.memberships']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['collections.memberships']['post']>[0]
      options?: Parameters<(typeof client)['collections.memberships']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCollectionsMembershipsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['collections.memberships']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['collections.memberships']['post']>[0]
        options?: Parameters<(typeof client)['collections.memberships']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['collections.memberships']['post']>[0]
            options?: Parameters<(typeof client)['collections.memberships']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['collections.memberships'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCollectionsAddGroupKey() {
  return ['collections.add_group', '/collections.add_group', 'POST'] as const
}

export function usePostCollectionsAddGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['collections.add_group']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['collections.add_group']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['collections.add_group']['post']>[0]
      options?: Parameters<(typeof client)['collections.add_group']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCollectionsAddGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['collections.add_group']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['collections.add_group']['post']>[0]
        options?: Parameters<(typeof client)['collections.add_group']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['collections.add_group']['post']>[0]
            options?: Parameters<(typeof client)['collections.add_group']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['collections.add_group'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCollectionsRemoveGroupKey() {
  return ['collections.remove_group', '/collections.remove_group', 'POST'] as const
}

export function usePostCollectionsRemoveGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['collections.remove_group']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['collections.remove_group']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['collections.remove_group']['post']>[0]
      options?: Parameters<(typeof client)['collections.remove_group']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCollectionsRemoveGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['collections.remove_group']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['collections.remove_group']['post']>[0]
        options?: Parameters<(typeof client)['collections.remove_group']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['collections.remove_group']['post']>[0]
            options?: Parameters<(typeof client)['collections.remove_group']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['collections.remove_group'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCollectionsGroupMembershipsKey() {
  return ['collections.group_memberships', '/collections.group_memberships', 'POST'] as const
}

export function usePostCollectionsGroupMemberships<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['collections.group_memberships']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['collections.group_memberships']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['collections.group_memberships']['post']>[0]
      options?: Parameters<(typeof client)['collections.group_memberships']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCollectionsGroupMembershipsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['collections.group_memberships']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['collections.group_memberships']['post']>[0]
        options?: Parameters<(typeof client)['collections.group_memberships']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['collections.group_memberships']['post']>[0]
            options?: Parameters<(typeof client)['collections.group_memberships']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['collections.group_memberships'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCollectionsDeleteKey() {
  return ['collections.delete', '/collections.delete', 'POST'] as const
}

export function usePostCollectionsDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['collections.delete']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['collections.delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['collections.delete']['post']>[0]
      options?: Parameters<(typeof client)['collections.delete']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCollectionsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['collections.delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['collections.delete']['post']>[0]
        options?: Parameters<(typeof client)['collections.delete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['collections.delete']['post']>[0]
            options?: Parameters<(typeof client)['collections.delete']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['collections.delete'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCollectionsExportKey() {
  return ['collections.export', '/collections.export', 'POST'] as const
}

export function usePostCollectionsExport<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['collections.export']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['collections.export']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['collections.export']['post']>[0]
      options?: Parameters<(typeof client)['collections.export']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCollectionsExportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['collections.export']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['collections.export']['post']>[0]
        options?: Parameters<(typeof client)['collections.export']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['collections.export']['post']>[0]
            options?: Parameters<(typeof client)['collections.export']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['collections.export'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCollectionsExportAllKey() {
  return ['collections.export_all', '/collections.export_all', 'POST'] as const
}

export function usePostCollectionsExportAll<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['collections.export_all']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['collections.export_all']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['collections.export_all']['post']>[0]
      options?: Parameters<(typeof client)['collections.export_all']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCollectionsExportAllKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['collections.export_all']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['collections.export_all']['post']>[0]
        options?: Parameters<(typeof client)['collections.export_all']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['collections.export_all']['post']>[0]
            options?: Parameters<(typeof client)['collections.export_all']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['collections.export_all'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCollectionsArchiveKey() {
  return ['collections.archive', '/collections.archive', 'POST'] as const
}

export function usePostCollectionsArchive<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['collections.archive']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['collections.archive']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['collections.archive']['post']>[0]
      options?: Parameters<(typeof client)['collections.archive']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCollectionsArchiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['collections.archive']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['collections.archive']['post']>[0]
        options?: Parameters<(typeof client)['collections.archive']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['collections.archive']['post']>[0]
            options?: Parameters<(typeof client)['collections.archive']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['collections.archive'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCollectionsRestoreKey() {
  return ['collections.restore', '/collections.restore', 'POST'] as const
}

export function usePostCollectionsRestore<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['collections.restore']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['collections.restore']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['collections.restore']['post']>[0]
      options?: Parameters<(typeof client)['collections.restore']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCollectionsRestoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['collections.restore']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['collections.restore']['post']>[0]
        options?: Parameters<(typeof client)['collections.restore']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['collections.restore']['post']>[0]
            options?: Parameters<(typeof client)['collections.restore']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['collections.restore'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCollectionsMoveKey() {
  return ['collections.move', '/collections.move', 'POST'] as const
}

export function usePostCollectionsMove<
  TError = Exclude<Awaited<ReturnType<(typeof client)['collections.move']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['collections.move']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['collections.move']['post']>[0]
      options?: Parameters<(typeof client)['collections.move']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCollectionsMoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['collections.move']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['collections.move']['post']>[0]
        options?: Parameters<(typeof client)['collections.move']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['collections.move']['post']>[0]
            options?: Parameters<(typeof client)['collections.move']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['collections.move'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCollectionsImportKey() {
  return ['collections.import', '/collections.import', 'POST'] as const
}

export function usePostCollectionsImport<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['collections.import']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['collections.import']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['collections.import']['post']>[0]
      options?: Parameters<(typeof client)['collections.import']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCollectionsImportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['collections.import']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['collections.import']['post']>[0]
        options?: Parameters<(typeof client)['collections.import']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['collections.import']['post']>[0]
            options?: Parameters<(typeof client)['collections.import']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['collections.import'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCommentsCreateKey() {
  return ['comments.create', '/comments.create', 'POST'] as const
}

export function usePostCommentsCreate<
  TError = Exclude<Awaited<ReturnType<(typeof client)['comments.create']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['comments.create']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['comments.create']['post']>[0]
      options?: Parameters<(typeof client)['comments.create']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCommentsCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['comments.create']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['comments.create']['post']>[0]
        options?: Parameters<(typeof client)['comments.create']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['comments.create']['post']>[0]
            options?: Parameters<(typeof client)['comments.create']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['comments.create'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCommentsInfoKey() {
  return ['comments.info', '/comments.info', 'POST'] as const
}

export function usePostCommentsInfo<
  TError = Exclude<Awaited<ReturnType<(typeof client)['comments.info']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['comments.info']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['comments.info']['post']>[0]
      options?: Parameters<(typeof client)['comments.info']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCommentsInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['comments.info']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['comments.info']['post']>[0]
        options?: Parameters<(typeof client)['comments.info']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['comments.info']['post']>[0]
            options?: Parameters<(typeof client)['comments.info']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['comments.info'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCommentsUpdateKey() {
  return ['comments.update', '/comments.update', 'POST'] as const
}

export function usePostCommentsUpdate<
  TError = Exclude<Awaited<ReturnType<(typeof client)['comments.update']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['comments.update']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['comments.update']['post']>[0]
      options?: Parameters<(typeof client)['comments.update']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCommentsUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['comments.update']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['comments.update']['post']>[0]
        options?: Parameters<(typeof client)['comments.update']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['comments.update']['post']>[0]
            options?: Parameters<(typeof client)['comments.update']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['comments.update'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCommentsDeleteKey() {
  return ['comments.delete', '/comments.delete', 'POST'] as const
}

export function usePostCommentsDelete<
  TError = Exclude<Awaited<ReturnType<(typeof client)['comments.delete']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['comments.delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['comments.delete']['post']>[0]
      options?: Parameters<(typeof client)['comments.delete']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCommentsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['comments.delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['comments.delete']['post']>[0]
        options?: Parameters<(typeof client)['comments.delete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['comments.delete']['post']>[0]
            options?: Parameters<(typeof client)['comments.delete']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['comments.delete'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCommentsListKey() {
  return ['comments.list', '/comments.list', 'POST'] as const
}

export function usePostCommentsList<
  TError = Exclude<Awaited<ReturnType<(typeof client)['comments.list']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['comments.list']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['comments.list']['post']>[0]
      options?: Parameters<(typeof client)['comments.list']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCommentsListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['comments.list']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['comments.list']['post']>[0]
        options?: Parameters<(typeof client)['comments.list']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['comments.list']['post']>[0]
            options?: Parameters<(typeof client)['comments.list']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['comments.list'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCommentsResolveKey() {
  return ['comments.resolve', '/comments.resolve', 'POST'] as const
}

export function usePostCommentsResolve<
  TError = Exclude<Awaited<ReturnType<(typeof client)['comments.resolve']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['comments.resolve']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['comments.resolve']['post']>[0]
      options?: Parameters<(typeof client)['comments.resolve']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCommentsResolveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['comments.resolve']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['comments.resolve']['post']>[0]
        options?: Parameters<(typeof client)['comments.resolve']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['comments.resolve']['post']>[0]
            options?: Parameters<(typeof client)['comments.resolve']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['comments.resolve'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCommentsUnresolveKey() {
  return ['comments.unresolve', '/comments.unresolve', 'POST'] as const
}

export function usePostCommentsUnresolve<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['comments.unresolve']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['comments.unresolve']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['comments.unresolve']['post']>[0]
      options?: Parameters<(typeof client)['comments.unresolve']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCommentsUnresolveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['comments.unresolve']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['comments.unresolve']['post']>[0]
        options?: Parameters<(typeof client)['comments.unresolve']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['comments.unresolve']['post']>[0]
            options?: Parameters<(typeof client)['comments.unresolve']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['comments.unresolve'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCommentsAddReactionKey() {
  return ['comments.add_reaction', '/comments.add_reaction', 'POST'] as const
}

export function usePostCommentsAddReaction<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['comments.add_reaction']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['comments.add_reaction']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['comments.add_reaction']['post']>[0]
      options?: Parameters<(typeof client)['comments.add_reaction']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCommentsAddReactionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['comments.add_reaction']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['comments.add_reaction']['post']>[0]
        options?: Parameters<(typeof client)['comments.add_reaction']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['comments.add_reaction']['post']>[0]
            options?: Parameters<(typeof client)['comments.add_reaction']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['comments.add_reaction'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCommentsRemoveReactionKey() {
  return ['comments.remove_reaction', '/comments.remove_reaction', 'POST'] as const
}

export function usePostCommentsRemoveReaction<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['comments.remove_reaction']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['comments.remove_reaction']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['comments.remove_reaction']['post']>[0]
      options?: Parameters<(typeof client)['comments.remove_reaction']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCommentsRemoveReactionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['comments.remove_reaction']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['comments.remove_reaction']['post']>[0]
        options?: Parameters<(typeof client)['comments.remove_reaction']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['comments.remove_reaction']['post']>[0]
            options?: Parameters<(typeof client)['comments.remove_reaction']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['comments.remove_reaction'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDataAttributesInfoKey() {
  return ['dataAttributes.info', '/dataAttributes.info', 'POST'] as const
}

export function usePostDataAttributesInfo<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dataAttributes.info']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['dataAttributes.info']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['dataAttributes.info']['post']>[0]
      options?: Parameters<(typeof client)['dataAttributes.info']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDataAttributesInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['dataAttributes.info']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['dataAttributes.info']['post']>[0]
        options?: Parameters<(typeof client)['dataAttributes.info']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['dataAttributes.info']['post']>[0]
            options?: Parameters<(typeof client)['dataAttributes.info']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['dataAttributes.info'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDataAttributesListKey() {
  return ['dataAttributes.list', '/dataAttributes.list', 'POST'] as const
}

export function usePostDataAttributesList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dataAttributes.list']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['dataAttributes.list']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['dataAttributes.list']['post']>[0]
      options?: Parameters<(typeof client)['dataAttributes.list']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDataAttributesListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['dataAttributes.list']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['dataAttributes.list']['post']>[0]
        options?: Parameters<(typeof client)['dataAttributes.list']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['dataAttributes.list']['post']>[0]
            options?: Parameters<(typeof client)['dataAttributes.list']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['dataAttributes.list'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDataAttributesCreateKey() {
  return ['dataAttributes.create', '/dataAttributes.create', 'POST'] as const
}

export function usePostDataAttributesCreate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dataAttributes.create']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['dataAttributes.create']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['dataAttributes.create']['post']>[0]
      options?: Parameters<(typeof client)['dataAttributes.create']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDataAttributesCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['dataAttributes.create']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['dataAttributes.create']['post']>[0]
        options?: Parameters<(typeof client)['dataAttributes.create']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['dataAttributes.create']['post']>[0]
            options?: Parameters<(typeof client)['dataAttributes.create']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['dataAttributes.create'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDataAttributesUpdateKey() {
  return ['dataAttributes.update', '/dataAttributes.update', 'POST'] as const
}

export function usePostDataAttributesUpdate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dataAttributes.update']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['dataAttributes.update']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['dataAttributes.update']['post']>[0]
      options?: Parameters<(typeof client)['dataAttributes.update']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDataAttributesUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['dataAttributes.update']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['dataAttributes.update']['post']>[0]
        options?: Parameters<(typeof client)['dataAttributes.update']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['dataAttributes.update']['post']>[0]
            options?: Parameters<(typeof client)['dataAttributes.update']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['dataAttributes.update'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDataAttributesDeleteKey() {
  return ['dataAttributes.delete', '/dataAttributes.delete', 'POST'] as const
}

export function usePostDataAttributesDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dataAttributes.delete']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['dataAttributes.delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['dataAttributes.delete']['post']>[0]
      options?: Parameters<(typeof client)['dataAttributes.delete']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDataAttributesDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['dataAttributes.delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['dataAttributes.delete']['post']>[0]
        options?: Parameters<(typeof client)['dataAttributes.delete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['dataAttributes.delete']['post']>[0]
            options?: Parameters<(typeof client)['dataAttributes.delete']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['dataAttributes.delete'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDocumentsInfoKey() {
  return ['documents.info', '/documents.info', 'POST'] as const
}

export function usePostDocumentsInfo<
  TError = Exclude<Awaited<ReturnType<(typeof client)['documents.info']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['documents.info']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['documents.info']['post']>[0]
      options?: Parameters<(typeof client)['documents.info']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDocumentsInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['documents.info']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['documents.info']['post']>[0]
        options?: Parameters<(typeof client)['documents.info']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['documents.info']['post']>[0]
            options?: Parameters<(typeof client)['documents.info']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['documents.info'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDocumentsInsightsKey() {
  return ['documents.insights', '/documents.insights', 'POST'] as const
}

export function usePostDocumentsInsights<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['documents.insights']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['documents.insights']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['documents.insights']['post']>[0]
      options?: Parameters<(typeof client)['documents.insights']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDocumentsInsightsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['documents.insights']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['documents.insights']['post']>[0]
        options?: Parameters<(typeof client)['documents.insights']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['documents.insights']['post']>[0]
            options?: Parameters<(typeof client)['documents.insights']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['documents.insights'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDocumentsImportKey() {
  return ['documents.import', '/documents.import', 'POST'] as const
}

export function usePostDocumentsImport<
  TError = Exclude<Awaited<ReturnType<(typeof client)['documents.import']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['documents.import']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['documents.import']['post']>[0]
      options?: Parameters<(typeof client)['documents.import']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDocumentsImportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['documents.import']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['documents.import']['post']>[0]
        options?: Parameters<(typeof client)['documents.import']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['documents.import']['post']>[0]
            options?: Parameters<(typeof client)['documents.import']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['documents.import'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDocumentsExportKey() {
  return ['documents.export', '/documents.export', 'POST'] as const
}

export function usePostDocumentsExport<
  TError = Exclude<Awaited<ReturnType<(typeof client)['documents.export']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['documents.export']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['documents.export']['post']>[0]
      options?: Parameters<(typeof client)['documents.export']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDocumentsExportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['documents.export']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['documents.export']['post']>[0]
        options?: Parameters<(typeof client)['documents.export']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['documents.export']['post']>[0]
            options?: Parameters<(typeof client)['documents.export']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['documents.export'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDocumentsListKey() {
  return ['documents.list', '/documents.list', 'POST'] as const
}

export function usePostDocumentsList<
  TError = Exclude<Awaited<ReturnType<(typeof client)['documents.list']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['documents.list']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['documents.list']['post']>[0]
      options?: Parameters<(typeof client)['documents.list']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDocumentsListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['documents.list']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['documents.list']['post']>[0]
        options?: Parameters<(typeof client)['documents.list']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['documents.list']['post']>[0]
            options?: Parameters<(typeof client)['documents.list']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['documents.list'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDocumentsDocumentsKey() {
  return ['documents.documents', '/documents.documents', 'POST'] as const
}

export function usePostDocumentsDocuments<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['documents.documents']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['documents.documents']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['documents.documents']['post']>[0]
      options?: Parameters<(typeof client)['documents.documents']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDocumentsDocumentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['documents.documents']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['documents.documents']['post']>[0]
        options?: Parameters<(typeof client)['documents.documents']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['documents.documents']['post']>[0]
            options?: Parameters<(typeof client)['documents.documents']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['documents.documents'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDocumentsDraftsKey() {
  return ['documents.drafts', '/documents.drafts', 'POST'] as const
}

export function usePostDocumentsDrafts<
  TError = Exclude<Awaited<ReturnType<(typeof client)['documents.drafts']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['documents.drafts']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['documents.drafts']['post']>[0]
      options?: Parameters<(typeof client)['documents.drafts']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDocumentsDraftsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['documents.drafts']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['documents.drafts']['post']>[0]
        options?: Parameters<(typeof client)['documents.drafts']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['documents.drafts']['post']>[0]
            options?: Parameters<(typeof client)['documents.drafts']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['documents.drafts'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDocumentsViewedKey() {
  return ['documents.viewed', '/documents.viewed', 'POST'] as const
}

export function usePostDocumentsViewed<
  TError = Exclude<Awaited<ReturnType<(typeof client)['documents.viewed']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['documents.viewed']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['documents.viewed']['post']>[0]
      options?: Parameters<(typeof client)['documents.viewed']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDocumentsViewedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['documents.viewed']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['documents.viewed']['post']>[0]
        options?: Parameters<(typeof client)['documents.viewed']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['documents.viewed']['post']>[0]
            options?: Parameters<(typeof client)['documents.viewed']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['documents.viewed'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDocumentsAnswerQuestionKey() {
  return ['documents.answerQuestion', '/documents.answerQuestion', 'POST'] as const
}

export function usePostDocumentsAnswerQuestion<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['documents.answerQuestion']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['documents.answerQuestion']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['documents.answerQuestion']['post']>[0]
      options?: Parameters<(typeof client)['documents.answerQuestion']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDocumentsAnswerQuestionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['documents.answerQuestion']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['documents.answerQuestion']['post']>[0]
        options?: Parameters<(typeof client)['documents.answerQuestion']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['documents.answerQuestion']['post']>[0]
            options?: Parameters<(typeof client)['documents.answerQuestion']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['documents.answerQuestion'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDocumentsSearchTitlesKey() {
  return ['documents.search_titles', '/documents.search_titles', 'POST'] as const
}

export function usePostDocumentsSearchTitles<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['documents.search_titles']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['documents.search_titles']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['documents.search_titles']['post']>[0]
      options?: Parameters<(typeof client)['documents.search_titles']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDocumentsSearchTitlesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['documents.search_titles']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['documents.search_titles']['post']>[0]
        options?: Parameters<(typeof client)['documents.search_titles']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['documents.search_titles']['post']>[0]
            options?: Parameters<(typeof client)['documents.search_titles']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['documents.search_titles'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDocumentsSearchKey() {
  return ['documents.search', '/documents.search', 'POST'] as const
}

export function usePostDocumentsSearch<
  TError = Exclude<Awaited<ReturnType<(typeof client)['documents.search']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['documents.search']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['documents.search']['post']>[0]
      options?: Parameters<(typeof client)['documents.search']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDocumentsSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['documents.search']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['documents.search']['post']>[0]
        options?: Parameters<(typeof client)['documents.search']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['documents.search']['post']>[0]
            options?: Parameters<(typeof client)['documents.search']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['documents.search'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDocumentsCreateKey() {
  return ['documents.create', '/documents.create', 'POST'] as const
}

export function usePostDocumentsCreate<
  TError = Exclude<Awaited<ReturnType<(typeof client)['documents.create']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['documents.create']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['documents.create']['post']>[0]
      options?: Parameters<(typeof client)['documents.create']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDocumentsCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['documents.create']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['documents.create']['post']>[0]
        options?: Parameters<(typeof client)['documents.create']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['documents.create']['post']>[0]
            options?: Parameters<(typeof client)['documents.create']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['documents.create'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDocumentsUpdateKey() {
  return ['documents.update', '/documents.update', 'POST'] as const
}

export function usePostDocumentsUpdate<
  TError = Exclude<Awaited<ReturnType<(typeof client)['documents.update']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['documents.update']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['documents.update']['post']>[0]
      options?: Parameters<(typeof client)['documents.update']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDocumentsUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['documents.update']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['documents.update']['post']>[0]
        options?: Parameters<(typeof client)['documents.update']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['documents.update']['post']>[0]
            options?: Parameters<(typeof client)['documents.update']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['documents.update'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDocumentsTemplatizeKey() {
  return ['documents.templatize', '/documents.templatize', 'POST'] as const
}

export function usePostDocumentsTemplatize<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['documents.templatize']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['documents.templatize']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['documents.templatize']['post']>[0]
      options?: Parameters<(typeof client)['documents.templatize']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDocumentsTemplatizeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['documents.templatize']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['documents.templatize']['post']>[0]
        options?: Parameters<(typeof client)['documents.templatize']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['documents.templatize']['post']>[0]
            options?: Parameters<(typeof client)['documents.templatize']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['documents.templatize'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDocumentsUnpublishKey() {
  return ['documents.unpublish', '/documents.unpublish', 'POST'] as const
}

export function usePostDocumentsUnpublish<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['documents.unpublish']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['documents.unpublish']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['documents.unpublish']['post']>[0]
      options?: Parameters<(typeof client)['documents.unpublish']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDocumentsUnpublishKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['documents.unpublish']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['documents.unpublish']['post']>[0]
        options?: Parameters<(typeof client)['documents.unpublish']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['documents.unpublish']['post']>[0]
            options?: Parameters<(typeof client)['documents.unpublish']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['documents.unpublish'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDocumentsMoveKey() {
  return ['documents.move', '/documents.move', 'POST'] as const
}

export function usePostDocumentsMove<
  TError = Exclude<Awaited<ReturnType<(typeof client)['documents.move']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['documents.move']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['documents.move']['post']>[0]
      options?: Parameters<(typeof client)['documents.move']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDocumentsMoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['documents.move']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['documents.move']['post']>[0]
        options?: Parameters<(typeof client)['documents.move']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['documents.move']['post']>[0]
            options?: Parameters<(typeof client)['documents.move']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['documents.move'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDocumentsArchiveKey() {
  return ['documents.archive', '/documents.archive', 'POST'] as const
}

export function usePostDocumentsArchive<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['documents.archive']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['documents.archive']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['documents.archive']['post']>[0]
      options?: Parameters<(typeof client)['documents.archive']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDocumentsArchiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['documents.archive']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['documents.archive']['post']>[0]
        options?: Parameters<(typeof client)['documents.archive']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['documents.archive']['post']>[0]
            options?: Parameters<(typeof client)['documents.archive']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['documents.archive'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDocumentsRestoreKey() {
  return ['documents.restore', '/documents.restore', 'POST'] as const
}

export function usePostDocumentsRestore<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['documents.restore']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['documents.restore']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['documents.restore']['post']>[0]
      options?: Parameters<(typeof client)['documents.restore']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDocumentsRestoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['documents.restore']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['documents.restore']['post']>[0]
        options?: Parameters<(typeof client)['documents.restore']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['documents.restore']['post']>[0]
            options?: Parameters<(typeof client)['documents.restore']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['documents.restore'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDocumentsDeleteKey() {
  return ['documents.delete', '/documents.delete', 'POST'] as const
}

export function usePostDocumentsDelete<
  TError = Exclude<Awaited<ReturnType<(typeof client)['documents.delete']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['documents.delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['documents.delete']['post']>[0]
      options?: Parameters<(typeof client)['documents.delete']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDocumentsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['documents.delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['documents.delete']['post']>[0]
        options?: Parameters<(typeof client)['documents.delete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['documents.delete']['post']>[0]
            options?: Parameters<(typeof client)['documents.delete']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['documents.delete'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDocumentsUsersKey() {
  return ['documents.users', '/documents.users', 'POST'] as const
}

export function usePostDocumentsUsers<
  TError = Exclude<Awaited<ReturnType<(typeof client)['documents.users']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['documents.users']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['documents.users']['post']>[0]
      options?: Parameters<(typeof client)['documents.users']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDocumentsUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['documents.users']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['documents.users']['post']>[0]
        options?: Parameters<(typeof client)['documents.users']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['documents.users']['post']>[0]
            options?: Parameters<(typeof client)['documents.users']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['documents.users'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDocumentsMembershipsKey() {
  return ['documents.memberships', '/documents.memberships', 'POST'] as const
}

export function usePostDocumentsMemberships<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['documents.memberships']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['documents.memberships']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['documents.memberships']['post']>[0]
      options?: Parameters<(typeof client)['documents.memberships']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDocumentsMembershipsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['documents.memberships']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['documents.memberships']['post']>[0]
        options?: Parameters<(typeof client)['documents.memberships']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['documents.memberships']['post']>[0]
            options?: Parameters<(typeof client)['documents.memberships']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['documents.memberships'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDocumentsAddUserKey() {
  return ['documents.add_user', '/documents.add_user', 'POST'] as const
}

export function usePostDocumentsAddUser<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['documents.add_user']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['documents.add_user']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['documents.add_user']['post']>[0]
      options?: Parameters<(typeof client)['documents.add_user']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDocumentsAddUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['documents.add_user']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['documents.add_user']['post']>[0]
        options?: Parameters<(typeof client)['documents.add_user']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['documents.add_user']['post']>[0]
            options?: Parameters<(typeof client)['documents.add_user']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['documents.add_user'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDocumentsRemoveUserKey() {
  return ['documents.remove_user', '/documents.remove_user', 'POST'] as const
}

export function usePostDocumentsRemoveUser<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['documents.remove_user']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['documents.remove_user']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['documents.remove_user']['post']>[0]
      options?: Parameters<(typeof client)['documents.remove_user']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDocumentsRemoveUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['documents.remove_user']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['documents.remove_user']['post']>[0]
        options?: Parameters<(typeof client)['documents.remove_user']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['documents.remove_user']['post']>[0]
            options?: Parameters<(typeof client)['documents.remove_user']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['documents.remove_user'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDocumentsArchivedKey() {
  return ['documents.archived', '/documents.archived', 'POST'] as const
}

export function usePostDocumentsArchived<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['documents.archived']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['documents.archived']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['documents.archived']['post']>[0]
      options?: Parameters<(typeof client)['documents.archived']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDocumentsArchivedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['documents.archived']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['documents.archived']['post']>[0]
        options?: Parameters<(typeof client)['documents.archived']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['documents.archived']['post']>[0]
            options?: Parameters<(typeof client)['documents.archived']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['documents.archived'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDocumentsDeletedKey() {
  return ['documents.deleted', '/documents.deleted', 'POST'] as const
}

export function usePostDocumentsDeleted<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['documents.deleted']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['documents.deleted']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['documents.deleted']['post']>[0]
      options?: Parameters<(typeof client)['documents.deleted']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDocumentsDeletedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['documents.deleted']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['documents.deleted']['post']>[0]
        options?: Parameters<(typeof client)['documents.deleted']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['documents.deleted']['post']>[0]
            options?: Parameters<(typeof client)['documents.deleted']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['documents.deleted'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDocumentsDuplicateKey() {
  return ['documents.duplicate', '/documents.duplicate', 'POST'] as const
}

export function usePostDocumentsDuplicate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['documents.duplicate']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['documents.duplicate']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['documents.duplicate']['post']>[0]
      options?: Parameters<(typeof client)['documents.duplicate']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDocumentsDuplicateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['documents.duplicate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['documents.duplicate']['post']>[0]
        options?: Parameters<(typeof client)['documents.duplicate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['documents.duplicate']['post']>[0]
            options?: Parameters<(typeof client)['documents.duplicate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['documents.duplicate'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDocumentsAddGroupKey() {
  return ['documents.add_group', '/documents.add_group', 'POST'] as const
}

export function usePostDocumentsAddGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['documents.add_group']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['documents.add_group']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['documents.add_group']['post']>[0]
      options?: Parameters<(typeof client)['documents.add_group']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDocumentsAddGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['documents.add_group']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['documents.add_group']['post']>[0]
        options?: Parameters<(typeof client)['documents.add_group']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['documents.add_group']['post']>[0]
            options?: Parameters<(typeof client)['documents.add_group']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['documents.add_group'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDocumentsRemoveGroupKey() {
  return ['documents.remove_group', '/documents.remove_group', 'POST'] as const
}

export function usePostDocumentsRemoveGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['documents.remove_group']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['documents.remove_group']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['documents.remove_group']['post']>[0]
      options?: Parameters<(typeof client)['documents.remove_group']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDocumentsRemoveGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['documents.remove_group']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['documents.remove_group']['post']>[0]
        options?: Parameters<(typeof client)['documents.remove_group']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['documents.remove_group']['post']>[0]
            options?: Parameters<(typeof client)['documents.remove_group']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['documents.remove_group'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDocumentsGroupMembershipsKey() {
  return ['documents.group_memberships', '/documents.group_memberships', 'POST'] as const
}

export function usePostDocumentsGroupMemberships<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['documents.group_memberships']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['documents.group_memberships']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['documents.group_memberships']['post']>[0]
      options?: Parameters<(typeof client)['documents.group_memberships']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDocumentsGroupMembershipsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['documents.group_memberships']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['documents.group_memberships']['post']>[0]
        options?: Parameters<(typeof client)['documents.group_memberships']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['documents.group_memberships']['post']>[0]
            options?: Parameters<(typeof client)['documents.group_memberships']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['documents.group_memberships'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDocumentsEmptyTrashKey() {
  return ['documents.empty_trash', '/documents.empty_trash', 'POST'] as const
}

export function usePostDocumentsEmptyTrash<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['documents.empty_trash']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['documents.empty_trash']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['documents.empty_trash']['post']>[0]
      options?: Parameters<(typeof client)['documents.empty_trash']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDocumentsEmptyTrashKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['documents.empty_trash']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['documents.empty_trash']['post']>[0]
        options?: Parameters<(typeof client)['documents.empty_trash']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['documents.empty_trash']['post']>[0]
            options?: Parameters<(typeof client)['documents.empty_trash']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['documents.empty_trash'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEventsListKey() {
  return ['events.list', '/events.list', 'POST'] as const
}

export function usePostEventsList<
  TError = Exclude<Awaited<ReturnType<(typeof client)['events.list']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['events.list']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['events.list']['post']>[0]
      options?: Parameters<(typeof client)['events.list']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEventsListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['events.list']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['events.list']['post']>[0]
        options?: Parameters<(typeof client)['events.list']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['events.list']['post']>[0]
            options?: Parameters<(typeof client)['events.list']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['events.list'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostFileOperationsInfoKey() {
  return ['fileOperations.info', '/fileOperations.info', 'POST'] as const
}

export function usePostFileOperationsInfo<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['fileOperations.info']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['fileOperations.info']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['fileOperations.info']['post']>[0]
      options?: Parameters<(typeof client)['fileOperations.info']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFileOperationsInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['fileOperations.info']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['fileOperations.info']['post']>[0]
        options?: Parameters<(typeof client)['fileOperations.info']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['fileOperations.info']['post']>[0]
            options?: Parameters<(typeof client)['fileOperations.info']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['fileOperations.info'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostFileOperationsDeleteKey() {
  return ['fileOperations.delete', '/fileOperations.delete', 'POST'] as const
}

export function usePostFileOperationsDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['fileOperations.delete']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['fileOperations.delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['fileOperations.delete']['post']>[0]
      options?: Parameters<(typeof client)['fileOperations.delete']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFileOperationsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['fileOperations.delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['fileOperations.delete']['post']>[0]
        options?: Parameters<(typeof client)['fileOperations.delete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['fileOperations.delete']['post']>[0]
            options?: Parameters<(typeof client)['fileOperations.delete']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['fileOperations.delete'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostFileOperationsRedirectKey() {
  return ['fileOperations.redirect', '/fileOperations.redirect', 'POST'] as const
}

export function usePostFileOperationsRedirect<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['fileOperations.redirect']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['fileOperations.redirect']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['fileOperations.redirect']['post']>[0]
      options?: Parameters<(typeof client)['fileOperations.redirect']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFileOperationsRedirectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['fileOperations.redirect']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['fileOperations.redirect']['post']>[0]
        options?: Parameters<(typeof client)['fileOperations.redirect']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['fileOperations.redirect']['post']>[0]
            options?: Parameters<(typeof client)['fileOperations.redirect']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['fileOperations.redirect'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostFileOperationsListKey() {
  return ['fileOperations.list', '/fileOperations.list', 'POST'] as const
}

export function usePostFileOperationsList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['fileOperations.list']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['fileOperations.list']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['fileOperations.list']['post']>[0]
      options?: Parameters<(typeof client)['fileOperations.list']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFileOperationsListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['fileOperations.list']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['fileOperations.list']['post']>[0]
        options?: Parameters<(typeof client)['fileOperations.list']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['fileOperations.list']['post']>[0]
            options?: Parameters<(typeof client)['fileOperations.list']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['fileOperations.list'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGroupMembershipsListKey() {
  return ['groupMemberships.list', '/groupMemberships.list', 'POST'] as const
}

export function usePostGroupMembershipsList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['groupMemberships.list']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['groupMemberships.list']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['groupMemberships.list']['post']>[0]
      options?: Parameters<(typeof client)['groupMemberships.list']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGroupMembershipsListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['groupMemberships.list']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['groupMemberships.list']['post']>[0]
        options?: Parameters<(typeof client)['groupMemberships.list']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['groupMemberships.list']['post']>[0]
            options?: Parameters<(typeof client)['groupMemberships.list']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['groupMemberships.list'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGroupsInfoKey() {
  return ['groups.info', '/groups.info', 'POST'] as const
}

export function usePostGroupsInfo<
  TError = Exclude<Awaited<ReturnType<(typeof client)['groups.info']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['groups.info']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['groups.info']['post']>[0]
      options?: Parameters<(typeof client)['groups.info']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGroupsInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['groups.info']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['groups.info']['post']>[0]
        options?: Parameters<(typeof client)['groups.info']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['groups.info']['post']>[0]
            options?: Parameters<(typeof client)['groups.info']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['groups.info'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGroupsListKey() {
  return ['groups.list', '/groups.list', 'POST'] as const
}

export function usePostGroupsList<
  TError = Exclude<Awaited<ReturnType<(typeof client)['groups.list']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['groups.list']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['groups.list']['post']>[0]
      options?: Parameters<(typeof client)['groups.list']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGroupsListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['groups.list']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['groups.list']['post']>[0]
        options?: Parameters<(typeof client)['groups.list']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['groups.list']['post']>[0]
            options?: Parameters<(typeof client)['groups.list']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['groups.list'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGroupsCreateKey() {
  return ['groups.create', '/groups.create', 'POST'] as const
}

export function usePostGroupsCreate<
  TError = Exclude<Awaited<ReturnType<(typeof client)['groups.create']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['groups.create']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['groups.create']['post']>[0]
      options?: Parameters<(typeof client)['groups.create']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGroupsCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['groups.create']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['groups.create']['post']>[0]
        options?: Parameters<(typeof client)['groups.create']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['groups.create']['post']>[0]
            options?: Parameters<(typeof client)['groups.create']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['groups.create'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGroupsUpdateKey() {
  return ['groups.update', '/groups.update', 'POST'] as const
}

export function usePostGroupsUpdate<
  TError = Exclude<Awaited<ReturnType<(typeof client)['groups.update']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['groups.update']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['groups.update']['post']>[0]
      options?: Parameters<(typeof client)['groups.update']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGroupsUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['groups.update']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['groups.update']['post']>[0]
        options?: Parameters<(typeof client)['groups.update']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['groups.update']['post']>[0]
            options?: Parameters<(typeof client)['groups.update']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['groups.update'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGroupsDeleteKey() {
  return ['groups.delete', '/groups.delete', 'POST'] as const
}

export function usePostGroupsDelete<
  TError = Exclude<Awaited<ReturnType<(typeof client)['groups.delete']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['groups.delete']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['groups.delete']['post']>[0]
      options?: Parameters<(typeof client)['groups.delete']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGroupsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['groups.delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['groups.delete']['post']>[0]
        options?: Parameters<(typeof client)['groups.delete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['groups.delete']['post']>[0]
            options?: Parameters<(typeof client)['groups.delete']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['groups.delete'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGroupsMembershipsKey() {
  return ['groups.memberships', '/groups.memberships', 'POST'] as const
}

export function usePostGroupsMemberships<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['groups.memberships']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['groups.memberships']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['groups.memberships']['post']>[0]
      options?: Parameters<(typeof client)['groups.memberships']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGroupsMembershipsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['groups.memberships']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['groups.memberships']['post']>[0]
        options?: Parameters<(typeof client)['groups.memberships']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['groups.memberships']['post']>[0]
            options?: Parameters<(typeof client)['groups.memberships']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['groups.memberships'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGroupsAddUserKey() {
  return ['groups.add_user', '/groups.add_user', 'POST'] as const
}

export function usePostGroupsAddUser<
  TError = Exclude<Awaited<ReturnType<(typeof client)['groups.add_user']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['groups.add_user']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['groups.add_user']['post']>[0]
      options?: Parameters<(typeof client)['groups.add_user']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGroupsAddUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['groups.add_user']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['groups.add_user']['post']>[0]
        options?: Parameters<(typeof client)['groups.add_user']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['groups.add_user']['post']>[0]
            options?: Parameters<(typeof client)['groups.add_user']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['groups.add_user'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGroupsRemoveUserKey() {
  return ['groups.remove_user', '/groups.remove_user', 'POST'] as const
}

export function usePostGroupsRemoveUser<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['groups.remove_user']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['groups.remove_user']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['groups.remove_user']['post']>[0]
      options?: Parameters<(typeof client)['groups.remove_user']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGroupsRemoveUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['groups.remove_user']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['groups.remove_user']['post']>[0]
        options?: Parameters<(typeof client)['groups.remove_user']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['groups.remove_user']['post']>[0]
            options?: Parameters<(typeof client)['groups.remove_user']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['groups.remove_user'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGroupsUpdateUserKey() {
  return ['groups.update_user', '/groups.update_user', 'POST'] as const
}

export function usePostGroupsUpdateUser<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['groups.update_user']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['groups.update_user']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['groups.update_user']['post']>[0]
      options?: Parameters<(typeof client)['groups.update_user']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGroupsUpdateUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['groups.update_user']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['groups.update_user']['post']>[0]
        options?: Parameters<(typeof client)['groups.update_user']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['groups.update_user']['post']>[0]
            options?: Parameters<(typeof client)['groups.update_user']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['groups.update_user'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNotificationsListKey() {
  return ['notifications.list', '/notifications.list', 'POST'] as const
}

export function usePostNotificationsList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['notifications.list']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['notifications.list']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['notifications.list']['post']>[0]
      options?: Parameters<(typeof client)['notifications.list']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNotificationsListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['notifications.list']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['notifications.list']['post']>[0]
        options?: Parameters<(typeof client)['notifications.list']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['notifications.list']['post']>[0]
            options?: Parameters<(typeof client)['notifications.list']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['notifications.list'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNotificationsUpdateKey() {
  return ['notifications.update', '/notifications.update', 'POST'] as const
}

export function usePostNotificationsUpdate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['notifications.update']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['notifications.update']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['notifications.update']['post']>[0]
      options?: Parameters<(typeof client)['notifications.update']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNotificationsUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['notifications.update']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['notifications.update']['post']>[0]
        options?: Parameters<(typeof client)['notifications.update']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['notifications.update']['post']>[0]
            options?: Parameters<(typeof client)['notifications.update']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['notifications.update'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNotificationsUpdateAllKey() {
  return ['notifications.update_all', '/notifications.update_all', 'POST'] as const
}

export function usePostNotificationsUpdateAll<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['notifications.update_all']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['notifications.update_all']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['notifications.update_all']['post']>[0]
      options?: Parameters<(typeof client)['notifications.update_all']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNotificationsUpdateAllKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['notifications.update_all']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['notifications.update_all']['post']>[0]
        options?: Parameters<(typeof client)['notifications.update_all']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['notifications.update_all']['post']>[0]
            options?: Parameters<(typeof client)['notifications.update_all']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['notifications.update_all'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOauthAuthenticationsListKey() {
  return ['oauthAuthentications.list', '/oauthAuthentications.list', 'POST'] as const
}

export function usePostOauthAuthenticationsList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['oauthAuthentications.list']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['oauthAuthentications.list']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['oauthAuthentications.list']['post']>[0]
      options?: Parameters<(typeof client)['oauthAuthentications.list']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOauthAuthenticationsListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['oauthAuthentications.list']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['oauthAuthentications.list']['post']>[0]
        options?: Parameters<(typeof client)['oauthAuthentications.list']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['oauthAuthentications.list']['post']>[0]
            options?: Parameters<(typeof client)['oauthAuthentications.list']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['oauthAuthentications.list'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOauthAuthenticationsDeleteKey() {
  return ['oauthAuthentications.delete', '/oauthAuthentications.delete', 'POST'] as const
}

export function usePostOauthAuthenticationsDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['oauthAuthentications.delete']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['oauthAuthentications.delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['oauthAuthentications.delete']['post']>[0]
      options?: Parameters<(typeof client)['oauthAuthentications.delete']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOauthAuthenticationsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['oauthAuthentications.delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['oauthAuthentications.delete']['post']>[0]
        options?: Parameters<(typeof client)['oauthAuthentications.delete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['oauthAuthentications.delete']['post']>[0]
            options?: Parameters<(typeof client)['oauthAuthentications.delete']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['oauthAuthentications.delete'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOauthClientsInfoKey() {
  return ['oauthClients.info', '/oauthClients.info', 'POST'] as const
}

export function usePostOauthClientsInfo<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['oauthClients.info']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['oauthClients.info']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['oauthClients.info']['post']>[0]
      options?: Parameters<(typeof client)['oauthClients.info']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOauthClientsInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['oauthClients.info']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['oauthClients.info']['post']>[0]
        options?: Parameters<(typeof client)['oauthClients.info']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['oauthClients.info']['post']>[0]
            options?: Parameters<(typeof client)['oauthClients.info']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['oauthClients.info'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOauthClientsListKey() {
  return ['oauthClients.list', '/oauthClients.list', 'POST'] as const
}

export function usePostOauthClientsList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['oauthClients.list']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['oauthClients.list']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['oauthClients.list']['post']>[0]
      options?: Parameters<(typeof client)['oauthClients.list']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOauthClientsListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['oauthClients.list']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['oauthClients.list']['post']>[0]
        options?: Parameters<(typeof client)['oauthClients.list']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['oauthClients.list']['post']>[0]
            options?: Parameters<(typeof client)['oauthClients.list']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['oauthClients.list'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOauthClientsCreateKey() {
  return ['oauthClients.create', '/oauthClients.create', 'POST'] as const
}

export function usePostOauthClientsCreate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['oauthClients.create']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['oauthClients.create']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['oauthClients.create']['post']>[0]
      options?: Parameters<(typeof client)['oauthClients.create']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOauthClientsCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['oauthClients.create']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['oauthClients.create']['post']>[0]
        options?: Parameters<(typeof client)['oauthClients.create']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['oauthClients.create']['post']>[0]
            options?: Parameters<(typeof client)['oauthClients.create']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['oauthClients.create'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOauthClientsUpdateKey() {
  return ['oauthClients.update', '/oauthClients.update', 'POST'] as const
}

export function usePostOauthClientsUpdate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['oauthClients.update']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['oauthClients.update']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['oauthClients.update']['post']>[0]
      options?: Parameters<(typeof client)['oauthClients.update']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOauthClientsUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['oauthClients.update']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['oauthClients.update']['post']>[0]
        options?: Parameters<(typeof client)['oauthClients.update']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['oauthClients.update']['post']>[0]
            options?: Parameters<(typeof client)['oauthClients.update']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['oauthClients.update'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOauthClientsRotateSecretKey() {
  return ['oauthClients.rotate_secret', '/oauthClients.rotate_secret', 'POST'] as const
}

export function usePostOauthClientsRotateSecret<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['oauthClients.rotate_secret']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['oauthClients.rotate_secret']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['oauthClients.rotate_secret']['post']>[0]
      options?: Parameters<(typeof client)['oauthClients.rotate_secret']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOauthClientsRotateSecretKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['oauthClients.rotate_secret']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['oauthClients.rotate_secret']['post']>[0]
        options?: Parameters<(typeof client)['oauthClients.rotate_secret']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['oauthClients.rotate_secret']['post']>[0]
            options?: Parameters<(typeof client)['oauthClients.rotate_secret']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['oauthClients.rotate_secret'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOauthClientsDeleteKey() {
  return ['oauthClients.delete', '/oauthClients.delete', 'POST'] as const
}

export function usePostOauthClientsDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['oauthClients.delete']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['oauthClients.delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['oauthClients.delete']['post']>[0]
      options?: Parameters<(typeof client)['oauthClients.delete']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOauthClientsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['oauthClients.delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['oauthClients.delete']['post']>[0]
        options?: Parameters<(typeof client)['oauthClients.delete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['oauthClients.delete']['post']>[0]
            options?: Parameters<(typeof client)['oauthClients.delete']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['oauthClients.delete'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPinsCreateKey() {
  return ['pins.create', '/pins.create', 'POST'] as const
}

export function usePostPinsCreate<
  TError = Exclude<Awaited<ReturnType<(typeof client)['pins.create']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['pins.create']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['pins.create']['post']>[0]
      options?: Parameters<(typeof client)['pins.create']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPinsCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['pins.create']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['pins.create']['post']>[0]
        options?: Parameters<(typeof client)['pins.create']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['pins.create']['post']>[0]
            options?: Parameters<(typeof client)['pins.create']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['pins.create'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPinsInfoKey() {
  return ['pins.info', '/pins.info', 'POST'] as const
}

export function usePostPinsInfo<
  TError = Exclude<Awaited<ReturnType<(typeof client)['pins.info']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['pins.info']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['pins.info']['post']>[0]
      options?: Parameters<(typeof client)['pins.info']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPinsInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['pins.info']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['pins.info']['post']>[0]
        options?: Parameters<(typeof client)['pins.info']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['pins.info']['post']>[0]
            options?: Parameters<(typeof client)['pins.info']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['pins.info'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPinsListKey() {
  return ['pins.list', '/pins.list', 'POST'] as const
}

export function usePostPinsList<
  TError = Exclude<Awaited<ReturnType<(typeof client)['pins.list']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['pins.list']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['pins.list']['post']>[0]
      options?: Parameters<(typeof client)['pins.list']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPinsListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['pins.list']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['pins.list']['post']>[0]
        options?: Parameters<(typeof client)['pins.list']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['pins.list']['post']>[0]
            options?: Parameters<(typeof client)['pins.list']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['pins.list'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPinsUpdateKey() {
  return ['pins.update', '/pins.update', 'POST'] as const
}

export function usePostPinsUpdate<
  TError = Exclude<Awaited<ReturnType<(typeof client)['pins.update']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['pins.update']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['pins.update']['post']>[0]
      options?: Parameters<(typeof client)['pins.update']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPinsUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['pins.update']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['pins.update']['post']>[0]
        options?: Parameters<(typeof client)['pins.update']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['pins.update']['post']>[0]
            options?: Parameters<(typeof client)['pins.update']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['pins.update'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPinsDeleteKey() {
  return ['pins.delete', '/pins.delete', 'POST'] as const
}

export function usePostPinsDelete<
  TError = Exclude<Awaited<ReturnType<(typeof client)['pins.delete']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['pins.delete']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['pins.delete']['post']>[0]
      options?: Parameters<(typeof client)['pins.delete']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPinsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['pins.delete']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['pins.delete']['post']>[0]
        options?: Parameters<(typeof client)['pins.delete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['pins.delete']['post']>[0]
            options?: Parameters<(typeof client)['pins.delete']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['pins.delete'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostReactionsListKey() {
  return ['reactions.list', '/reactions.list', 'POST'] as const
}

export function usePostReactionsList<
  TError = Exclude<Awaited<ReturnType<(typeof client)['reactions.list']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['reactions.list']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['reactions.list']['post']>[0]
      options?: Parameters<(typeof client)['reactions.list']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostReactionsListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['reactions.list']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['reactions.list']['post']>[0]
        options?: Parameters<(typeof client)['reactions.list']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['reactions.list']['post']>[0]
            options?: Parameters<(typeof client)['reactions.list']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['reactions.list'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRevisionsInfoKey() {
  return ['revisions.info', '/revisions.info', 'POST'] as const
}

export function usePostRevisionsInfo<
  TError = Exclude<Awaited<ReturnType<(typeof client)['revisions.info']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['revisions.info']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['revisions.info']['post']>[0]
      options?: Parameters<(typeof client)['revisions.info']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRevisionsInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['revisions.info']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['revisions.info']['post']>[0]
        options?: Parameters<(typeof client)['revisions.info']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['revisions.info']['post']>[0]
            options?: Parameters<(typeof client)['revisions.info']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['revisions.info'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRevisionsListKey() {
  return ['revisions.list', '/revisions.list', 'POST'] as const
}

export function usePostRevisionsList<
  TError = Exclude<Awaited<ReturnType<(typeof client)['revisions.list']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['revisions.list']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['revisions.list']['post']>[0]
      options?: Parameters<(typeof client)['revisions.list']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRevisionsListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['revisions.list']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['revisions.list']['post']>[0]
        options?: Parameters<(typeof client)['revisions.list']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['revisions.list']['post']>[0]
            options?: Parameters<(typeof client)['revisions.list']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['revisions.list'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRevisionsUpdateKey() {
  return ['revisions.update', '/revisions.update', 'POST'] as const
}

export function usePostRevisionsUpdate<
  TError = Exclude<Awaited<ReturnType<(typeof client)['revisions.update']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['revisions.update']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['revisions.update']['post']>[0]
      options?: Parameters<(typeof client)['revisions.update']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRevisionsUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['revisions.update']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['revisions.update']['post']>[0]
        options?: Parameters<(typeof client)['revisions.update']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['revisions.update']['post']>[0]
            options?: Parameters<(typeof client)['revisions.update']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['revisions.update'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRevisionsDeleteKey() {
  return ['revisions.delete', '/revisions.delete', 'POST'] as const
}

export function usePostRevisionsDelete<
  TError = Exclude<Awaited<ReturnType<(typeof client)['revisions.delete']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['revisions.delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['revisions.delete']['post']>[0]
      options?: Parameters<(typeof client)['revisions.delete']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRevisionsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['revisions.delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['revisions.delete']['post']>[0]
        options?: Parameters<(typeof client)['revisions.delete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['revisions.delete']['post']>[0]
            options?: Parameters<(typeof client)['revisions.delete']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['revisions.delete'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRevisionsExportKey() {
  return ['revisions.export', '/revisions.export', 'POST'] as const
}

export function usePostRevisionsExport<
  TError = Exclude<Awaited<ReturnType<(typeof client)['revisions.export']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['revisions.export']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['revisions.export']['post']>[0]
      options?: Parameters<(typeof client)['revisions.export']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRevisionsExportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['revisions.export']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['revisions.export']['post']>[0]
        options?: Parameters<(typeof client)['revisions.export']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['revisions.export']['post']>[0]
            options?: Parameters<(typeof client)['revisions.export']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['revisions.export'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSharesInfoKey() {
  return ['shares.info', '/shares.info', 'POST'] as const
}

export function usePostSharesInfo<
  TError = Exclude<Awaited<ReturnType<(typeof client)['shares.info']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['shares.info']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['shares.info']['post']>[0]
      options?: Parameters<(typeof client)['shares.info']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSharesInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['shares.info']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['shares.info']['post']>[0]
        options?: Parameters<(typeof client)['shares.info']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['shares.info']['post']>[0]
            options?: Parameters<(typeof client)['shares.info']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['shares.info'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSharesListKey() {
  return ['shares.list', '/shares.list', 'POST'] as const
}

export function usePostSharesList<
  TError = Exclude<Awaited<ReturnType<(typeof client)['shares.list']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['shares.list']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['shares.list']['post']>[0]
      options?: Parameters<(typeof client)['shares.list']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSharesListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['shares.list']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['shares.list']['post']>[0]
        options?: Parameters<(typeof client)['shares.list']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['shares.list']['post']>[0]
            options?: Parameters<(typeof client)['shares.list']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['shares.list'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSharesCreateKey() {
  return ['shares.create', '/shares.create', 'POST'] as const
}

export function usePostSharesCreate<
  TError = Exclude<Awaited<ReturnType<(typeof client)['shares.create']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['shares.create']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['shares.create']['post']>[0]
      options?: Parameters<(typeof client)['shares.create']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSharesCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['shares.create']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['shares.create']['post']>[0]
        options?: Parameters<(typeof client)['shares.create']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['shares.create']['post']>[0]
            options?: Parameters<(typeof client)['shares.create']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['shares.create'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSharesUpdateKey() {
  return ['shares.update', '/shares.update', 'POST'] as const
}

export function usePostSharesUpdate<
  TError = Exclude<Awaited<ReturnType<(typeof client)['shares.update']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['shares.update']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['shares.update']['post']>[0]
      options?: Parameters<(typeof client)['shares.update']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSharesUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['shares.update']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['shares.update']['post']>[0]
        options?: Parameters<(typeof client)['shares.update']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['shares.update']['post']>[0]
            options?: Parameters<(typeof client)['shares.update']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['shares.update'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSharesRevokeKey() {
  return ['shares.revoke', '/shares.revoke', 'POST'] as const
}

export function usePostSharesRevoke<
  TError = Exclude<Awaited<ReturnType<(typeof client)['shares.revoke']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['shares.revoke']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['shares.revoke']['post']>[0]
      options?: Parameters<(typeof client)['shares.revoke']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSharesRevokeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['shares.revoke']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['shares.revoke']['post']>[0]
        options?: Parameters<(typeof client)['shares.revoke']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['shares.revoke']['post']>[0]
            options?: Parameters<(typeof client)['shares.revoke']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['shares.revoke'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostStarsCreateKey() {
  return ['stars.create', '/stars.create', 'POST'] as const
}

export function usePostStarsCreate<
  TError = Exclude<Awaited<ReturnType<(typeof client)['stars.create']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['stars.create']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['stars.create']['post']>[0]
      options?: Parameters<(typeof client)['stars.create']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStarsCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['stars.create']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['stars.create']['post']>[0]
        options?: Parameters<(typeof client)['stars.create']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['stars.create']['post']>[0]
            options?: Parameters<(typeof client)['stars.create']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['stars.create'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostStarsListKey() {
  return ['stars.list', '/stars.list', 'POST'] as const
}

export function usePostStarsList<
  TError = Exclude<Awaited<ReturnType<(typeof client)['stars.list']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['stars.list']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['stars.list']['post']>[0]
      options?: Parameters<(typeof client)['stars.list']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStarsListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['stars.list']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['stars.list']['post']>[0]
        options?: Parameters<(typeof client)['stars.list']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['stars.list']['post']>[0]
            options?: Parameters<(typeof client)['stars.list']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['stars.list'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostStarsUpdateKey() {
  return ['stars.update', '/stars.update', 'POST'] as const
}

export function usePostStarsUpdate<
  TError = Exclude<Awaited<ReturnType<(typeof client)['stars.update']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['stars.update']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['stars.update']['post']>[0]
      options?: Parameters<(typeof client)['stars.update']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStarsUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['stars.update']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['stars.update']['post']>[0]
        options?: Parameters<(typeof client)['stars.update']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['stars.update']['post']>[0]
            options?: Parameters<(typeof client)['stars.update']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['stars.update'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostStarsDeleteKey() {
  return ['stars.delete', '/stars.delete', 'POST'] as const
}

export function usePostStarsDelete<
  TError = Exclude<Awaited<ReturnType<(typeof client)['stars.delete']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['stars.delete']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['stars.delete']['post']>[0]
      options?: Parameters<(typeof client)['stars.delete']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStarsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['stars.delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['stars.delete']['post']>[0]
        options?: Parameters<(typeof client)['stars.delete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['stars.delete']['post']>[0]
            options?: Parameters<(typeof client)['stars.delete']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['stars.delete'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSubscriptionsListKey() {
  return ['subscriptions.list', '/subscriptions.list', 'POST'] as const
}

export function usePostSubscriptionsList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['subscriptions.list']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['subscriptions.list']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['subscriptions.list']['post']>[0]
      options?: Parameters<(typeof client)['subscriptions.list']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSubscriptionsListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['subscriptions.list']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['subscriptions.list']['post']>[0]
        options?: Parameters<(typeof client)['subscriptions.list']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['subscriptions.list']['post']>[0]
            options?: Parameters<(typeof client)['subscriptions.list']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['subscriptions.list'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSubscriptionsInfoKey() {
  return ['subscriptions.info', '/subscriptions.info', 'POST'] as const
}

export function usePostSubscriptionsInfo<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['subscriptions.info']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['subscriptions.info']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['subscriptions.info']['post']>[0]
      options?: Parameters<(typeof client)['subscriptions.info']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSubscriptionsInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['subscriptions.info']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['subscriptions.info']['post']>[0]
        options?: Parameters<(typeof client)['subscriptions.info']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['subscriptions.info']['post']>[0]
            options?: Parameters<(typeof client)['subscriptions.info']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['subscriptions.info'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSubscriptionsCreateKey() {
  return ['subscriptions.create', '/subscriptions.create', 'POST'] as const
}

export function usePostSubscriptionsCreate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['subscriptions.create']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['subscriptions.create']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['subscriptions.create']['post']>[0]
      options?: Parameters<(typeof client)['subscriptions.create']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSubscriptionsCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['subscriptions.create']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['subscriptions.create']['post']>[0]
        options?: Parameters<(typeof client)['subscriptions.create']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['subscriptions.create']['post']>[0]
            options?: Parameters<(typeof client)['subscriptions.create']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['subscriptions.create'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSubscriptionsDeleteKey() {
  return ['subscriptions.delete', '/subscriptions.delete', 'POST'] as const
}

export function usePostSubscriptionsDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['subscriptions.delete']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['subscriptions.delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['subscriptions.delete']['post']>[0]
      options?: Parameters<(typeof client)['subscriptions.delete']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSubscriptionsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['subscriptions.delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['subscriptions.delete']['post']>[0]
        options?: Parameters<(typeof client)['subscriptions.delete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['subscriptions.delete']['post']>[0]
            options?: Parameters<(typeof client)['subscriptions.delete']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['subscriptions.delete'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTemplatesCreateKey() {
  return ['templates.create', '/templates.create', 'POST'] as const
}

export function usePostTemplatesCreate<
  TError = Exclude<Awaited<ReturnType<(typeof client)['templates.create']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['templates.create']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['templates.create']['post']>[0]
      options?: Parameters<(typeof client)['templates.create']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTemplatesCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['templates.create']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['templates.create']['post']>[0]
        options?: Parameters<(typeof client)['templates.create']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['templates.create']['post']>[0]
            options?: Parameters<(typeof client)['templates.create']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['templates.create'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTemplatesListKey() {
  return ['templates.list', '/templates.list', 'POST'] as const
}

export function usePostTemplatesList<
  TError = Exclude<Awaited<ReturnType<(typeof client)['templates.list']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['templates.list']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['templates.list']['post']>[0]
      options?: Parameters<(typeof client)['templates.list']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTemplatesListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['templates.list']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['templates.list']['post']>[0]
        options?: Parameters<(typeof client)['templates.list']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['templates.list']['post']>[0]
            options?: Parameters<(typeof client)['templates.list']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['templates.list'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTemplatesInfoKey() {
  return ['templates.info', '/templates.info', 'POST'] as const
}

export function usePostTemplatesInfo<
  TError = Exclude<Awaited<ReturnType<(typeof client)['templates.info']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['templates.info']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['templates.info']['post']>[0]
      options?: Parameters<(typeof client)['templates.info']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTemplatesInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['templates.info']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['templates.info']['post']>[0]
        options?: Parameters<(typeof client)['templates.info']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['templates.info']['post']>[0]
            options?: Parameters<(typeof client)['templates.info']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['templates.info'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTemplatesUpdateKey() {
  return ['templates.update', '/templates.update', 'POST'] as const
}

export function usePostTemplatesUpdate<
  TError = Exclude<Awaited<ReturnType<(typeof client)['templates.update']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['templates.update']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['templates.update']['post']>[0]
      options?: Parameters<(typeof client)['templates.update']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTemplatesUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['templates.update']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['templates.update']['post']>[0]
        options?: Parameters<(typeof client)['templates.update']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['templates.update']['post']>[0]
            options?: Parameters<(typeof client)['templates.update']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['templates.update'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTemplatesDeleteKey() {
  return ['templates.delete', '/templates.delete', 'POST'] as const
}

export function usePostTemplatesDelete<
  TError = Exclude<Awaited<ReturnType<(typeof client)['templates.delete']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['templates.delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['templates.delete']['post']>[0]
      options?: Parameters<(typeof client)['templates.delete']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTemplatesDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['templates.delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['templates.delete']['post']>[0]
        options?: Parameters<(typeof client)['templates.delete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['templates.delete']['post']>[0]
            options?: Parameters<(typeof client)['templates.delete']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['templates.delete'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTemplatesRestoreKey() {
  return ['templates.restore', '/templates.restore', 'POST'] as const
}

export function usePostTemplatesRestore<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['templates.restore']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['templates.restore']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['templates.restore']['post']>[0]
      options?: Parameters<(typeof client)['templates.restore']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTemplatesRestoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['templates.restore']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['templates.restore']['post']>[0]
        options?: Parameters<(typeof client)['templates.restore']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['templates.restore']['post']>[0]
            options?: Parameters<(typeof client)['templates.restore']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['templates.restore'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTemplatesDuplicateKey() {
  return ['templates.duplicate', '/templates.duplicate', 'POST'] as const
}

export function usePostTemplatesDuplicate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['templates.duplicate']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['templates.duplicate']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['templates.duplicate']['post']>[0]
      options?: Parameters<(typeof client)['templates.duplicate']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTemplatesDuplicateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['templates.duplicate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['templates.duplicate']['post']>[0]
        options?: Parameters<(typeof client)['templates.duplicate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['templates.duplicate']['post']>[0]
            options?: Parameters<(typeof client)['templates.duplicate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['templates.duplicate'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUserMembershipsListKey() {
  return ['userMemberships.list', '/userMemberships.list', 'POST'] as const
}

export function usePostUserMembershipsList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['userMemberships.list']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['userMemberships.list']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['userMemberships.list']['post']>[0]
      options?: Parameters<(typeof client)['userMemberships.list']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserMembershipsListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['userMemberships.list']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['userMemberships.list']['post']>[0]
        options?: Parameters<(typeof client)['userMemberships.list']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['userMemberships.list']['post']>[0]
            options?: Parameters<(typeof client)['userMemberships.list']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['userMemberships.list'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUserMembershipsUpdateKey() {
  return ['userMemberships.update', '/userMemberships.update', 'POST'] as const
}

export function usePostUserMembershipsUpdate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['userMemberships.update']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['userMemberships.update']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['userMemberships.update']['post']>[0]
      options?: Parameters<(typeof client)['userMemberships.update']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserMembershipsUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['userMemberships.update']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['userMemberships.update']['post']>[0]
        options?: Parameters<(typeof client)['userMemberships.update']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['userMemberships.update']['post']>[0]
            options?: Parameters<(typeof client)['userMemberships.update']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['userMemberships.update'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersInviteKey() {
  return ['users.invite', '/users.invite', 'POST'] as const
}

export function usePostUsersInvite<
  TError = Exclude<Awaited<ReturnType<(typeof client)['users.invite']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['users.invite']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['users.invite']['post']>[0]
      options?: Parameters<(typeof client)['users.invite']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersInviteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['users.invite']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['users.invite']['post']>[0]
        options?: Parameters<(typeof client)['users.invite']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['users.invite']['post']>[0]
            options?: Parameters<(typeof client)['users.invite']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['users.invite'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersInfoKey() {
  return ['users.info', '/users.info', 'POST'] as const
}

export function usePostUsersInfo<
  TError = Exclude<Awaited<ReturnType<(typeof client)['users.info']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['users.info']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['users.info']['post']>[0]
      options?: Parameters<(typeof client)['users.info']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['users.info']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['users.info']['post']>[0]
        options?: Parameters<(typeof client)['users.info']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['users.info']['post']>[0]
            options?: Parameters<(typeof client)['users.info']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['users.info'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersListKey() {
  return ['users.list', '/users.list', 'POST'] as const
}

export function usePostUsersList<
  TError = Exclude<Awaited<ReturnType<(typeof client)['users.list']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['users.list']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['users.list']['post']>[0]
      options?: Parameters<(typeof client)['users.list']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['users.list']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['users.list']['post']>[0]
        options?: Parameters<(typeof client)['users.list']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['users.list']['post']>[0]
            options?: Parameters<(typeof client)['users.list']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['users.list'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersUpdateKey() {
  return ['users.update', '/users.update', 'POST'] as const
}

export function usePostUsersUpdate<
  TError = Exclude<Awaited<ReturnType<(typeof client)['users.update']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['users.update']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['users.update']['post']>[0]
      options?: Parameters<(typeof client)['users.update']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['users.update']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['users.update']['post']>[0]
        options?: Parameters<(typeof client)['users.update']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['users.update']['post']>[0]
            options?: Parameters<(typeof client)['users.update']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['users.update'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersUpdateRoleKey() {
  return ['users.update_role', '/users.update_role', 'POST'] as const
}

export function usePostUsersUpdateRole<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['users.update_role']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['users.update_role']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['users.update_role']['post']>[0]
      options?: Parameters<(typeof client)['users.update_role']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersUpdateRoleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['users.update_role']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['users.update_role']['post']>[0]
        options?: Parameters<(typeof client)['users.update_role']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['users.update_role']['post']>[0]
            options?: Parameters<(typeof client)['users.update_role']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['users.update_role'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersSuspendKey() {
  return ['users.suspend', '/users.suspend', 'POST'] as const
}

export function usePostUsersSuspend<
  TError = Exclude<Awaited<ReturnType<(typeof client)['users.suspend']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['users.suspend']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['users.suspend']['post']>[0]
      options?: Parameters<(typeof client)['users.suspend']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersSuspendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['users.suspend']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['users.suspend']['post']>[0]
        options?: Parameters<(typeof client)['users.suspend']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['users.suspend']['post']>[0]
            options?: Parameters<(typeof client)['users.suspend']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['users.suspend'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersActivateKey() {
  return ['users.activate', '/users.activate', 'POST'] as const
}

export function usePostUsersActivate<
  TError = Exclude<Awaited<ReturnType<(typeof client)['users.activate']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['users.activate']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['users.activate']['post']>[0]
      options?: Parameters<(typeof client)['users.activate']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersActivateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['users.activate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['users.activate']['post']>[0]
        options?: Parameters<(typeof client)['users.activate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['users.activate']['post']>[0]
            options?: Parameters<(typeof client)['users.activate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['users.activate'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersDeleteKey() {
  return ['users.delete', '/users.delete', 'POST'] as const
}

export function usePostUsersDelete<
  TError = Exclude<Awaited<ReturnType<(typeof client)['users.delete']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['users.delete']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['users.delete']['post']>[0]
      options?: Parameters<(typeof client)['users.delete']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['users.delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['users.delete']['post']>[0]
        options?: Parameters<(typeof client)['users.delete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['users.delete']['post']>[0]
            options?: Parameters<(typeof client)['users.delete']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['users.delete'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersResendInviteKey() {
  return ['users.resendInvite', '/users.resendInvite', 'POST'] as const
}

export function usePostUsersResendInvite<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['users.resendInvite']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['users.resendInvite']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['users.resendInvite']['post']>[0]
      options?: Parameters<(typeof client)['users.resendInvite']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersResendInviteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['users.resendInvite']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['users.resendInvite']['post']>[0]
        options?: Parameters<(typeof client)['users.resendInvite']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['users.resendInvite']['post']>[0]
            options?: Parameters<(typeof client)['users.resendInvite']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['users.resendInvite'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersNotificationsSubscribeKey() {
  return ['users.notificationsSubscribe', '/users.notificationsSubscribe', 'POST'] as const
}

export function usePostUsersNotificationsSubscribe<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['users.notificationsSubscribe']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['users.notificationsSubscribe']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['users.notificationsSubscribe']['post']>[0]
      options?: Parameters<(typeof client)['users.notificationsSubscribe']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersNotificationsSubscribeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['users.notificationsSubscribe']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['users.notificationsSubscribe']['post']>[0]
        options?: Parameters<(typeof client)['users.notificationsSubscribe']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['users.notificationsSubscribe']['post']>[0]
            options?: Parameters<(typeof client)['users.notificationsSubscribe']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['users.notificationsSubscribe'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersNotificationsUnsubscribeKey() {
  return ['users.notificationsUnsubscribe', '/users.notificationsUnsubscribe', 'POST'] as const
}

export function usePostUsersNotificationsUnsubscribe<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['users.notificationsUnsubscribe']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['users.notificationsUnsubscribe']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['users.notificationsUnsubscribe']['post']>[0]
      options?: Parameters<(typeof client)['users.notificationsUnsubscribe']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersNotificationsUnsubscribeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['users.notificationsUnsubscribe']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['users.notificationsUnsubscribe']['post']>[0]
        options?: Parameters<(typeof client)['users.notificationsUnsubscribe']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['users.notificationsUnsubscribe']['post']>[0]
            options?: Parameters<(typeof client)['users.notificationsUnsubscribe']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['users.notificationsUnsubscribe'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostViewsListKey() {
  return ['views.list', '/views.list', 'POST'] as const
}

export function usePostViewsList<
  TError = Exclude<Awaited<ReturnType<(typeof client)['views.list']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['views.list']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['views.list']['post']>[0]
      options?: Parameters<(typeof client)['views.list']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostViewsListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['views.list']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['views.list']['post']>[0]
        options?: Parameters<(typeof client)['views.list']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['views.list']['post']>[0]
            options?: Parameters<(typeof client)['views.list']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['views.list'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWebhookSubscriptionsListKey() {
  return ['webhookSubscriptions.list', '/webhookSubscriptions.list', 'POST'] as const
}

export function usePostWebhookSubscriptionsList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['webhookSubscriptions.list']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['webhookSubscriptions.list']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['webhookSubscriptions.list']['post']>[0]
      options?: Parameters<(typeof client)['webhookSubscriptions.list']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWebhookSubscriptionsListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['webhookSubscriptions.list']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['webhookSubscriptions.list']['post']>[0]
        options?: Parameters<(typeof client)['webhookSubscriptions.list']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['webhookSubscriptions.list']['post']>[0]
            options?: Parameters<(typeof client)['webhookSubscriptions.list']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['webhookSubscriptions.list'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWebhookSubscriptionsCreateKey() {
  return ['webhookSubscriptions.create', '/webhookSubscriptions.create', 'POST'] as const
}

export function usePostWebhookSubscriptionsCreate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['webhookSubscriptions.create']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['webhookSubscriptions.create']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['webhookSubscriptions.create']['post']>[0]
      options?: Parameters<(typeof client)['webhookSubscriptions.create']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWebhookSubscriptionsCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['webhookSubscriptions.create']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['webhookSubscriptions.create']['post']>[0]
        options?: Parameters<(typeof client)['webhookSubscriptions.create']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['webhookSubscriptions.create']['post']>[0]
            options?: Parameters<(typeof client)['webhookSubscriptions.create']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['webhookSubscriptions.create'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWebhookSubscriptionsUpdateKey() {
  return ['webhookSubscriptions.update', '/webhookSubscriptions.update', 'POST'] as const
}

export function usePostWebhookSubscriptionsUpdate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['webhookSubscriptions.update']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['webhookSubscriptions.update']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['webhookSubscriptions.update']['post']>[0]
      options?: Parameters<(typeof client)['webhookSubscriptions.update']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWebhookSubscriptionsUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['webhookSubscriptions.update']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['webhookSubscriptions.update']['post']>[0]
        options?: Parameters<(typeof client)['webhookSubscriptions.update']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['webhookSubscriptions.update']['post']>[0]
            options?: Parameters<(typeof client)['webhookSubscriptions.update']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['webhookSubscriptions.update'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWebhookSubscriptionsDeleteKey() {
  return ['webhookSubscriptions.delete', '/webhookSubscriptions.delete', 'POST'] as const
}

export function usePostWebhookSubscriptionsDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['webhookSubscriptions.delete']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['webhookSubscriptions.delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['webhookSubscriptions.delete']['post']>[0]
      options?: Parameters<(typeof client)['webhookSubscriptions.delete']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWebhookSubscriptionsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['webhookSubscriptions.delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['webhookSubscriptions.delete']['post']>[0]
        options?: Parameters<(typeof client)['webhookSubscriptions.delete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['webhookSubscriptions.delete']['post']>[0]
            options?: Parameters<(typeof client)['webhookSubscriptions.delete']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['webhookSubscriptions.delete'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
