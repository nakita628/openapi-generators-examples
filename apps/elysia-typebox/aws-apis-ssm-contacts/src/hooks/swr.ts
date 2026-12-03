import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getXAmzTargetSSMContactsAcceptPageKey() {
  return ['#X-Amz-Target=SSMContacts.AcceptPage'] as const
}

export function getXAmzTargetSSMContactsActivateContactChannelKey() {
  return ['#X-Amz-Target=SSMContacts.ActivateContactChannel'] as const
}

export function getXAmzTargetSSMContactsCreateContactKey() {
  return ['#X-Amz-Target=SSMContacts.CreateContact'] as const
}

export function getXAmzTargetSSMContactsCreateContactChannelKey() {
  return ['#X-Amz-Target=SSMContacts.CreateContactChannel'] as const
}

export function getXAmzTargetSSMContactsCreateRotationKey() {
  return ['#X-Amz-Target=SSMContacts.CreateRotation'] as const
}

export function getXAmzTargetSSMContactsCreateRotationOverrideKey() {
  return ['#X-Amz-Target=SSMContacts.CreateRotationOverride'] as const
}

export function getXAmzTargetSSMContactsDeactivateContactChannelKey() {
  return ['#X-Amz-Target=SSMContacts.DeactivateContactChannel'] as const
}

export function getXAmzTargetSSMContactsDeleteContactKey() {
  return ['#X-Amz-Target=SSMContacts.DeleteContact'] as const
}

export function getXAmzTargetSSMContactsDeleteContactChannelKey() {
  return ['#X-Amz-Target=SSMContacts.DeleteContactChannel'] as const
}

export function getXAmzTargetSSMContactsDeleteRotationKey() {
  return ['#X-Amz-Target=SSMContacts.DeleteRotation'] as const
}

export function getXAmzTargetSSMContactsDeleteRotationOverrideKey() {
  return ['#X-Amz-Target=SSMContacts.DeleteRotationOverride'] as const
}

export function getXAmzTargetSSMContactsDescribeEngagementKey() {
  return ['#X-Amz-Target=SSMContacts.DescribeEngagement'] as const
}

export function getXAmzTargetSSMContactsDescribePageKey() {
  return ['#X-Amz-Target=SSMContacts.DescribePage'] as const
}

export function getXAmzTargetSSMContactsGetContactKey() {
  return ['#X-Amz-Target=SSMContacts.GetContact'] as const
}

export function getXAmzTargetSSMContactsGetContactChannelKey() {
  return ['#X-Amz-Target=SSMContacts.GetContactChannel'] as const
}

export function getXAmzTargetSSMContactsGetContactPolicyKey() {
  return ['#X-Amz-Target=SSMContacts.GetContactPolicy'] as const
}

export function getXAmzTargetSSMContactsGetRotationKey() {
  return ['#X-Amz-Target=SSMContacts.GetRotation'] as const
}

export function getXAmzTargetSSMContactsGetRotationOverrideKey() {
  return ['#X-Amz-Target=SSMContacts.GetRotationOverride'] as const
}

export function getXAmzTargetSSMContactsListContactChannelsKey() {
  return ['#X-Amz-Target=SSMContacts.ListContactChannels'] as const
}

export function getXAmzTargetSSMContactsListContactsKey() {
  return ['#X-Amz-Target=SSMContacts.ListContacts'] as const
}

export function getXAmzTargetSSMContactsListEngagementsKey() {
  return ['#X-Amz-Target=SSMContacts.ListEngagements'] as const
}

export function getXAmzTargetSSMContactsListPageReceiptsKey() {
  return ['#X-Amz-Target=SSMContacts.ListPageReceipts'] as const
}

export function getXAmzTargetSSMContactsListPageResolutionsKey() {
  return ['#X-Amz-Target=SSMContacts.ListPageResolutions'] as const
}

export function getXAmzTargetSSMContactsListPagesByContactKey() {
  return ['#X-Amz-Target=SSMContacts.ListPagesByContact'] as const
}

export function getXAmzTargetSSMContactsListPagesByEngagementKey() {
  return ['#X-Amz-Target=SSMContacts.ListPagesByEngagement'] as const
}

export function getXAmzTargetSSMContactsListPreviewRotationShiftsKey() {
  return ['#X-Amz-Target=SSMContacts.ListPreviewRotationShifts'] as const
}

export function getXAmzTargetSSMContactsListRotationOverridesKey() {
  return ['#X-Amz-Target=SSMContacts.ListRotationOverrides'] as const
}

export function getXAmzTargetSSMContactsListRotationShiftsKey() {
  return ['#X-Amz-Target=SSMContacts.ListRotationShifts'] as const
}

export function getXAmzTargetSSMContactsListRotationsKey() {
  return ['#X-Amz-Target=SSMContacts.ListRotations'] as const
}

export function getXAmzTargetSSMContactsListTagsForResourceKey() {
  return ['#X-Amz-Target=SSMContacts.ListTagsForResource'] as const
}

export function getXAmzTargetSSMContactsPutContactPolicyKey() {
  return ['#X-Amz-Target=SSMContacts.PutContactPolicy'] as const
}

export function getXAmzTargetSSMContactsSendActivationCodeKey() {
  return ['#X-Amz-Target=SSMContacts.SendActivationCode'] as const
}

export function getXAmzTargetSSMContactsStartEngagementKey() {
  return ['#X-Amz-Target=SSMContacts.StartEngagement'] as const
}

export function getXAmzTargetSSMContactsStopEngagementKey() {
  return ['#X-Amz-Target=SSMContacts.StopEngagement'] as const
}

export function getXAmzTargetSSMContactsTagResourceKey() {
  return ['#X-Amz-Target=SSMContacts.TagResource'] as const
}

export function getXAmzTargetSSMContactsUntagResourceKey() {
  return ['#X-Amz-Target=SSMContacts.UntagResource'] as const
}

export function getXAmzTargetSSMContactsUpdateContactKey() {
  return ['#X-Amz-Target=SSMContacts.UpdateContact'] as const
}

export function getXAmzTargetSSMContactsUpdateContactChannelKey() {
  return ['#X-Amz-Target=SSMContacts.UpdateContactChannel'] as const
}

export function getXAmzTargetSSMContactsUpdateRotationKey() {
  return ['#X-Amz-Target=SSMContacts.UpdateRotation'] as const
}

export function getPostXAmzTargetSSMContactsAcceptPageKey() {
  return [
    '#X-Amz-Target=SSMContacts.AcceptPage',
    '/#X-Amz-Target=SSMContacts.AcceptPage',
    'POST',
  ] as const
}

export function usePostXAmzTargetSSMContactsAcceptPage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.AcceptPage']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.AcceptPage']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.AcceptPage']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.AcceptPage']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSSMContactsAcceptPageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.AcceptPage']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.AcceptPage']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.AcceptPage']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.AcceptPage']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.AcceptPage']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SSMContacts.AcceptPage'].post(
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

export function getPostXAmzTargetSSMContactsActivateContactChannelKey() {
  return [
    '#X-Amz-Target=SSMContacts.ActivateContactChannel',
    '/#X-Amz-Target=SSMContacts.ActivateContactChannel',
    'POST',
  ] as const
}

export function usePostXAmzTargetSSMContactsActivateContactChannel<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ActivateContactChannel']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ActivateContactChannel']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SSMContacts.ActivateContactChannel']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SSMContacts.ActivateContactChannel']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSSMContactsActivateContactChannelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ActivateContactChannel']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SSMContacts.ActivateContactChannel']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SSMContacts.ActivateContactChannel']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.ActivateContactChannel']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.ActivateContactChannel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SSMContacts.ActivateContactChannel'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSSMContactsCreateContactKey() {
  return [
    '#X-Amz-Target=SSMContacts.CreateContact',
    '/#X-Amz-Target=SSMContacts.CreateContact',
    'POST',
  ] as const
}

export function usePostXAmzTargetSSMContactsCreateContact<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.CreateContact']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.CreateContact']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.CreateContact']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.CreateContact']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSSMContactsCreateContactKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.CreateContact']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.CreateContact']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.CreateContact']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.CreateContact']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.CreateContact']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SSMContacts.CreateContact'].post(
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

export function getPostXAmzTargetSSMContactsCreateContactChannelKey() {
  return [
    '#X-Amz-Target=SSMContacts.CreateContactChannel',
    '/#X-Amz-Target=SSMContacts.CreateContactChannel',
    'POST',
  ] as const
}

export function usePostXAmzTargetSSMContactsCreateContactChannel<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.CreateContactChannel']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.CreateContactChannel']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.CreateContactChannel']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SSMContacts.CreateContactChannel']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSSMContactsCreateContactChannelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.CreateContactChannel']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SSMContacts.CreateContactChannel']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SSMContacts.CreateContactChannel']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.CreateContactChannel']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.CreateContactChannel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SSMContacts.CreateContactChannel'].post(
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

export function getPostXAmzTargetSSMContactsCreateRotationKey() {
  return [
    '#X-Amz-Target=SSMContacts.CreateRotation',
    '/#X-Amz-Target=SSMContacts.CreateRotation',
    'POST',
  ] as const
}

export function usePostXAmzTargetSSMContactsCreateRotation<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.CreateRotation']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.CreateRotation']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.CreateRotation']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.CreateRotation']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSSMContactsCreateRotationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.CreateRotation']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.CreateRotation']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.CreateRotation']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.CreateRotation']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.CreateRotation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SSMContacts.CreateRotation'].post(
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

export function getPostXAmzTargetSSMContactsCreateRotationOverrideKey() {
  return [
    '#X-Amz-Target=SSMContacts.CreateRotationOverride',
    '/#X-Amz-Target=SSMContacts.CreateRotationOverride',
    'POST',
  ] as const
}

export function usePostXAmzTargetSSMContactsCreateRotationOverride<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.CreateRotationOverride']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.CreateRotationOverride']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SSMContacts.CreateRotationOverride']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SSMContacts.CreateRotationOverride']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSSMContactsCreateRotationOverrideKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.CreateRotationOverride']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SSMContacts.CreateRotationOverride']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SSMContacts.CreateRotationOverride']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.CreateRotationOverride']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.CreateRotationOverride']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SSMContacts.CreateRotationOverride'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSSMContactsDeactivateContactChannelKey() {
  return [
    '#X-Amz-Target=SSMContacts.DeactivateContactChannel',
    '/#X-Amz-Target=SSMContacts.DeactivateContactChannel',
    'POST',
  ] as const
}

export function usePostXAmzTargetSSMContactsDeactivateContactChannel<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.DeactivateContactChannel']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.DeactivateContactChannel']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SSMContacts.DeactivateContactChannel']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SSMContacts.DeactivateContactChannel']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSSMContactsDeactivateContactChannelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.DeactivateContactChannel']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SSMContacts.DeactivateContactChannel']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SSMContacts.DeactivateContactChannel']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.DeactivateContactChannel']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.DeactivateContactChannel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SSMContacts.DeactivateContactChannel'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSSMContactsDeleteContactKey() {
  return [
    '#X-Amz-Target=SSMContacts.DeleteContact',
    '/#X-Amz-Target=SSMContacts.DeleteContact',
    'POST',
  ] as const
}

export function usePostXAmzTargetSSMContactsDeleteContact<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.DeleteContact']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.DeleteContact']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.DeleteContact']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.DeleteContact']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSSMContactsDeleteContactKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.DeleteContact']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.DeleteContact']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.DeleteContact']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.DeleteContact']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.DeleteContact']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SSMContacts.DeleteContact'].post(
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

export function getPostXAmzTargetSSMContactsDeleteContactChannelKey() {
  return [
    '#X-Amz-Target=SSMContacts.DeleteContactChannel',
    '/#X-Amz-Target=SSMContacts.DeleteContactChannel',
    'POST',
  ] as const
}

export function usePostXAmzTargetSSMContactsDeleteContactChannel<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.DeleteContactChannel']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.DeleteContactChannel']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.DeleteContactChannel']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SSMContacts.DeleteContactChannel']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSSMContactsDeleteContactChannelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.DeleteContactChannel']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SSMContacts.DeleteContactChannel']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SSMContacts.DeleteContactChannel']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.DeleteContactChannel']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.DeleteContactChannel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SSMContacts.DeleteContactChannel'].post(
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

export function getPostXAmzTargetSSMContactsDeleteRotationKey() {
  return [
    '#X-Amz-Target=SSMContacts.DeleteRotation',
    '/#X-Amz-Target=SSMContacts.DeleteRotation',
    'POST',
  ] as const
}

export function usePostXAmzTargetSSMContactsDeleteRotation<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.DeleteRotation']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.DeleteRotation']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.DeleteRotation']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.DeleteRotation']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSSMContactsDeleteRotationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.DeleteRotation']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.DeleteRotation']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.DeleteRotation']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.DeleteRotation']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.DeleteRotation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SSMContacts.DeleteRotation'].post(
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

export function getPostXAmzTargetSSMContactsDeleteRotationOverrideKey() {
  return [
    '#X-Amz-Target=SSMContacts.DeleteRotationOverride',
    '/#X-Amz-Target=SSMContacts.DeleteRotationOverride',
    'POST',
  ] as const
}

export function usePostXAmzTargetSSMContactsDeleteRotationOverride<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.DeleteRotationOverride']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.DeleteRotationOverride']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SSMContacts.DeleteRotationOverride']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SSMContacts.DeleteRotationOverride']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSSMContactsDeleteRotationOverrideKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.DeleteRotationOverride']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SSMContacts.DeleteRotationOverride']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SSMContacts.DeleteRotationOverride']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.DeleteRotationOverride']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.DeleteRotationOverride']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SSMContacts.DeleteRotationOverride'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSSMContactsDescribeEngagementKey() {
  return [
    '#X-Amz-Target=SSMContacts.DescribeEngagement',
    '/#X-Amz-Target=SSMContacts.DescribeEngagement',
    'POST',
  ] as const
}

export function usePostXAmzTargetSSMContactsDescribeEngagement<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.DescribeEngagement']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.DescribeEngagement']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.DescribeEngagement']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SSMContacts.DescribeEngagement']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSSMContactsDescribeEngagementKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.DescribeEngagement']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.DescribeEngagement']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SSMContacts.DescribeEngagement']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.DescribeEngagement']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.DescribeEngagement']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SSMContacts.DescribeEngagement'].post(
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

export function getPostXAmzTargetSSMContactsDescribePageKey() {
  return [
    '#X-Amz-Target=SSMContacts.DescribePage',
    '/#X-Amz-Target=SSMContacts.DescribePage',
    'POST',
  ] as const
}

export function usePostXAmzTargetSSMContactsDescribePage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.DescribePage']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.DescribePage']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.DescribePage']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.DescribePage']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSSMContactsDescribePageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.DescribePage']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.DescribePage']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.DescribePage']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.DescribePage']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.DescribePage']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SSMContacts.DescribePage'].post(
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

export function getPostXAmzTargetSSMContactsGetContactKey() {
  return [
    '#X-Amz-Target=SSMContacts.GetContact',
    '/#X-Amz-Target=SSMContacts.GetContact',
    'POST',
  ] as const
}

export function usePostXAmzTargetSSMContactsGetContact<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.GetContact']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.GetContact']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.GetContact']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.GetContact']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSSMContactsGetContactKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.GetContact']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.GetContact']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.GetContact']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.GetContact']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.GetContact']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SSMContacts.GetContact'].post(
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

export function getPostXAmzTargetSSMContactsGetContactChannelKey() {
  return [
    '#X-Amz-Target=SSMContacts.GetContactChannel',
    '/#X-Amz-Target=SSMContacts.GetContactChannel',
    'POST',
  ] as const
}

export function usePostXAmzTargetSSMContactsGetContactChannel<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.GetContactChannel']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.GetContactChannel']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.GetContactChannel']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.GetContactChannel']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSSMContactsGetContactChannelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.GetContactChannel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.GetContactChannel']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SSMContacts.GetContactChannel']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.GetContactChannel']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.GetContactChannel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SSMContacts.GetContactChannel'].post(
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

export function getPostXAmzTargetSSMContactsGetContactPolicyKey() {
  return [
    '#X-Amz-Target=SSMContacts.GetContactPolicy',
    '/#X-Amz-Target=SSMContacts.GetContactPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetSSMContactsGetContactPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.GetContactPolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.GetContactPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.GetContactPolicy']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.GetContactPolicy']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSSMContactsGetContactPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.GetContactPolicy']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.GetContactPolicy']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SSMContacts.GetContactPolicy']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.GetContactPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.GetContactPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SSMContacts.GetContactPolicy'].post(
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

export function getPostXAmzTargetSSMContactsGetRotationKey() {
  return [
    '#X-Amz-Target=SSMContacts.GetRotation',
    '/#X-Amz-Target=SSMContacts.GetRotation',
    'POST',
  ] as const
}

export function usePostXAmzTargetSSMContactsGetRotation<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.GetRotation']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.GetRotation']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.GetRotation']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.GetRotation']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSSMContactsGetRotationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.GetRotation']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.GetRotation']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.GetRotation']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.GetRotation']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.GetRotation']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SSMContacts.GetRotation'].post(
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

export function getPostXAmzTargetSSMContactsGetRotationOverrideKey() {
  return [
    '#X-Amz-Target=SSMContacts.GetRotationOverride',
    '/#X-Amz-Target=SSMContacts.GetRotationOverride',
    'POST',
  ] as const
}

export function usePostXAmzTargetSSMContactsGetRotationOverride<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.GetRotationOverride']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.GetRotationOverride']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.GetRotationOverride']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SSMContacts.GetRotationOverride']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSSMContactsGetRotationOverrideKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.GetRotationOverride']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SSMContacts.GetRotationOverride']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SSMContacts.GetRotationOverride']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.GetRotationOverride']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.GetRotationOverride']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SSMContacts.GetRotationOverride'].post(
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

export function getPostXAmzTargetSSMContactsListContactChannelsKey() {
  return [
    '#X-Amz-Target=SSMContacts.ListContactChannels',
    '/#X-Amz-Target=SSMContacts.ListContactChannels',
    'POST',
  ] as const
}

export function usePostXAmzTargetSSMContactsListContactChannels<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListContactChannels']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListContactChannels']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.ListContactChannels']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SSMContacts.ListContactChannels']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSSMContactsListContactChannelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListContactChannels']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SSMContacts.ListContactChannels']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SSMContacts.ListContactChannels']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.ListContactChannels']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.ListContactChannels']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SSMContacts.ListContactChannels'].post(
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

export function getPostXAmzTargetSSMContactsListContactsKey() {
  return [
    '#X-Amz-Target=SSMContacts.ListContacts',
    '/#X-Amz-Target=SSMContacts.ListContacts',
    'POST',
  ] as const
}

export function usePostXAmzTargetSSMContactsListContacts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListContacts']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListContacts']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.ListContacts']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.ListContacts']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSSMContactsListContactsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListContacts']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.ListContacts']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.ListContacts']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.ListContacts']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.ListContacts']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SSMContacts.ListContacts'].post(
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

export function getPostXAmzTargetSSMContactsListEngagementsKey() {
  return [
    '#X-Amz-Target=SSMContacts.ListEngagements',
    '/#X-Amz-Target=SSMContacts.ListEngagements',
    'POST',
  ] as const
}

export function usePostXAmzTargetSSMContactsListEngagements<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListEngagements']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListEngagements']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.ListEngagements']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.ListEngagements']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSSMContactsListEngagementsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListEngagements']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.ListEngagements']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.ListEngagements']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.ListEngagements']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.ListEngagements']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SSMContacts.ListEngagements'].post(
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

export function getPostXAmzTargetSSMContactsListPageReceiptsKey() {
  return [
    '#X-Amz-Target=SSMContacts.ListPageReceipts',
    '/#X-Amz-Target=SSMContacts.ListPageReceipts',
    'POST',
  ] as const
}

export function usePostXAmzTargetSSMContactsListPageReceipts<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListPageReceipts']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListPageReceipts']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.ListPageReceipts']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.ListPageReceipts']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSSMContactsListPageReceiptsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListPageReceipts']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.ListPageReceipts']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SSMContacts.ListPageReceipts']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.ListPageReceipts']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.ListPageReceipts']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SSMContacts.ListPageReceipts'].post(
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

export function getPostXAmzTargetSSMContactsListPageResolutionsKey() {
  return [
    '#X-Amz-Target=SSMContacts.ListPageResolutions',
    '/#X-Amz-Target=SSMContacts.ListPageResolutions',
    'POST',
  ] as const
}

export function usePostXAmzTargetSSMContactsListPageResolutions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListPageResolutions']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListPageResolutions']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.ListPageResolutions']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SSMContacts.ListPageResolutions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSSMContactsListPageResolutionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListPageResolutions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SSMContacts.ListPageResolutions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SSMContacts.ListPageResolutions']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.ListPageResolutions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.ListPageResolutions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SSMContacts.ListPageResolutions'].post(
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

export function getPostXAmzTargetSSMContactsListPagesByContactKey() {
  return [
    '#X-Amz-Target=SSMContacts.ListPagesByContact',
    '/#X-Amz-Target=SSMContacts.ListPagesByContact',
    'POST',
  ] as const
}

export function usePostXAmzTargetSSMContactsListPagesByContact<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListPagesByContact']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListPagesByContact']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.ListPagesByContact']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SSMContacts.ListPagesByContact']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSSMContactsListPagesByContactKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListPagesByContact']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.ListPagesByContact']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SSMContacts.ListPagesByContact']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.ListPagesByContact']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.ListPagesByContact']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SSMContacts.ListPagesByContact'].post(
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

export function getPostXAmzTargetSSMContactsListPagesByEngagementKey() {
  return [
    '#X-Amz-Target=SSMContacts.ListPagesByEngagement',
    '/#X-Amz-Target=SSMContacts.ListPagesByEngagement',
    'POST',
  ] as const
}

export function usePostXAmzTargetSSMContactsListPagesByEngagement<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListPagesByEngagement']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListPagesByEngagement']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SSMContacts.ListPagesByEngagement']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SSMContacts.ListPagesByEngagement']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSSMContactsListPagesByEngagementKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListPagesByEngagement']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SSMContacts.ListPagesByEngagement']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SSMContacts.ListPagesByEngagement']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.ListPagesByEngagement']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.ListPagesByEngagement']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SSMContacts.ListPagesByEngagement'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSSMContactsListPreviewRotationShiftsKey() {
  return [
    '#X-Amz-Target=SSMContacts.ListPreviewRotationShifts',
    '/#X-Amz-Target=SSMContacts.ListPreviewRotationShifts',
    'POST',
  ] as const
}

export function usePostXAmzTargetSSMContactsListPreviewRotationShifts<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListPreviewRotationShifts']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListPreviewRotationShifts']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SSMContacts.ListPreviewRotationShifts']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SSMContacts.ListPreviewRotationShifts']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSSMContactsListPreviewRotationShiftsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListPreviewRotationShifts']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SSMContacts.ListPreviewRotationShifts']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SSMContacts.ListPreviewRotationShifts']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.ListPreviewRotationShifts']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.ListPreviewRotationShifts']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SSMContacts.ListPreviewRotationShifts'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSSMContactsListRotationOverridesKey() {
  return [
    '#X-Amz-Target=SSMContacts.ListRotationOverrides',
    '/#X-Amz-Target=SSMContacts.ListRotationOverrides',
    'POST',
  ] as const
}

export function usePostXAmzTargetSSMContactsListRotationOverrides<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListRotationOverrides']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListRotationOverrides']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SSMContacts.ListRotationOverrides']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SSMContacts.ListRotationOverrides']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSSMContactsListRotationOverridesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListRotationOverrides']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SSMContacts.ListRotationOverrides']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SSMContacts.ListRotationOverrides']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.ListRotationOverrides']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.ListRotationOverrides']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SSMContacts.ListRotationOverrides'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSSMContactsListRotationShiftsKey() {
  return [
    '#X-Amz-Target=SSMContacts.ListRotationShifts',
    '/#X-Amz-Target=SSMContacts.ListRotationShifts',
    'POST',
  ] as const
}

export function usePostXAmzTargetSSMContactsListRotationShifts<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListRotationShifts']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListRotationShifts']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.ListRotationShifts']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SSMContacts.ListRotationShifts']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSSMContactsListRotationShiftsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListRotationShifts']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.ListRotationShifts']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SSMContacts.ListRotationShifts']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.ListRotationShifts']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.ListRotationShifts']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SSMContacts.ListRotationShifts'].post(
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

export function getPostXAmzTargetSSMContactsListRotationsKey() {
  return [
    '#X-Amz-Target=SSMContacts.ListRotations',
    '/#X-Amz-Target=SSMContacts.ListRotations',
    'POST',
  ] as const
}

export function usePostXAmzTargetSSMContactsListRotations<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListRotations']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListRotations']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.ListRotations']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.ListRotations']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSSMContactsListRotationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListRotations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.ListRotations']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.ListRotations']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.ListRotations']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.ListRotations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SSMContacts.ListRotations'].post(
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

export function getPostXAmzTargetSSMContactsListTagsForResourceKey() {
  return [
    '#X-Amz-Target=SSMContacts.ListTagsForResource',
    '/#X-Amz-Target=SSMContacts.ListTagsForResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetSSMContactsListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListTagsForResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListTagsForResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.ListTagsForResource']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SSMContacts.ListTagsForResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSSMContactsListTagsForResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListTagsForResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SSMContacts.ListTagsForResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SSMContacts.ListTagsForResource']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.ListTagsForResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SSMContacts.ListTagsForResource'].post(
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

export function getPostXAmzTargetSSMContactsPutContactPolicyKey() {
  return [
    '#X-Amz-Target=SSMContacts.PutContactPolicy',
    '/#X-Amz-Target=SSMContacts.PutContactPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetSSMContactsPutContactPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.PutContactPolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.PutContactPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.PutContactPolicy']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.PutContactPolicy']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSSMContactsPutContactPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.PutContactPolicy']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.PutContactPolicy']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SSMContacts.PutContactPolicy']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.PutContactPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.PutContactPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SSMContacts.PutContactPolicy'].post(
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

export function getPostXAmzTargetSSMContactsSendActivationCodeKey() {
  return [
    '#X-Amz-Target=SSMContacts.SendActivationCode',
    '/#X-Amz-Target=SSMContacts.SendActivationCode',
    'POST',
  ] as const
}

export function usePostXAmzTargetSSMContactsSendActivationCode<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.SendActivationCode']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.SendActivationCode']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.SendActivationCode']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SSMContacts.SendActivationCode']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSSMContactsSendActivationCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.SendActivationCode']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.SendActivationCode']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SSMContacts.SendActivationCode']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.SendActivationCode']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.SendActivationCode']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SSMContacts.SendActivationCode'].post(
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

export function getPostXAmzTargetSSMContactsStartEngagementKey() {
  return [
    '#X-Amz-Target=SSMContacts.StartEngagement',
    '/#X-Amz-Target=SSMContacts.StartEngagement',
    'POST',
  ] as const
}

export function usePostXAmzTargetSSMContactsStartEngagement<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.StartEngagement']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.StartEngagement']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.StartEngagement']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.StartEngagement']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSSMContactsStartEngagementKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.StartEngagement']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.StartEngagement']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.StartEngagement']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.StartEngagement']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.StartEngagement']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SSMContacts.StartEngagement'].post(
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

export function getPostXAmzTargetSSMContactsStopEngagementKey() {
  return [
    '#X-Amz-Target=SSMContacts.StopEngagement',
    '/#X-Amz-Target=SSMContacts.StopEngagement',
    'POST',
  ] as const
}

export function usePostXAmzTargetSSMContactsStopEngagement<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.StopEngagement']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.StopEngagement']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.StopEngagement']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.StopEngagement']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSSMContactsStopEngagementKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.StopEngagement']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.StopEngagement']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.StopEngagement']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.StopEngagement']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.StopEngagement']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SSMContacts.StopEngagement'].post(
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

export function getPostXAmzTargetSSMContactsTagResourceKey() {
  return [
    '#X-Amz-Target=SSMContacts.TagResource',
    '/#X-Amz-Target=SSMContacts.TagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetSSMContactsTagResource<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.TagResource']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.TagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.TagResource']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSSMContactsTagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.TagResource']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.TagResource']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.TagResource']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.TagResource']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.TagResource']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SSMContacts.TagResource'].post(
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

export function getPostXAmzTargetSSMContactsUntagResourceKey() {
  return [
    '#X-Amz-Target=SSMContacts.UntagResource',
    '/#X-Amz-Target=SSMContacts.UntagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetSSMContactsUntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.UntagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.UntagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.UntagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.UntagResource']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSSMContactsUntagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.UntagResource']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.UntagResource']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.UntagResource']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.UntagResource']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.UntagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SSMContacts.UntagResource'].post(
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

export function getPostXAmzTargetSSMContactsUpdateContactKey() {
  return [
    '#X-Amz-Target=SSMContacts.UpdateContact',
    '/#X-Amz-Target=SSMContacts.UpdateContact',
    'POST',
  ] as const
}

export function usePostXAmzTargetSSMContactsUpdateContact<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.UpdateContact']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.UpdateContact']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.UpdateContact']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.UpdateContact']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSSMContactsUpdateContactKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.UpdateContact']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.UpdateContact']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.UpdateContact']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.UpdateContact']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.UpdateContact']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SSMContacts.UpdateContact'].post(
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

export function getPostXAmzTargetSSMContactsUpdateContactChannelKey() {
  return [
    '#X-Amz-Target=SSMContacts.UpdateContactChannel',
    '/#X-Amz-Target=SSMContacts.UpdateContactChannel',
    'POST',
  ] as const
}

export function usePostXAmzTargetSSMContactsUpdateContactChannel<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.UpdateContactChannel']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.UpdateContactChannel']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.UpdateContactChannel']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SSMContacts.UpdateContactChannel']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSSMContactsUpdateContactChannelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.UpdateContactChannel']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SSMContacts.UpdateContactChannel']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SSMContacts.UpdateContactChannel']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.UpdateContactChannel']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.UpdateContactChannel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SSMContacts.UpdateContactChannel'].post(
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

export function getPostXAmzTargetSSMContactsUpdateRotationKey() {
  return [
    '#X-Amz-Target=SSMContacts.UpdateRotation',
    '/#X-Amz-Target=SSMContacts.UpdateRotation',
    'POST',
  ] as const
}

export function usePostXAmzTargetSSMContactsUpdateRotation<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.UpdateRotation']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.UpdateRotation']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.UpdateRotation']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.UpdateRotation']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSSMContactsUpdateRotationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.UpdateRotation']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.UpdateRotation']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.UpdateRotation']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.UpdateRotation']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.UpdateRotation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SSMContacts.UpdateRotation'].post(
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
