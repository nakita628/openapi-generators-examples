import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function getPostXAmzTargetSSMContactsAcceptPageMutationKey() {
  return [
    '#X-Amz-Target=SSMContacts.AcceptPage',
    '/#X-Amz-Target=SSMContacts.AcceptPage',
    'POST',
  ] as const
}

export function getPostXAmzTargetSSMContactsAcceptPageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.AcceptPage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.AcceptPage']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.AcceptPage']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.AcceptPage']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSSMContactsAcceptPageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SSMContacts.AcceptPage'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSSMContactsAcceptPage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.AcceptPage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.AcceptPage']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.AcceptPage']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.AcceptPage']['post']>[1]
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
    const mutationDefaults = getPostXAmzTargetSSMContactsAcceptPageMutationOptions<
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

export function getPostXAmzTargetSSMContactsActivateContactChannelMutationKey() {
  return [
    '#X-Amz-Target=SSMContacts.ActivateContactChannel',
    '/#X-Amz-Target=SSMContacts.ActivateContactChannel',
    'POST',
  ] as const
}

export function getPostXAmzTargetSSMContactsActivateContactChannelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ActivateContactChannel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ActivateContactChannel']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SSMContacts.ActivateContactChannel']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SSMContacts.ActivateContactChannel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSSMContactsActivateContactChannelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SSMContacts.ActivateContactChannel'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSSMContactsActivateContactChannel<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ActivateContactChannel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SSMContacts.ActivateContactChannel']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.ActivateContactChannel']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.ActivateContactChannel']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetSSMContactsActivateContactChannelMutationOptions<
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

export function getPostXAmzTargetSSMContactsCreateContactMutationKey() {
  return [
    '#X-Amz-Target=SSMContacts.CreateContact',
    '/#X-Amz-Target=SSMContacts.CreateContact',
    'POST',
  ] as const
}

export function getPostXAmzTargetSSMContactsCreateContactMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.CreateContact']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.CreateContact']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.CreateContact']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.CreateContact']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSSMContactsCreateContactMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SSMContacts.CreateContact'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSSMContactsCreateContact<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.CreateContact']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.CreateContact']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.CreateContact']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.CreateContact']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetSSMContactsCreateContactMutationOptions<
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

export function getPostXAmzTargetSSMContactsCreateContactChannelMutationKey() {
  return [
    '#X-Amz-Target=SSMContacts.CreateContactChannel',
    '/#X-Amz-Target=SSMContacts.CreateContactChannel',
    'POST',
  ] as const
}

export function getPostXAmzTargetSSMContactsCreateContactChannelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.CreateContactChannel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.CreateContactChannel']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.CreateContactChannel']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SSMContacts.CreateContactChannel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSSMContactsCreateContactChannelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SSMContacts.CreateContactChannel'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSSMContactsCreateContactChannel<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.CreateContactChannel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.CreateContactChannel']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.CreateContactChannel']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.CreateContactChannel']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetSSMContactsCreateContactChannelMutationOptions<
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

export function getPostXAmzTargetSSMContactsCreateRotationMutationKey() {
  return [
    '#X-Amz-Target=SSMContacts.CreateRotation',
    '/#X-Amz-Target=SSMContacts.CreateRotation',
    'POST',
  ] as const
}

export function getPostXAmzTargetSSMContactsCreateRotationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.CreateRotation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.CreateRotation']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.CreateRotation']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.CreateRotation']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSSMContactsCreateRotationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SSMContacts.CreateRotation'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSSMContactsCreateRotation<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.CreateRotation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.CreateRotation']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.CreateRotation']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.CreateRotation']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetSSMContactsCreateRotationMutationOptions<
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

export function getPostXAmzTargetSSMContactsCreateRotationOverrideMutationKey() {
  return [
    '#X-Amz-Target=SSMContacts.CreateRotationOverride',
    '/#X-Amz-Target=SSMContacts.CreateRotationOverride',
    'POST',
  ] as const
}

export function getPostXAmzTargetSSMContactsCreateRotationOverrideMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.CreateRotationOverride']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.CreateRotationOverride']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SSMContacts.CreateRotationOverride']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SSMContacts.CreateRotationOverride']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSSMContactsCreateRotationOverrideMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SSMContacts.CreateRotationOverride'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSSMContactsCreateRotationOverride<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.CreateRotationOverride']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SSMContacts.CreateRotationOverride']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.CreateRotationOverride']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.CreateRotationOverride']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetSSMContactsCreateRotationOverrideMutationOptions<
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

export function getPostXAmzTargetSSMContactsDeactivateContactChannelMutationKey() {
  return [
    '#X-Amz-Target=SSMContacts.DeactivateContactChannel',
    '/#X-Amz-Target=SSMContacts.DeactivateContactChannel',
    'POST',
  ] as const
}

export function getPostXAmzTargetSSMContactsDeactivateContactChannelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.DeactivateContactChannel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.DeactivateContactChannel']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SSMContacts.DeactivateContactChannel']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SSMContacts.DeactivateContactChannel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSSMContactsDeactivateContactChannelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SSMContacts.DeactivateContactChannel'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSSMContactsDeactivateContactChannel<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.DeactivateContactChannel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SSMContacts.DeactivateContactChannel']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.DeactivateContactChannel']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.DeactivateContactChannel']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetSSMContactsDeactivateContactChannelMutationOptions<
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

export function getPostXAmzTargetSSMContactsDeleteContactMutationKey() {
  return [
    '#X-Amz-Target=SSMContacts.DeleteContact',
    '/#X-Amz-Target=SSMContacts.DeleteContact',
    'POST',
  ] as const
}

export function getPostXAmzTargetSSMContactsDeleteContactMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.DeleteContact']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.DeleteContact']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.DeleteContact']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.DeleteContact']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSSMContactsDeleteContactMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SSMContacts.DeleteContact'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSSMContactsDeleteContact<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.DeleteContact']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.DeleteContact']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.DeleteContact']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.DeleteContact']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetSSMContactsDeleteContactMutationOptions<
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

export function getPostXAmzTargetSSMContactsDeleteContactChannelMutationKey() {
  return [
    '#X-Amz-Target=SSMContacts.DeleteContactChannel',
    '/#X-Amz-Target=SSMContacts.DeleteContactChannel',
    'POST',
  ] as const
}

export function getPostXAmzTargetSSMContactsDeleteContactChannelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.DeleteContactChannel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.DeleteContactChannel']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.DeleteContactChannel']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SSMContacts.DeleteContactChannel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSSMContactsDeleteContactChannelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SSMContacts.DeleteContactChannel'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSSMContactsDeleteContactChannel<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.DeleteContactChannel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.DeleteContactChannel']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.DeleteContactChannel']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.DeleteContactChannel']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetSSMContactsDeleteContactChannelMutationOptions<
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

export function getPostXAmzTargetSSMContactsDeleteRotationMutationKey() {
  return [
    '#X-Amz-Target=SSMContacts.DeleteRotation',
    '/#X-Amz-Target=SSMContacts.DeleteRotation',
    'POST',
  ] as const
}

export function getPostXAmzTargetSSMContactsDeleteRotationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.DeleteRotation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.DeleteRotation']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.DeleteRotation']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.DeleteRotation']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSSMContactsDeleteRotationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SSMContacts.DeleteRotation'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSSMContactsDeleteRotation<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.DeleteRotation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.DeleteRotation']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.DeleteRotation']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.DeleteRotation']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetSSMContactsDeleteRotationMutationOptions<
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

export function getPostXAmzTargetSSMContactsDeleteRotationOverrideMutationKey() {
  return [
    '#X-Amz-Target=SSMContacts.DeleteRotationOverride',
    '/#X-Amz-Target=SSMContacts.DeleteRotationOverride',
    'POST',
  ] as const
}

export function getPostXAmzTargetSSMContactsDeleteRotationOverrideMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.DeleteRotationOverride']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.DeleteRotationOverride']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SSMContacts.DeleteRotationOverride']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SSMContacts.DeleteRotationOverride']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSSMContactsDeleteRotationOverrideMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SSMContacts.DeleteRotationOverride'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSSMContactsDeleteRotationOverride<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.DeleteRotationOverride']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SSMContacts.DeleteRotationOverride']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.DeleteRotationOverride']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.DeleteRotationOverride']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetSSMContactsDeleteRotationOverrideMutationOptions<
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

export function getPostXAmzTargetSSMContactsDescribeEngagementMutationKey() {
  return [
    '#X-Amz-Target=SSMContacts.DescribeEngagement',
    '/#X-Amz-Target=SSMContacts.DescribeEngagement',
    'POST',
  ] as const
}

export function getPostXAmzTargetSSMContactsDescribeEngagementMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.DescribeEngagement']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.DescribeEngagement']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.DescribeEngagement']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SSMContacts.DescribeEngagement']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSSMContactsDescribeEngagementMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SSMContacts.DescribeEngagement'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSSMContactsDescribeEngagement<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.DescribeEngagement']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.DescribeEngagement']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.DescribeEngagement']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.DescribeEngagement']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetSSMContactsDescribeEngagementMutationOptions<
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

export function getPostXAmzTargetSSMContactsDescribePageMutationKey() {
  return [
    '#X-Amz-Target=SSMContacts.DescribePage',
    '/#X-Amz-Target=SSMContacts.DescribePage',
    'POST',
  ] as const
}

export function getPostXAmzTargetSSMContactsDescribePageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.DescribePage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.DescribePage']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.DescribePage']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.DescribePage']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSSMContactsDescribePageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SSMContacts.DescribePage'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSSMContactsDescribePage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.DescribePage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.DescribePage']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.DescribePage']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.DescribePage']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetSSMContactsDescribePageMutationOptions<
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

export function getPostXAmzTargetSSMContactsGetContactMutationKey() {
  return [
    '#X-Amz-Target=SSMContacts.GetContact',
    '/#X-Amz-Target=SSMContacts.GetContact',
    'POST',
  ] as const
}

export function getPostXAmzTargetSSMContactsGetContactMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.GetContact']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.GetContact']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.GetContact']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.GetContact']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSSMContactsGetContactMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SSMContacts.GetContact'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSSMContactsGetContact<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.GetContact']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.GetContact']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.GetContact']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.GetContact']['post']>[1]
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
    const mutationDefaults = getPostXAmzTargetSSMContactsGetContactMutationOptions<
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

export function getPostXAmzTargetSSMContactsGetContactChannelMutationKey() {
  return [
    '#X-Amz-Target=SSMContacts.GetContactChannel',
    '/#X-Amz-Target=SSMContacts.GetContactChannel',
    'POST',
  ] as const
}

export function getPostXAmzTargetSSMContactsGetContactChannelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.GetContactChannel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.GetContactChannel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.GetContactChannel']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.GetContactChannel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSSMContactsGetContactChannelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SSMContacts.GetContactChannel'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSSMContactsGetContactChannel<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.GetContactChannel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.GetContactChannel']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.GetContactChannel']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.GetContactChannel']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetSSMContactsGetContactChannelMutationOptions<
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

export function getPostXAmzTargetSSMContactsGetContactPolicyMutationKey() {
  return [
    '#X-Amz-Target=SSMContacts.GetContactPolicy',
    '/#X-Amz-Target=SSMContacts.GetContactPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetSSMContactsGetContactPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.GetContactPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.GetContactPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.GetContactPolicy']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.GetContactPolicy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSSMContactsGetContactPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SSMContacts.GetContactPolicy'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSSMContactsGetContactPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.GetContactPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.GetContactPolicy']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.GetContactPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.GetContactPolicy']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetSSMContactsGetContactPolicyMutationOptions<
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

export function getPostXAmzTargetSSMContactsGetRotationMutationKey() {
  return [
    '#X-Amz-Target=SSMContacts.GetRotation',
    '/#X-Amz-Target=SSMContacts.GetRotation',
    'POST',
  ] as const
}

export function getPostXAmzTargetSSMContactsGetRotationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.GetRotation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.GetRotation']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.GetRotation']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.GetRotation']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSSMContactsGetRotationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SSMContacts.GetRotation'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSSMContactsGetRotation<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.GetRotation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.GetRotation']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.GetRotation']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.GetRotation']['post']>[1]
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
    const mutationDefaults = getPostXAmzTargetSSMContactsGetRotationMutationOptions<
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

export function getPostXAmzTargetSSMContactsGetRotationOverrideMutationKey() {
  return [
    '#X-Amz-Target=SSMContacts.GetRotationOverride',
    '/#X-Amz-Target=SSMContacts.GetRotationOverride',
    'POST',
  ] as const
}

export function getPostXAmzTargetSSMContactsGetRotationOverrideMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.GetRotationOverride']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.GetRotationOverride']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.GetRotationOverride']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SSMContacts.GetRotationOverride']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSSMContactsGetRotationOverrideMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SSMContacts.GetRotationOverride'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSSMContactsGetRotationOverride<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.GetRotationOverride']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.GetRotationOverride']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.GetRotationOverride']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.GetRotationOverride']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetSSMContactsGetRotationOverrideMutationOptions<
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

export function getPostXAmzTargetSSMContactsListContactChannelsMutationKey() {
  return [
    '#X-Amz-Target=SSMContacts.ListContactChannels',
    '/#X-Amz-Target=SSMContacts.ListContactChannels',
    'POST',
  ] as const
}

export function getPostXAmzTargetSSMContactsListContactChannelsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListContactChannels']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListContactChannels']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.ListContactChannels']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SSMContacts.ListContactChannels']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSSMContactsListContactChannelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SSMContacts.ListContactChannels'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSSMContactsListContactChannels<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListContactChannels']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListContactChannels']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.ListContactChannels']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.ListContactChannels']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetSSMContactsListContactChannelsMutationOptions<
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

export function getPostXAmzTargetSSMContactsListContactsMutationKey() {
  return [
    '#X-Amz-Target=SSMContacts.ListContacts',
    '/#X-Amz-Target=SSMContacts.ListContacts',
    'POST',
  ] as const
}

export function getPostXAmzTargetSSMContactsListContactsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListContacts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListContacts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.ListContacts']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.ListContacts']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSSMContactsListContactsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SSMContacts.ListContacts'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSSMContactsListContacts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListContacts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListContacts']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.ListContacts']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.ListContacts']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetSSMContactsListContactsMutationOptions<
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

export function getPostXAmzTargetSSMContactsListEngagementsMutationKey() {
  return [
    '#X-Amz-Target=SSMContacts.ListEngagements',
    '/#X-Amz-Target=SSMContacts.ListEngagements',
    'POST',
  ] as const
}

export function getPostXAmzTargetSSMContactsListEngagementsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListEngagements']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListEngagements']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.ListEngagements']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.ListEngagements']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSSMContactsListEngagementsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SSMContacts.ListEngagements'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSSMContactsListEngagements<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListEngagements']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListEngagements']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.ListEngagements']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.ListEngagements']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetSSMContactsListEngagementsMutationOptions<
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

export function getPostXAmzTargetSSMContactsListPageReceiptsMutationKey() {
  return [
    '#X-Amz-Target=SSMContacts.ListPageReceipts',
    '/#X-Amz-Target=SSMContacts.ListPageReceipts',
    'POST',
  ] as const
}

export function getPostXAmzTargetSSMContactsListPageReceiptsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListPageReceipts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListPageReceipts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.ListPageReceipts']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.ListPageReceipts']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSSMContactsListPageReceiptsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SSMContacts.ListPageReceipts'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSSMContactsListPageReceipts<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListPageReceipts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListPageReceipts']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.ListPageReceipts']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.ListPageReceipts']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetSSMContactsListPageReceiptsMutationOptions<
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

export function getPostXAmzTargetSSMContactsListPageResolutionsMutationKey() {
  return [
    '#X-Amz-Target=SSMContacts.ListPageResolutions',
    '/#X-Amz-Target=SSMContacts.ListPageResolutions',
    'POST',
  ] as const
}

export function getPostXAmzTargetSSMContactsListPageResolutionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListPageResolutions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListPageResolutions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.ListPageResolutions']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SSMContacts.ListPageResolutions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSSMContactsListPageResolutionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SSMContacts.ListPageResolutions'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSSMContactsListPageResolutions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListPageResolutions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListPageResolutions']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.ListPageResolutions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.ListPageResolutions']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetSSMContactsListPageResolutionsMutationOptions<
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

export function getPostXAmzTargetSSMContactsListPagesByContactMutationKey() {
  return [
    '#X-Amz-Target=SSMContacts.ListPagesByContact',
    '/#X-Amz-Target=SSMContacts.ListPagesByContact',
    'POST',
  ] as const
}

export function getPostXAmzTargetSSMContactsListPagesByContactMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListPagesByContact']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListPagesByContact']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.ListPagesByContact']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SSMContacts.ListPagesByContact']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSSMContactsListPagesByContactMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SSMContacts.ListPagesByContact'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSSMContactsListPagesByContact<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListPagesByContact']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListPagesByContact']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.ListPagesByContact']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.ListPagesByContact']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetSSMContactsListPagesByContactMutationOptions<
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

export function getPostXAmzTargetSSMContactsListPagesByEngagementMutationKey() {
  return [
    '#X-Amz-Target=SSMContacts.ListPagesByEngagement',
    '/#X-Amz-Target=SSMContacts.ListPagesByEngagement',
    'POST',
  ] as const
}

export function getPostXAmzTargetSSMContactsListPagesByEngagementMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListPagesByEngagement']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListPagesByEngagement']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SSMContacts.ListPagesByEngagement']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SSMContacts.ListPagesByEngagement']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSSMContactsListPagesByEngagementMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SSMContacts.ListPagesByEngagement'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSSMContactsListPagesByEngagement<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListPagesByEngagement']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListPagesByEngagement']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.ListPagesByEngagement']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.ListPagesByEngagement']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetSSMContactsListPagesByEngagementMutationOptions<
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

export function getPostXAmzTargetSSMContactsListPreviewRotationShiftsMutationKey() {
  return [
    '#X-Amz-Target=SSMContacts.ListPreviewRotationShifts',
    '/#X-Amz-Target=SSMContacts.ListPreviewRotationShifts',
    'POST',
  ] as const
}

export function getPostXAmzTargetSSMContactsListPreviewRotationShiftsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListPreviewRotationShifts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListPreviewRotationShifts']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SSMContacts.ListPreviewRotationShifts']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SSMContacts.ListPreviewRotationShifts']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSSMContactsListPreviewRotationShiftsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SSMContacts.ListPreviewRotationShifts'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSSMContactsListPreviewRotationShifts<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListPreviewRotationShifts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SSMContacts.ListPreviewRotationShifts']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.ListPreviewRotationShifts']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.ListPreviewRotationShifts']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetSSMContactsListPreviewRotationShiftsMutationOptions<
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

export function getPostXAmzTargetSSMContactsListRotationOverridesMutationKey() {
  return [
    '#X-Amz-Target=SSMContacts.ListRotationOverrides',
    '/#X-Amz-Target=SSMContacts.ListRotationOverrides',
    'POST',
  ] as const
}

export function getPostXAmzTargetSSMContactsListRotationOverridesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListRotationOverrides']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListRotationOverrides']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SSMContacts.ListRotationOverrides']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SSMContacts.ListRotationOverrides']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSSMContactsListRotationOverridesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SSMContacts.ListRotationOverrides'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSSMContactsListRotationOverrides<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListRotationOverrides']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListRotationOverrides']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.ListRotationOverrides']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.ListRotationOverrides']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetSSMContactsListRotationOverridesMutationOptions<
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

export function getPostXAmzTargetSSMContactsListRotationShiftsMutationKey() {
  return [
    '#X-Amz-Target=SSMContacts.ListRotationShifts',
    '/#X-Amz-Target=SSMContacts.ListRotationShifts',
    'POST',
  ] as const
}

export function getPostXAmzTargetSSMContactsListRotationShiftsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListRotationShifts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListRotationShifts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.ListRotationShifts']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SSMContacts.ListRotationShifts']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSSMContactsListRotationShiftsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SSMContacts.ListRotationShifts'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSSMContactsListRotationShifts<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListRotationShifts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListRotationShifts']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.ListRotationShifts']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.ListRotationShifts']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetSSMContactsListRotationShiftsMutationOptions<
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

export function getPostXAmzTargetSSMContactsListRotationsMutationKey() {
  return [
    '#X-Amz-Target=SSMContacts.ListRotations',
    '/#X-Amz-Target=SSMContacts.ListRotations',
    'POST',
  ] as const
}

export function getPostXAmzTargetSSMContactsListRotationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListRotations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListRotations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.ListRotations']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.ListRotations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSSMContactsListRotationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SSMContacts.ListRotations'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSSMContactsListRotations<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListRotations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListRotations']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.ListRotations']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.ListRotations']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetSSMContactsListRotationsMutationOptions<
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

export function getPostXAmzTargetSSMContactsListTagsForResourceMutationKey() {
  return [
    '#X-Amz-Target=SSMContacts.ListTagsForResource',
    '/#X-Amz-Target=SSMContacts.ListTagsForResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetSSMContactsListTagsForResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListTagsForResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListTagsForResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.ListTagsForResource']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SSMContacts.ListTagsForResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSSMContactsListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SSMContacts.ListTagsForResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSSMContactsListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListTagsForResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.ListTagsForResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.ListTagsForResource']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetSSMContactsListTagsForResourceMutationOptions<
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

export function getPostXAmzTargetSSMContactsPutContactPolicyMutationKey() {
  return [
    '#X-Amz-Target=SSMContacts.PutContactPolicy',
    '/#X-Amz-Target=SSMContacts.PutContactPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetSSMContactsPutContactPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.PutContactPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.PutContactPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.PutContactPolicy']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.PutContactPolicy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSSMContactsPutContactPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SSMContacts.PutContactPolicy'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSSMContactsPutContactPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.PutContactPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.PutContactPolicy']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.PutContactPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.PutContactPolicy']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetSSMContactsPutContactPolicyMutationOptions<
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

export function getPostXAmzTargetSSMContactsSendActivationCodeMutationKey() {
  return [
    '#X-Amz-Target=SSMContacts.SendActivationCode',
    '/#X-Amz-Target=SSMContacts.SendActivationCode',
    'POST',
  ] as const
}

export function getPostXAmzTargetSSMContactsSendActivationCodeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.SendActivationCode']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.SendActivationCode']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.SendActivationCode']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SSMContacts.SendActivationCode']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSSMContactsSendActivationCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SSMContacts.SendActivationCode'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSSMContactsSendActivationCode<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.SendActivationCode']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.SendActivationCode']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.SendActivationCode']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.SendActivationCode']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetSSMContactsSendActivationCodeMutationOptions<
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

export function getPostXAmzTargetSSMContactsStartEngagementMutationKey() {
  return [
    '#X-Amz-Target=SSMContacts.StartEngagement',
    '/#X-Amz-Target=SSMContacts.StartEngagement',
    'POST',
  ] as const
}

export function getPostXAmzTargetSSMContactsStartEngagementMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.StartEngagement']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.StartEngagement']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.StartEngagement']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.StartEngagement']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSSMContactsStartEngagementMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SSMContacts.StartEngagement'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSSMContactsStartEngagement<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.StartEngagement']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.StartEngagement']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.StartEngagement']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.StartEngagement']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetSSMContactsStartEngagementMutationOptions<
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

export function getPostXAmzTargetSSMContactsStopEngagementMutationKey() {
  return [
    '#X-Amz-Target=SSMContacts.StopEngagement',
    '/#X-Amz-Target=SSMContacts.StopEngagement',
    'POST',
  ] as const
}

export function getPostXAmzTargetSSMContactsStopEngagementMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.StopEngagement']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.StopEngagement']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.StopEngagement']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.StopEngagement']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSSMContactsStopEngagementMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SSMContacts.StopEngagement'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSSMContactsStopEngagement<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.StopEngagement']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.StopEngagement']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.StopEngagement']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.StopEngagement']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetSSMContactsStopEngagementMutationOptions<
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

export function getPostXAmzTargetSSMContactsTagResourceMutationKey() {
  return [
    '#X-Amz-Target=SSMContacts.TagResource',
    '/#X-Amz-Target=SSMContacts.TagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetSSMContactsTagResourceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.TagResource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.TagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.TagResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSSMContactsTagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SSMContacts.TagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSSMContactsTagResource<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.TagResource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.TagResource']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.TagResource']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.TagResource']['post']>[1]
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
    const mutationDefaults = getPostXAmzTargetSSMContactsTagResourceMutationOptions<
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

export function getPostXAmzTargetSSMContactsUntagResourceMutationKey() {
  return [
    '#X-Amz-Target=SSMContacts.UntagResource',
    '/#X-Amz-Target=SSMContacts.UntagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetSSMContactsUntagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.UntagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.UntagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.UntagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.UntagResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSSMContactsUntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SSMContacts.UntagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSSMContactsUntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.UntagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.UntagResource']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.UntagResource']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.UntagResource']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetSSMContactsUntagResourceMutationOptions<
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

export function getPostXAmzTargetSSMContactsUpdateContactMutationKey() {
  return [
    '#X-Amz-Target=SSMContacts.UpdateContact',
    '/#X-Amz-Target=SSMContacts.UpdateContact',
    'POST',
  ] as const
}

export function getPostXAmzTargetSSMContactsUpdateContactMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.UpdateContact']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.UpdateContact']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.UpdateContact']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.UpdateContact']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSSMContactsUpdateContactMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SSMContacts.UpdateContact'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSSMContactsUpdateContact<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.UpdateContact']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.UpdateContact']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.UpdateContact']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.UpdateContact']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetSSMContactsUpdateContactMutationOptions<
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

export function getPostXAmzTargetSSMContactsUpdateContactChannelMutationKey() {
  return [
    '#X-Amz-Target=SSMContacts.UpdateContactChannel',
    '/#X-Amz-Target=SSMContacts.UpdateContactChannel',
    'POST',
  ] as const
}

export function getPostXAmzTargetSSMContactsUpdateContactChannelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.UpdateContactChannel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.UpdateContactChannel']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.UpdateContactChannel']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SSMContacts.UpdateContactChannel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSSMContactsUpdateContactChannelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SSMContacts.UpdateContactChannel'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSSMContactsUpdateContactChannel<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.UpdateContactChannel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.UpdateContactChannel']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.UpdateContactChannel']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.UpdateContactChannel']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetSSMContactsUpdateContactChannelMutationOptions<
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

export function getPostXAmzTargetSSMContactsUpdateRotationMutationKey() {
  return [
    '#X-Amz-Target=SSMContacts.UpdateRotation',
    '/#X-Amz-Target=SSMContacts.UpdateRotation',
    'POST',
  ] as const
}

export function getPostXAmzTargetSSMContactsUpdateRotationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.UpdateRotation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.UpdateRotation']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.UpdateRotation']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.UpdateRotation']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSSMContactsUpdateRotationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SSMContacts.UpdateRotation'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSSMContactsUpdateRotation<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.UpdateRotation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SSMContacts.UpdateRotation']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=SSMContacts.UpdateRotation']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SSMContacts.UpdateRotation']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetSSMContactsUpdateRotationMutationOptions<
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
