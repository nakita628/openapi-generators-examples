import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getXAmzTargetRoute53DomainsV20140515AcceptDomainTransferFromAnotherAwsAccountKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.AcceptDomainTransferFromAnotherAwsAccount',
  ] as const
}

export function getXAmzTargetRoute53DomainsV20140515AssociateDelegationSignerToDomainKey() {
  return ['#X-Amz-Target=Route53Domains_v20140515.AssociateDelegationSignerToDomain'] as const
}

export function getXAmzTargetRoute53DomainsV20140515CancelDomainTransferToAnotherAwsAccountKey() {
  return ['#X-Amz-Target=Route53Domains_v20140515.CancelDomainTransferToAnotherAwsAccount'] as const
}

export function getXAmzTargetRoute53DomainsV20140515CheckDomainAvailabilityKey() {
  return ['#X-Amz-Target=Route53Domains_v20140515.CheckDomainAvailability'] as const
}

export function getXAmzTargetRoute53DomainsV20140515CheckDomainTransferabilityKey() {
  return ['#X-Amz-Target=Route53Domains_v20140515.CheckDomainTransferability'] as const
}

export function getXAmzTargetRoute53DomainsV20140515DeleteDomainKey() {
  return ['#X-Amz-Target=Route53Domains_v20140515.DeleteDomain'] as const
}

export function getXAmzTargetRoute53DomainsV20140515DeleteTagsForDomainKey() {
  return ['#X-Amz-Target=Route53Domains_v20140515.DeleteTagsForDomain'] as const
}

export function getXAmzTargetRoute53DomainsV20140515DisableDomainAutoRenewKey() {
  return ['#X-Amz-Target=Route53Domains_v20140515.DisableDomainAutoRenew'] as const
}

export function getXAmzTargetRoute53DomainsV20140515DisableDomainTransferLockKey() {
  return ['#X-Amz-Target=Route53Domains_v20140515.DisableDomainTransferLock'] as const
}

export function getXAmzTargetRoute53DomainsV20140515DisassociateDelegationSignerFromDomainKey() {
  return ['#X-Amz-Target=Route53Domains_v20140515.DisassociateDelegationSignerFromDomain'] as const
}

export function getXAmzTargetRoute53DomainsV20140515EnableDomainAutoRenewKey() {
  return ['#X-Amz-Target=Route53Domains_v20140515.EnableDomainAutoRenew'] as const
}

export function getXAmzTargetRoute53DomainsV20140515EnableDomainTransferLockKey() {
  return ['#X-Amz-Target=Route53Domains_v20140515.EnableDomainTransferLock'] as const
}

export function getXAmzTargetRoute53DomainsV20140515GetContactReachabilityStatusKey() {
  return ['#X-Amz-Target=Route53Domains_v20140515.GetContactReachabilityStatus'] as const
}

export function getXAmzTargetRoute53DomainsV20140515GetDomainDetailKey() {
  return ['#X-Amz-Target=Route53Domains_v20140515.GetDomainDetail'] as const
}

export function getXAmzTargetRoute53DomainsV20140515GetDomainSuggestionsKey() {
  return ['#X-Amz-Target=Route53Domains_v20140515.GetDomainSuggestions'] as const
}

export function getXAmzTargetRoute53DomainsV20140515GetOperationDetailKey() {
  return ['#X-Amz-Target=Route53Domains_v20140515.GetOperationDetail'] as const
}

export function getXAmzTargetRoute53DomainsV20140515ListDomainsKey() {
  return ['#X-Amz-Target=Route53Domains_v20140515.ListDomains'] as const
}

export function getXAmzTargetRoute53DomainsV20140515ListOperationsKey() {
  return ['#X-Amz-Target=Route53Domains_v20140515.ListOperations'] as const
}

export function getXAmzTargetRoute53DomainsV20140515ListPricesKey() {
  return ['#X-Amz-Target=Route53Domains_v20140515.ListPrices'] as const
}

export function getXAmzTargetRoute53DomainsV20140515ListTagsForDomainKey() {
  return ['#X-Amz-Target=Route53Domains_v20140515.ListTagsForDomain'] as const
}

export function getXAmzTargetRoute53DomainsV20140515PushDomainKey() {
  return ['#X-Amz-Target=Route53Domains_v20140515.PushDomain'] as const
}

export function getXAmzTargetRoute53DomainsV20140515RegisterDomainKey() {
  return ['#X-Amz-Target=Route53Domains_v20140515.RegisterDomain'] as const
}

export function getXAmzTargetRoute53DomainsV20140515RejectDomainTransferFromAnotherAwsAccountKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.RejectDomainTransferFromAnotherAwsAccount',
  ] as const
}

export function getXAmzTargetRoute53DomainsV20140515RenewDomainKey() {
  return ['#X-Amz-Target=Route53Domains_v20140515.RenewDomain'] as const
}

export function getXAmzTargetRoute53DomainsV20140515ResendContactReachabilityEmailKey() {
  return ['#X-Amz-Target=Route53Domains_v20140515.ResendContactReachabilityEmail'] as const
}

export function getXAmzTargetRoute53DomainsV20140515ResendOperationAuthorizationKey() {
  return ['#X-Amz-Target=Route53Domains_v20140515.ResendOperationAuthorization'] as const
}

export function getXAmzTargetRoute53DomainsV20140515RetrieveDomainAuthCodeKey() {
  return ['#X-Amz-Target=Route53Domains_v20140515.RetrieveDomainAuthCode'] as const
}

export function getXAmzTargetRoute53DomainsV20140515TransferDomainKey() {
  return ['#X-Amz-Target=Route53Domains_v20140515.TransferDomain'] as const
}

export function getXAmzTargetRoute53DomainsV20140515TransferDomainToAnotherAwsAccountKey() {
  return ['#X-Amz-Target=Route53Domains_v20140515.TransferDomainToAnotherAwsAccount'] as const
}

export function getXAmzTargetRoute53DomainsV20140515UpdateDomainContactKey() {
  return ['#X-Amz-Target=Route53Domains_v20140515.UpdateDomainContact'] as const
}

export function getXAmzTargetRoute53DomainsV20140515UpdateDomainContactPrivacyKey() {
  return ['#X-Amz-Target=Route53Domains_v20140515.UpdateDomainContactPrivacy'] as const
}

export function getXAmzTargetRoute53DomainsV20140515UpdateDomainNameserversKey() {
  return ['#X-Amz-Target=Route53Domains_v20140515.UpdateDomainNameservers'] as const
}

export function getXAmzTargetRoute53DomainsV20140515UpdateTagsForDomainKey() {
  return ['#X-Amz-Target=Route53Domains_v20140515.UpdateTagsForDomain'] as const
}

export function getXAmzTargetRoute53DomainsV20140515ViewBillingKey() {
  return ['#X-Amz-Target=Route53Domains_v20140515.ViewBilling'] as const
}

export function getPostXAmzTargetRoute53DomainsV20140515AcceptDomainTransferFromAnotherAwsAccountMutationKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.AcceptDomainTransferFromAnotherAwsAccount',
    '/#X-Amz-Target=Route53Domains_v20140515.AcceptDomainTransferFromAnotherAwsAccount',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53DomainsV20140515AcceptDomainTransferFromAnotherAwsAccountMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.AcceptDomainTransferFromAnotherAwsAccount']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.AcceptDomainTransferFromAnotherAwsAccount']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.AcceptDomainTransferFromAnotherAwsAccount']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.AcceptDomainTransferFromAnotherAwsAccount']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetRoute53DomainsV20140515AcceptDomainTransferFromAnotherAwsAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Domains_v20140515.AcceptDomainTransferFromAnotherAwsAccount'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53DomainsV20140515AcceptDomainTransferFromAnotherAwsAccount<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.AcceptDomainTransferFromAnotherAwsAccount']['post']
      >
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
                (typeof client)['#X-Amz-Target=Route53Domains_v20140515.AcceptDomainTransferFromAnotherAwsAccount']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.AcceptDomainTransferFromAnotherAwsAccount']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.AcceptDomainTransferFromAnotherAwsAccount']['post']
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
    const mutationDefaults =
      getPostXAmzTargetRoute53DomainsV20140515AcceptDomainTransferFromAnotherAwsAccountMutationOptions<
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

export function getPostXAmzTargetRoute53DomainsV20140515AssociateDelegationSignerToDomainMutationKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.AssociateDelegationSignerToDomain',
    '/#X-Amz-Target=Route53Domains_v20140515.AssociateDelegationSignerToDomain',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53DomainsV20140515AssociateDelegationSignerToDomainMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.AssociateDelegationSignerToDomain']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.AssociateDelegationSignerToDomain']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.AssociateDelegationSignerToDomain']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.AssociateDelegationSignerToDomain']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetRoute53DomainsV20140515AssociateDelegationSignerToDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Domains_v20140515.AssociateDelegationSignerToDomain'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53DomainsV20140515AssociateDelegationSignerToDomain<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.AssociateDelegationSignerToDomain']['post']
      >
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
                (typeof client)['#X-Amz-Target=Route53Domains_v20140515.AssociateDelegationSignerToDomain']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.AssociateDelegationSignerToDomain']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.AssociateDelegationSignerToDomain']['post']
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
    const mutationDefaults =
      getPostXAmzTargetRoute53DomainsV20140515AssociateDelegationSignerToDomainMutationOptions<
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

export function getPostXAmzTargetRoute53DomainsV20140515CancelDomainTransferToAnotherAwsAccountMutationKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.CancelDomainTransferToAnotherAwsAccount',
    '/#X-Amz-Target=Route53Domains_v20140515.CancelDomainTransferToAnotherAwsAccount',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53DomainsV20140515CancelDomainTransferToAnotherAwsAccountMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.CancelDomainTransferToAnotherAwsAccount']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.CancelDomainTransferToAnotherAwsAccount']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.CancelDomainTransferToAnotherAwsAccount']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.CancelDomainTransferToAnotherAwsAccount']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetRoute53DomainsV20140515CancelDomainTransferToAnotherAwsAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Domains_v20140515.CancelDomainTransferToAnotherAwsAccount'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53DomainsV20140515CancelDomainTransferToAnotherAwsAccount<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.CancelDomainTransferToAnotherAwsAccount']['post']
      >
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
                (typeof client)['#X-Amz-Target=Route53Domains_v20140515.CancelDomainTransferToAnotherAwsAccount']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.CancelDomainTransferToAnotherAwsAccount']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.CancelDomainTransferToAnotherAwsAccount']['post']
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
    const mutationDefaults =
      getPostXAmzTargetRoute53DomainsV20140515CancelDomainTransferToAnotherAwsAccountMutationOptions<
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

export function getPostXAmzTargetRoute53DomainsV20140515CheckDomainAvailabilityMutationKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.CheckDomainAvailability',
    '/#X-Amz-Target=Route53Domains_v20140515.CheckDomainAvailability',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53DomainsV20140515CheckDomainAvailabilityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.CheckDomainAvailability']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.CheckDomainAvailability']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.CheckDomainAvailability']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.CheckDomainAvailability']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53DomainsV20140515CheckDomainAvailabilityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Domains_v20140515.CheckDomainAvailability'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53DomainsV20140515CheckDomainAvailability<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.CheckDomainAvailability']['post']
      >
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
                (typeof client)['#X-Amz-Target=Route53Domains_v20140515.CheckDomainAvailability']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.CheckDomainAvailability']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.CheckDomainAvailability']['post']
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
    const mutationDefaults =
      getPostXAmzTargetRoute53DomainsV20140515CheckDomainAvailabilityMutationOptions<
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

export function getPostXAmzTargetRoute53DomainsV20140515CheckDomainTransferabilityMutationKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.CheckDomainTransferability',
    '/#X-Amz-Target=Route53Domains_v20140515.CheckDomainTransferability',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53DomainsV20140515CheckDomainTransferabilityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.CheckDomainTransferability']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.CheckDomainTransferability']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.CheckDomainTransferability']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.CheckDomainTransferability']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53DomainsV20140515CheckDomainTransferabilityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Domains_v20140515.CheckDomainTransferability'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53DomainsV20140515CheckDomainTransferability<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.CheckDomainTransferability']['post']
      >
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
                (typeof client)['#X-Amz-Target=Route53Domains_v20140515.CheckDomainTransferability']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.CheckDomainTransferability']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.CheckDomainTransferability']['post']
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
    const mutationDefaults =
      getPostXAmzTargetRoute53DomainsV20140515CheckDomainTransferabilityMutationOptions<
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

export function getPostXAmzTargetRoute53DomainsV20140515DeleteDomainMutationKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.DeleteDomain',
    '/#X-Amz-Target=Route53Domains_v20140515.DeleteDomain',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53DomainsV20140515DeleteDomainMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Domains_v20140515.DeleteDomain']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Domains_v20140515.DeleteDomain']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DeleteDomain']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DeleteDomain']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53DomainsV20140515DeleteDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Domains_v20140515.DeleteDomain'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53DomainsV20140515DeleteDomain<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Domains_v20140515.DeleteDomain']['post']>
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
                (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DeleteDomain']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DeleteDomain']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DeleteDomain']['post']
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
    const mutationDefaults = getPostXAmzTargetRoute53DomainsV20140515DeleteDomainMutationOptions<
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

export function getPostXAmzTargetRoute53DomainsV20140515DeleteTagsForDomainMutationKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.DeleteTagsForDomain',
    '/#X-Amz-Target=Route53Domains_v20140515.DeleteTagsForDomain',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53DomainsV20140515DeleteTagsForDomainMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DeleteTagsForDomain']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DeleteTagsForDomain']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DeleteTagsForDomain']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DeleteTagsForDomain']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53DomainsV20140515DeleteTagsForDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Domains_v20140515.DeleteTagsForDomain'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53DomainsV20140515DeleteTagsForDomain<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DeleteTagsForDomain']['post']
      >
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
                (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DeleteTagsForDomain']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DeleteTagsForDomain']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DeleteTagsForDomain']['post']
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
    const mutationDefaults =
      getPostXAmzTargetRoute53DomainsV20140515DeleteTagsForDomainMutationOptions<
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

export function getPostXAmzTargetRoute53DomainsV20140515DisableDomainAutoRenewMutationKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.DisableDomainAutoRenew',
    '/#X-Amz-Target=Route53Domains_v20140515.DisableDomainAutoRenew',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53DomainsV20140515DisableDomainAutoRenewMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DisableDomainAutoRenew']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DisableDomainAutoRenew']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DisableDomainAutoRenew']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DisableDomainAutoRenew']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53DomainsV20140515DisableDomainAutoRenewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Domains_v20140515.DisableDomainAutoRenew'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53DomainsV20140515DisableDomainAutoRenew<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DisableDomainAutoRenew']['post']
      >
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
                (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DisableDomainAutoRenew']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DisableDomainAutoRenew']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DisableDomainAutoRenew']['post']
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
    const mutationDefaults =
      getPostXAmzTargetRoute53DomainsV20140515DisableDomainAutoRenewMutationOptions<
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

export function getPostXAmzTargetRoute53DomainsV20140515DisableDomainTransferLockMutationKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.DisableDomainTransferLock',
    '/#X-Amz-Target=Route53Domains_v20140515.DisableDomainTransferLock',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53DomainsV20140515DisableDomainTransferLockMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DisableDomainTransferLock']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DisableDomainTransferLock']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DisableDomainTransferLock']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DisableDomainTransferLock']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53DomainsV20140515DisableDomainTransferLockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Domains_v20140515.DisableDomainTransferLock'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53DomainsV20140515DisableDomainTransferLock<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DisableDomainTransferLock']['post']
      >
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
                (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DisableDomainTransferLock']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DisableDomainTransferLock']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DisableDomainTransferLock']['post']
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
    const mutationDefaults =
      getPostXAmzTargetRoute53DomainsV20140515DisableDomainTransferLockMutationOptions<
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

export function getPostXAmzTargetRoute53DomainsV20140515DisassociateDelegationSignerFromDomainMutationKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.DisassociateDelegationSignerFromDomain',
    '/#X-Amz-Target=Route53Domains_v20140515.DisassociateDelegationSignerFromDomain',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53DomainsV20140515DisassociateDelegationSignerFromDomainMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DisassociateDelegationSignerFromDomain']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DisassociateDelegationSignerFromDomain']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DisassociateDelegationSignerFromDomain']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DisassociateDelegationSignerFromDomain']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetRoute53DomainsV20140515DisassociateDelegationSignerFromDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Domains_v20140515.DisassociateDelegationSignerFromDomain'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53DomainsV20140515DisassociateDelegationSignerFromDomain<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DisassociateDelegationSignerFromDomain']['post']
      >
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
                (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DisassociateDelegationSignerFromDomain']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DisassociateDelegationSignerFromDomain']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DisassociateDelegationSignerFromDomain']['post']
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
    const mutationDefaults =
      getPostXAmzTargetRoute53DomainsV20140515DisassociateDelegationSignerFromDomainMutationOptions<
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

export function getPostXAmzTargetRoute53DomainsV20140515EnableDomainAutoRenewMutationKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.EnableDomainAutoRenew',
    '/#X-Amz-Target=Route53Domains_v20140515.EnableDomainAutoRenew',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53DomainsV20140515EnableDomainAutoRenewMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.EnableDomainAutoRenew']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.EnableDomainAutoRenew']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.EnableDomainAutoRenew']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.EnableDomainAutoRenew']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53DomainsV20140515EnableDomainAutoRenewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Domains_v20140515.EnableDomainAutoRenew'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53DomainsV20140515EnableDomainAutoRenew<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.EnableDomainAutoRenew']['post']
      >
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
                (typeof client)['#X-Amz-Target=Route53Domains_v20140515.EnableDomainAutoRenew']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.EnableDomainAutoRenew']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.EnableDomainAutoRenew']['post']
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
    const mutationDefaults =
      getPostXAmzTargetRoute53DomainsV20140515EnableDomainAutoRenewMutationOptions<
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

export function getPostXAmzTargetRoute53DomainsV20140515EnableDomainTransferLockMutationKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.EnableDomainTransferLock',
    '/#X-Amz-Target=Route53Domains_v20140515.EnableDomainTransferLock',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53DomainsV20140515EnableDomainTransferLockMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.EnableDomainTransferLock']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.EnableDomainTransferLock']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.EnableDomainTransferLock']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.EnableDomainTransferLock']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53DomainsV20140515EnableDomainTransferLockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Domains_v20140515.EnableDomainTransferLock'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53DomainsV20140515EnableDomainTransferLock<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.EnableDomainTransferLock']['post']
      >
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
                (typeof client)['#X-Amz-Target=Route53Domains_v20140515.EnableDomainTransferLock']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.EnableDomainTransferLock']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.EnableDomainTransferLock']['post']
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
    const mutationDefaults =
      getPostXAmzTargetRoute53DomainsV20140515EnableDomainTransferLockMutationOptions<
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

export function getPostXAmzTargetRoute53DomainsV20140515GetContactReachabilityStatusMutationKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.GetContactReachabilityStatus',
    '/#X-Amz-Target=Route53Domains_v20140515.GetContactReachabilityStatus',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53DomainsV20140515GetContactReachabilityStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetContactReachabilityStatus']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetContactReachabilityStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetContactReachabilityStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetContactReachabilityStatus']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53DomainsV20140515GetContactReachabilityStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Domains_v20140515.GetContactReachabilityStatus'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53DomainsV20140515GetContactReachabilityStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetContactReachabilityStatus']['post']
      >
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
                (typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetContactReachabilityStatus']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetContactReachabilityStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetContactReachabilityStatus']['post']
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
    const mutationDefaults =
      getPostXAmzTargetRoute53DomainsV20140515GetContactReachabilityStatusMutationOptions<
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

export function getPostXAmzTargetRoute53DomainsV20140515GetDomainDetailMutationKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.GetDomainDetail',
    '/#X-Amz-Target=Route53Domains_v20140515.GetDomainDetail',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53DomainsV20140515GetDomainDetailMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetDomainDetail']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetDomainDetail']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetDomainDetail']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetDomainDetail']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53DomainsV20140515GetDomainDetailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Domains_v20140515.GetDomainDetail'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53DomainsV20140515GetDomainDetail<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetDomainDetail']['post']>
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
                (typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetDomainDetail']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetDomainDetail']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetDomainDetail']['post']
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
    const mutationDefaults = getPostXAmzTargetRoute53DomainsV20140515GetDomainDetailMutationOptions<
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

export function getPostXAmzTargetRoute53DomainsV20140515GetDomainSuggestionsMutationKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.GetDomainSuggestions',
    '/#X-Amz-Target=Route53Domains_v20140515.GetDomainSuggestions',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53DomainsV20140515GetDomainSuggestionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetDomainSuggestions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetDomainSuggestions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetDomainSuggestions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetDomainSuggestions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53DomainsV20140515GetDomainSuggestionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Domains_v20140515.GetDomainSuggestions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53DomainsV20140515GetDomainSuggestions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetDomainSuggestions']['post']
      >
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
                (typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetDomainSuggestions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetDomainSuggestions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetDomainSuggestions']['post']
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
    const mutationDefaults =
      getPostXAmzTargetRoute53DomainsV20140515GetDomainSuggestionsMutationOptions<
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

export function getPostXAmzTargetRoute53DomainsV20140515GetOperationDetailMutationKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.GetOperationDetail',
    '/#X-Amz-Target=Route53Domains_v20140515.GetOperationDetail',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53DomainsV20140515GetOperationDetailMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetOperationDetail']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetOperationDetail']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetOperationDetail']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetOperationDetail']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53DomainsV20140515GetOperationDetailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Domains_v20140515.GetOperationDetail'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53DomainsV20140515GetOperationDetail<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetOperationDetail']['post']
      >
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
                (typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetOperationDetail']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetOperationDetail']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetOperationDetail']['post']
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
    const mutationDefaults =
      getPostXAmzTargetRoute53DomainsV20140515GetOperationDetailMutationOptions<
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

export function getPostXAmzTargetRoute53DomainsV20140515ListDomainsMutationKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.ListDomains',
    '/#X-Amz-Target=Route53Domains_v20140515.ListDomains',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53DomainsV20140515ListDomainsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListDomains']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListDomains']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListDomains']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListDomains']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53DomainsV20140515ListDomainsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Domains_v20140515.ListDomains'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53DomainsV20140515ListDomains<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListDomains']['post']>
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
                (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListDomains']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListDomains']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListDomains']['post']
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
    const mutationDefaults = getPostXAmzTargetRoute53DomainsV20140515ListDomainsMutationOptions<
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

export function getPostXAmzTargetRoute53DomainsV20140515ListOperationsMutationKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.ListOperations',
    '/#X-Amz-Target=Route53Domains_v20140515.ListOperations',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53DomainsV20140515ListOperationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListOperations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListOperations']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListOperations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListOperations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53DomainsV20140515ListOperationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Domains_v20140515.ListOperations'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53DomainsV20140515ListOperations<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListOperations']['post']>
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
                (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListOperations']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListOperations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListOperations']['post']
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
    const mutationDefaults = getPostXAmzTargetRoute53DomainsV20140515ListOperationsMutationOptions<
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

export function getPostXAmzTargetRoute53DomainsV20140515ListPricesMutationKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.ListPrices',
    '/#X-Amz-Target=Route53Domains_v20140515.ListPrices',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53DomainsV20140515ListPricesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListPrices']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListPrices']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListPrices']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListPrices']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53DomainsV20140515ListPricesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Domains_v20140515.ListPrices'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53DomainsV20140515ListPrices<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListPrices']['post']>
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
                (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListPrices']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListPrices']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListPrices']['post']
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
    const mutationDefaults = getPostXAmzTargetRoute53DomainsV20140515ListPricesMutationOptions<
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

export function getPostXAmzTargetRoute53DomainsV20140515ListTagsForDomainMutationKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.ListTagsForDomain',
    '/#X-Amz-Target=Route53Domains_v20140515.ListTagsForDomain',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53DomainsV20140515ListTagsForDomainMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListTagsForDomain']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListTagsForDomain']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListTagsForDomain']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListTagsForDomain']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53DomainsV20140515ListTagsForDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Domains_v20140515.ListTagsForDomain'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53DomainsV20140515ListTagsForDomain<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListTagsForDomain']['post']
      >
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
                (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListTagsForDomain']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListTagsForDomain']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListTagsForDomain']['post']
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
    const mutationDefaults =
      getPostXAmzTargetRoute53DomainsV20140515ListTagsForDomainMutationOptions<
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

export function getPostXAmzTargetRoute53DomainsV20140515PushDomainMutationKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.PushDomain',
    '/#X-Amz-Target=Route53Domains_v20140515.PushDomain',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53DomainsV20140515PushDomainMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Domains_v20140515.PushDomain']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Domains_v20140515.PushDomain']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.PushDomain']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.PushDomain']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53DomainsV20140515PushDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Domains_v20140515.PushDomain'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53DomainsV20140515PushDomain<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Domains_v20140515.PushDomain']['post']>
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
                (typeof client)['#X-Amz-Target=Route53Domains_v20140515.PushDomain']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.PushDomain']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.PushDomain']['post']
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
    const mutationDefaults = getPostXAmzTargetRoute53DomainsV20140515PushDomainMutationOptions<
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

export function getPostXAmzTargetRoute53DomainsV20140515RegisterDomainMutationKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.RegisterDomain',
    '/#X-Amz-Target=Route53Domains_v20140515.RegisterDomain',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53DomainsV20140515RegisterDomainMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Domains_v20140515.RegisterDomain']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Domains_v20140515.RegisterDomain']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.RegisterDomain']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.RegisterDomain']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53DomainsV20140515RegisterDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Domains_v20140515.RegisterDomain'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53DomainsV20140515RegisterDomain<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Domains_v20140515.RegisterDomain']['post']>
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
                (typeof client)['#X-Amz-Target=Route53Domains_v20140515.RegisterDomain']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.RegisterDomain']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.RegisterDomain']['post']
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
    const mutationDefaults = getPostXAmzTargetRoute53DomainsV20140515RegisterDomainMutationOptions<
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

export function getPostXAmzTargetRoute53DomainsV20140515RejectDomainTransferFromAnotherAwsAccountMutationKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.RejectDomainTransferFromAnotherAwsAccount',
    '/#X-Amz-Target=Route53Domains_v20140515.RejectDomainTransferFromAnotherAwsAccount',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53DomainsV20140515RejectDomainTransferFromAnotherAwsAccountMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.RejectDomainTransferFromAnotherAwsAccount']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.RejectDomainTransferFromAnotherAwsAccount']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.RejectDomainTransferFromAnotherAwsAccount']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.RejectDomainTransferFromAnotherAwsAccount']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetRoute53DomainsV20140515RejectDomainTransferFromAnotherAwsAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Domains_v20140515.RejectDomainTransferFromAnotherAwsAccount'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53DomainsV20140515RejectDomainTransferFromAnotherAwsAccount<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.RejectDomainTransferFromAnotherAwsAccount']['post']
      >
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
                (typeof client)['#X-Amz-Target=Route53Domains_v20140515.RejectDomainTransferFromAnotherAwsAccount']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.RejectDomainTransferFromAnotherAwsAccount']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.RejectDomainTransferFromAnotherAwsAccount']['post']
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
    const mutationDefaults =
      getPostXAmzTargetRoute53DomainsV20140515RejectDomainTransferFromAnotherAwsAccountMutationOptions<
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

export function getPostXAmzTargetRoute53DomainsV20140515RenewDomainMutationKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.RenewDomain',
    '/#X-Amz-Target=Route53Domains_v20140515.RenewDomain',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53DomainsV20140515RenewDomainMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Domains_v20140515.RenewDomain']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Domains_v20140515.RenewDomain']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.RenewDomain']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.RenewDomain']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53DomainsV20140515RenewDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Domains_v20140515.RenewDomain'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53DomainsV20140515RenewDomain<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Domains_v20140515.RenewDomain']['post']>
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
                (typeof client)['#X-Amz-Target=Route53Domains_v20140515.RenewDomain']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.RenewDomain']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.RenewDomain']['post']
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
    const mutationDefaults = getPostXAmzTargetRoute53DomainsV20140515RenewDomainMutationOptions<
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

export function getPostXAmzTargetRoute53DomainsV20140515ResendContactReachabilityEmailMutationKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.ResendContactReachabilityEmail',
    '/#X-Amz-Target=Route53Domains_v20140515.ResendContactReachabilityEmail',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53DomainsV20140515ResendContactReachabilityEmailMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ResendContactReachabilityEmail']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ResendContactReachabilityEmail']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ResendContactReachabilityEmail']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ResendContactReachabilityEmail']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetRoute53DomainsV20140515ResendContactReachabilityEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Domains_v20140515.ResendContactReachabilityEmail'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53DomainsV20140515ResendContactReachabilityEmail<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ResendContactReachabilityEmail']['post']
      >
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
                (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ResendContactReachabilityEmail']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ResendContactReachabilityEmail']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ResendContactReachabilityEmail']['post']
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
    const mutationDefaults =
      getPostXAmzTargetRoute53DomainsV20140515ResendContactReachabilityEmailMutationOptions<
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

export function getPostXAmzTargetRoute53DomainsV20140515ResendOperationAuthorizationMutationKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.ResendOperationAuthorization',
    '/#X-Amz-Target=Route53Domains_v20140515.ResendOperationAuthorization',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53DomainsV20140515ResendOperationAuthorizationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ResendOperationAuthorization']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ResendOperationAuthorization']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ResendOperationAuthorization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ResendOperationAuthorization']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53DomainsV20140515ResendOperationAuthorizationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Domains_v20140515.ResendOperationAuthorization'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53DomainsV20140515ResendOperationAuthorization<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ResendOperationAuthorization']['post']
      >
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
                (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ResendOperationAuthorization']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ResendOperationAuthorization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ResendOperationAuthorization']['post']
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
    const mutationDefaults =
      getPostXAmzTargetRoute53DomainsV20140515ResendOperationAuthorizationMutationOptions<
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

export function getPostXAmzTargetRoute53DomainsV20140515RetrieveDomainAuthCodeMutationKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.RetrieveDomainAuthCode',
    '/#X-Amz-Target=Route53Domains_v20140515.RetrieveDomainAuthCode',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53DomainsV20140515RetrieveDomainAuthCodeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.RetrieveDomainAuthCode']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.RetrieveDomainAuthCode']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.RetrieveDomainAuthCode']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.RetrieveDomainAuthCode']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53DomainsV20140515RetrieveDomainAuthCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Domains_v20140515.RetrieveDomainAuthCode'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53DomainsV20140515RetrieveDomainAuthCode<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.RetrieveDomainAuthCode']['post']
      >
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
                (typeof client)['#X-Amz-Target=Route53Domains_v20140515.RetrieveDomainAuthCode']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.RetrieveDomainAuthCode']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.RetrieveDomainAuthCode']['post']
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
    const mutationDefaults =
      getPostXAmzTargetRoute53DomainsV20140515RetrieveDomainAuthCodeMutationOptions<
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

export function getPostXAmzTargetRoute53DomainsV20140515TransferDomainMutationKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.TransferDomain',
    '/#X-Amz-Target=Route53Domains_v20140515.TransferDomain',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53DomainsV20140515TransferDomainMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Domains_v20140515.TransferDomain']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Domains_v20140515.TransferDomain']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.TransferDomain']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.TransferDomain']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53DomainsV20140515TransferDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Domains_v20140515.TransferDomain'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53DomainsV20140515TransferDomain<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Domains_v20140515.TransferDomain']['post']>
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
                (typeof client)['#X-Amz-Target=Route53Domains_v20140515.TransferDomain']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.TransferDomain']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.TransferDomain']['post']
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
    const mutationDefaults = getPostXAmzTargetRoute53DomainsV20140515TransferDomainMutationOptions<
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

export function getPostXAmzTargetRoute53DomainsV20140515TransferDomainToAnotherAwsAccountMutationKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.TransferDomainToAnotherAwsAccount',
    '/#X-Amz-Target=Route53Domains_v20140515.TransferDomainToAnotherAwsAccount',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53DomainsV20140515TransferDomainToAnotherAwsAccountMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.TransferDomainToAnotherAwsAccount']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.TransferDomainToAnotherAwsAccount']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.TransferDomainToAnotherAwsAccount']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.TransferDomainToAnotherAwsAccount']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetRoute53DomainsV20140515TransferDomainToAnotherAwsAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Domains_v20140515.TransferDomainToAnotherAwsAccount'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53DomainsV20140515TransferDomainToAnotherAwsAccount<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.TransferDomainToAnotherAwsAccount']['post']
      >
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
                (typeof client)['#X-Amz-Target=Route53Domains_v20140515.TransferDomainToAnotherAwsAccount']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.TransferDomainToAnotherAwsAccount']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.TransferDomainToAnotherAwsAccount']['post']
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
    const mutationDefaults =
      getPostXAmzTargetRoute53DomainsV20140515TransferDomainToAnotherAwsAccountMutationOptions<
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

export function getPostXAmzTargetRoute53DomainsV20140515UpdateDomainContactMutationKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.UpdateDomainContact',
    '/#X-Amz-Target=Route53Domains_v20140515.UpdateDomainContact',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53DomainsV20140515UpdateDomainContactMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateDomainContact']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateDomainContact']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateDomainContact']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateDomainContact']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53DomainsV20140515UpdateDomainContactMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Domains_v20140515.UpdateDomainContact'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53DomainsV20140515UpdateDomainContact<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateDomainContact']['post']
      >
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
                (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateDomainContact']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateDomainContact']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateDomainContact']['post']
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
    const mutationDefaults =
      getPostXAmzTargetRoute53DomainsV20140515UpdateDomainContactMutationOptions<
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

export function getPostXAmzTargetRoute53DomainsV20140515UpdateDomainContactPrivacyMutationKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.UpdateDomainContactPrivacy',
    '/#X-Amz-Target=Route53Domains_v20140515.UpdateDomainContactPrivacy',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53DomainsV20140515UpdateDomainContactPrivacyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateDomainContactPrivacy']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateDomainContactPrivacy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateDomainContactPrivacy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateDomainContactPrivacy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53DomainsV20140515UpdateDomainContactPrivacyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Domains_v20140515.UpdateDomainContactPrivacy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53DomainsV20140515UpdateDomainContactPrivacy<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateDomainContactPrivacy']['post']
      >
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
                (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateDomainContactPrivacy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateDomainContactPrivacy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateDomainContactPrivacy']['post']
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
    const mutationDefaults =
      getPostXAmzTargetRoute53DomainsV20140515UpdateDomainContactPrivacyMutationOptions<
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

export function getPostXAmzTargetRoute53DomainsV20140515UpdateDomainNameserversMutationKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.UpdateDomainNameservers',
    '/#X-Amz-Target=Route53Domains_v20140515.UpdateDomainNameservers',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53DomainsV20140515UpdateDomainNameserversMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateDomainNameservers']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateDomainNameservers']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateDomainNameservers']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateDomainNameservers']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53DomainsV20140515UpdateDomainNameserversMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Domains_v20140515.UpdateDomainNameservers'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53DomainsV20140515UpdateDomainNameservers<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateDomainNameservers']['post']
      >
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
                (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateDomainNameservers']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateDomainNameservers']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateDomainNameservers']['post']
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
    const mutationDefaults =
      getPostXAmzTargetRoute53DomainsV20140515UpdateDomainNameserversMutationOptions<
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

export function getPostXAmzTargetRoute53DomainsV20140515UpdateTagsForDomainMutationKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.UpdateTagsForDomain',
    '/#X-Amz-Target=Route53Domains_v20140515.UpdateTagsForDomain',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53DomainsV20140515UpdateTagsForDomainMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateTagsForDomain']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateTagsForDomain']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateTagsForDomain']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateTagsForDomain']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53DomainsV20140515UpdateTagsForDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Domains_v20140515.UpdateTagsForDomain'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53DomainsV20140515UpdateTagsForDomain<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateTagsForDomain']['post']
      >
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
                (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateTagsForDomain']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateTagsForDomain']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateTagsForDomain']['post']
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
    const mutationDefaults =
      getPostXAmzTargetRoute53DomainsV20140515UpdateTagsForDomainMutationOptions<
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

export function getPostXAmzTargetRoute53DomainsV20140515ViewBillingMutationKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.ViewBilling',
    '/#X-Amz-Target=Route53Domains_v20140515.ViewBilling',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53DomainsV20140515ViewBillingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Domains_v20140515.ViewBilling']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Domains_v20140515.ViewBilling']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ViewBilling']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ViewBilling']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53DomainsV20140515ViewBillingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Domains_v20140515.ViewBilling'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53DomainsV20140515ViewBilling<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Domains_v20140515.ViewBilling']['post']>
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
                (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ViewBilling']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ViewBilling']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ViewBilling']['post']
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
    const mutationDefaults = getPostXAmzTargetRoute53DomainsV20140515ViewBillingMutationOptions<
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
