import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostXAmzTargetRoute53DomainsV20140515AcceptDomainTransferFromAnotherAwsAccountKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.AcceptDomainTransferFromAnotherAwsAccount',
    '/#X-Amz-Target=Route53Domains_v20140515.AcceptDomainTransferFromAnotherAwsAccount',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53DomainsV20140515AcceptDomainTransferFromAnotherAwsAccount<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.AcceptDomainTransferFromAnotherAwsAccount']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.AcceptDomainTransferFromAnotherAwsAccount']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.AcceptDomainTransferFromAnotherAwsAccount']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.AcceptDomainTransferFromAnotherAwsAccount']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetRoute53DomainsV20140515AcceptDomainTransferFromAnotherAwsAccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53Domains_v20140515.AcceptDomainTransferFromAnotherAwsAccount']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.AcceptDomainTransferFromAnotherAwsAccount']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.AcceptDomainTransferFromAnotherAwsAccount']['post']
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
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.AcceptDomainTransferFromAnotherAwsAccount']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.AcceptDomainTransferFromAnotherAwsAccount']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Domains_v20140515.AcceptDomainTransferFromAnotherAwsAccount'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53DomainsV20140515AssociateDelegationSignerToDomainKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.AssociateDelegationSignerToDomain',
    '/#X-Amz-Target=Route53Domains_v20140515.AssociateDelegationSignerToDomain',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53DomainsV20140515AssociateDelegationSignerToDomain<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.AssociateDelegationSignerToDomain']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.AssociateDelegationSignerToDomain']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.AssociateDelegationSignerToDomain']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.AssociateDelegationSignerToDomain']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetRoute53DomainsV20140515AssociateDelegationSignerToDomainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53Domains_v20140515.AssociateDelegationSignerToDomain']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.AssociateDelegationSignerToDomain']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.AssociateDelegationSignerToDomain']['post']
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
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.AssociateDelegationSignerToDomain']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.AssociateDelegationSignerToDomain']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Domains_v20140515.AssociateDelegationSignerToDomain'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53DomainsV20140515CancelDomainTransferToAnotherAwsAccountKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.CancelDomainTransferToAnotherAwsAccount',
    '/#X-Amz-Target=Route53Domains_v20140515.CancelDomainTransferToAnotherAwsAccount',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53DomainsV20140515CancelDomainTransferToAnotherAwsAccount<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.CancelDomainTransferToAnotherAwsAccount']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.CancelDomainTransferToAnotherAwsAccount']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.CancelDomainTransferToAnotherAwsAccount']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.CancelDomainTransferToAnotherAwsAccount']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetRoute53DomainsV20140515CancelDomainTransferToAnotherAwsAccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53Domains_v20140515.CancelDomainTransferToAnotherAwsAccount']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.CancelDomainTransferToAnotherAwsAccount']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.CancelDomainTransferToAnotherAwsAccount']['post']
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
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.CancelDomainTransferToAnotherAwsAccount']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.CancelDomainTransferToAnotherAwsAccount']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Domains_v20140515.CancelDomainTransferToAnotherAwsAccount'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53DomainsV20140515CheckDomainAvailabilityKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.CheckDomainAvailability',
    '/#X-Amz-Target=Route53Domains_v20140515.CheckDomainAvailability',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53DomainsV20140515CheckDomainAvailability<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.CheckDomainAvailability']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.CheckDomainAvailability']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.CheckDomainAvailability']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.CheckDomainAvailability']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53DomainsV20140515CheckDomainAvailabilityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53Domains_v20140515.CheckDomainAvailability']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.CheckDomainAvailability']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.CheckDomainAvailability']['post']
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
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.CheckDomainAvailability']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.CheckDomainAvailability']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Domains_v20140515.CheckDomainAvailability'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53DomainsV20140515CheckDomainTransferabilityKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.CheckDomainTransferability',
    '/#X-Amz-Target=Route53Domains_v20140515.CheckDomainTransferability',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53DomainsV20140515CheckDomainTransferability<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.CheckDomainTransferability']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.CheckDomainTransferability']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.CheckDomainTransferability']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.CheckDomainTransferability']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetRoute53DomainsV20140515CheckDomainTransferabilityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53Domains_v20140515.CheckDomainTransferability']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.CheckDomainTransferability']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.CheckDomainTransferability']['post']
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
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.CheckDomainTransferability']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.CheckDomainTransferability']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Domains_v20140515.CheckDomainTransferability'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53DomainsV20140515DeleteDomainKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.DeleteDomain',
    '/#X-Amz-Target=Route53Domains_v20140515.DeleteDomain',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53DomainsV20140515DeleteDomain<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Domains_v20140515.DeleteDomain']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Domains_v20140515.DeleteDomain']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DeleteDomain']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DeleteDomain']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53DomainsV20140515DeleteDomainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Route53Domains_v20140515.DeleteDomain']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DeleteDomain']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DeleteDomain']['post']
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
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DeleteDomain']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DeleteDomain']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Domains_v20140515.DeleteDomain'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53DomainsV20140515DeleteTagsForDomainKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.DeleteTagsForDomain',
    '/#X-Amz-Target=Route53Domains_v20140515.DeleteTagsForDomain',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53DomainsV20140515DeleteTagsForDomain<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DeleteTagsForDomain']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DeleteTagsForDomain']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DeleteTagsForDomain']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DeleteTagsForDomain']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53DomainsV20140515DeleteTagsForDomainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DeleteTagsForDomain']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DeleteTagsForDomain']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DeleteTagsForDomain']['post']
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
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DeleteTagsForDomain']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DeleteTagsForDomain']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Domains_v20140515.DeleteTagsForDomain'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53DomainsV20140515DisableDomainAutoRenewKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.DisableDomainAutoRenew',
    '/#X-Amz-Target=Route53Domains_v20140515.DisableDomainAutoRenew',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53DomainsV20140515DisableDomainAutoRenew<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DisableDomainAutoRenew']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DisableDomainAutoRenew']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DisableDomainAutoRenew']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DisableDomainAutoRenew']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53DomainsV20140515DisableDomainAutoRenewKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DisableDomainAutoRenew']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DisableDomainAutoRenew']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DisableDomainAutoRenew']['post']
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
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DisableDomainAutoRenew']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DisableDomainAutoRenew']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Domains_v20140515.DisableDomainAutoRenew'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53DomainsV20140515DisableDomainTransferLockKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.DisableDomainTransferLock',
    '/#X-Amz-Target=Route53Domains_v20140515.DisableDomainTransferLock',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53DomainsV20140515DisableDomainTransferLock<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DisableDomainTransferLock']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DisableDomainTransferLock']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DisableDomainTransferLock']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DisableDomainTransferLock']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53DomainsV20140515DisableDomainTransferLockKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DisableDomainTransferLock']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DisableDomainTransferLock']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DisableDomainTransferLock']['post']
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
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DisableDomainTransferLock']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DisableDomainTransferLock']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Domains_v20140515.DisableDomainTransferLock'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53DomainsV20140515DisassociateDelegationSignerFromDomainKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.DisassociateDelegationSignerFromDomain',
    '/#X-Amz-Target=Route53Domains_v20140515.DisassociateDelegationSignerFromDomain',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53DomainsV20140515DisassociateDelegationSignerFromDomain<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DisassociateDelegationSignerFromDomain']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DisassociateDelegationSignerFromDomain']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DisassociateDelegationSignerFromDomain']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DisassociateDelegationSignerFromDomain']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetRoute53DomainsV20140515DisassociateDelegationSignerFromDomainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DisassociateDelegationSignerFromDomain']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DisassociateDelegationSignerFromDomain']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DisassociateDelegationSignerFromDomain']['post']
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
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DisassociateDelegationSignerFromDomain']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.DisassociateDelegationSignerFromDomain']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Domains_v20140515.DisassociateDelegationSignerFromDomain'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53DomainsV20140515EnableDomainAutoRenewKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.EnableDomainAutoRenew',
    '/#X-Amz-Target=Route53Domains_v20140515.EnableDomainAutoRenew',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53DomainsV20140515EnableDomainAutoRenew<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.EnableDomainAutoRenew']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.EnableDomainAutoRenew']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.EnableDomainAutoRenew']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.EnableDomainAutoRenew']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53DomainsV20140515EnableDomainAutoRenewKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53Domains_v20140515.EnableDomainAutoRenew']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.EnableDomainAutoRenew']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.EnableDomainAutoRenew']['post']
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
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.EnableDomainAutoRenew']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.EnableDomainAutoRenew']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Domains_v20140515.EnableDomainAutoRenew'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53DomainsV20140515EnableDomainTransferLockKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.EnableDomainTransferLock',
    '/#X-Amz-Target=Route53Domains_v20140515.EnableDomainTransferLock',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53DomainsV20140515EnableDomainTransferLock<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.EnableDomainTransferLock']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.EnableDomainTransferLock']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.EnableDomainTransferLock']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.EnableDomainTransferLock']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53DomainsV20140515EnableDomainTransferLockKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53Domains_v20140515.EnableDomainTransferLock']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.EnableDomainTransferLock']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.EnableDomainTransferLock']['post']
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
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.EnableDomainTransferLock']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.EnableDomainTransferLock']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Domains_v20140515.EnableDomainTransferLock'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53DomainsV20140515GetContactReachabilityStatusKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.GetContactReachabilityStatus',
    '/#X-Amz-Target=Route53Domains_v20140515.GetContactReachabilityStatus',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53DomainsV20140515GetContactReachabilityStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetContactReachabilityStatus']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetContactReachabilityStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetContactReachabilityStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetContactReachabilityStatus']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetRoute53DomainsV20140515GetContactReachabilityStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetContactReachabilityStatus']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetContactReachabilityStatus']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetContactReachabilityStatus']['post']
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
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetContactReachabilityStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetContactReachabilityStatus']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Domains_v20140515.GetContactReachabilityStatus'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53DomainsV20140515GetDomainDetailKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.GetDomainDetail',
    '/#X-Amz-Target=Route53Domains_v20140515.GetDomainDetail',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53DomainsV20140515GetDomainDetail<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetDomainDetail']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetDomainDetail']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetDomainDetail']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetDomainDetail']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53DomainsV20140515GetDomainDetailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetDomainDetail']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetDomainDetail']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetDomainDetail']['post']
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
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetDomainDetail']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetDomainDetail']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Domains_v20140515.GetDomainDetail'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53DomainsV20140515GetDomainSuggestionsKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.GetDomainSuggestions',
    '/#X-Amz-Target=Route53Domains_v20140515.GetDomainSuggestions',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53DomainsV20140515GetDomainSuggestions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetDomainSuggestions']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetDomainSuggestions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetDomainSuggestions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetDomainSuggestions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53DomainsV20140515GetDomainSuggestionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetDomainSuggestions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetDomainSuggestions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetDomainSuggestions']['post']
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
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetDomainSuggestions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetDomainSuggestions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Domains_v20140515.GetDomainSuggestions'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53DomainsV20140515GetOperationDetailKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.GetOperationDetail',
    '/#X-Amz-Target=Route53Domains_v20140515.GetOperationDetail',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53DomainsV20140515GetOperationDetail<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetOperationDetail']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetOperationDetail']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetOperationDetail']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetOperationDetail']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53DomainsV20140515GetOperationDetailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetOperationDetail']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetOperationDetail']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetOperationDetail']['post']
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
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetOperationDetail']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.GetOperationDetail']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Domains_v20140515.GetOperationDetail'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53DomainsV20140515ListDomainsKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.ListDomains',
    '/#X-Amz-Target=Route53Domains_v20140515.ListDomains',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53DomainsV20140515ListDomains<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListDomains']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListDomains']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListDomains']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListDomains']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53DomainsV20140515ListDomainsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListDomains']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListDomains']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListDomains']['post']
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
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListDomains']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListDomains']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Domains_v20140515.ListDomains'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53DomainsV20140515ListOperationsKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.ListOperations',
    '/#X-Amz-Target=Route53Domains_v20140515.ListOperations',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53DomainsV20140515ListOperations<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListOperations']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListOperations']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListOperations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListOperations']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53DomainsV20140515ListOperationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListOperations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListOperations']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListOperations']['post']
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
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListOperations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListOperations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Domains_v20140515.ListOperations'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53DomainsV20140515ListPricesKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.ListPrices',
    '/#X-Amz-Target=Route53Domains_v20140515.ListPrices',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53DomainsV20140515ListPrices<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListPrices']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListPrices']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListPrices']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListPrices']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53DomainsV20140515ListPricesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListPrices']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListPrices']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListPrices']['post']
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
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListPrices']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListPrices']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Domains_v20140515.ListPrices'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53DomainsV20140515ListTagsForDomainKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.ListTagsForDomain',
    '/#X-Amz-Target=Route53Domains_v20140515.ListTagsForDomain',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53DomainsV20140515ListTagsForDomain<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListTagsForDomain']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListTagsForDomain']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListTagsForDomain']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListTagsForDomain']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53DomainsV20140515ListTagsForDomainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListTagsForDomain']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListTagsForDomain']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListTagsForDomain']['post']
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
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListTagsForDomain']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ListTagsForDomain']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Domains_v20140515.ListTagsForDomain'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53DomainsV20140515PushDomainKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.PushDomain',
    '/#X-Amz-Target=Route53Domains_v20140515.PushDomain',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53DomainsV20140515PushDomain<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Domains_v20140515.PushDomain']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Domains_v20140515.PushDomain']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.PushDomain']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.PushDomain']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53DomainsV20140515PushDomainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Route53Domains_v20140515.PushDomain']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.PushDomain']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.PushDomain']['post']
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
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.PushDomain']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.PushDomain']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Domains_v20140515.PushDomain'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53DomainsV20140515RegisterDomainKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.RegisterDomain',
    '/#X-Amz-Target=Route53Domains_v20140515.RegisterDomain',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53DomainsV20140515RegisterDomain<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Domains_v20140515.RegisterDomain']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Domains_v20140515.RegisterDomain']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.RegisterDomain']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.RegisterDomain']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53DomainsV20140515RegisterDomainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53Domains_v20140515.RegisterDomain']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.RegisterDomain']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.RegisterDomain']['post']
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
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.RegisterDomain']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.RegisterDomain']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Domains_v20140515.RegisterDomain'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53DomainsV20140515RejectDomainTransferFromAnotherAwsAccountKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.RejectDomainTransferFromAnotherAwsAccount',
    '/#X-Amz-Target=Route53Domains_v20140515.RejectDomainTransferFromAnotherAwsAccount',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53DomainsV20140515RejectDomainTransferFromAnotherAwsAccount<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.RejectDomainTransferFromAnotherAwsAccount']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.RejectDomainTransferFromAnotherAwsAccount']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.RejectDomainTransferFromAnotherAwsAccount']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.RejectDomainTransferFromAnotherAwsAccount']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetRoute53DomainsV20140515RejectDomainTransferFromAnotherAwsAccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53Domains_v20140515.RejectDomainTransferFromAnotherAwsAccount']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.RejectDomainTransferFromAnotherAwsAccount']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.RejectDomainTransferFromAnotherAwsAccount']['post']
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
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.RejectDomainTransferFromAnotherAwsAccount']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.RejectDomainTransferFromAnotherAwsAccount']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Domains_v20140515.RejectDomainTransferFromAnotherAwsAccount'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53DomainsV20140515RenewDomainKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.RenewDomain',
    '/#X-Amz-Target=Route53Domains_v20140515.RenewDomain',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53DomainsV20140515RenewDomain<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Domains_v20140515.RenewDomain']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Domains_v20140515.RenewDomain']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.RenewDomain']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.RenewDomain']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53DomainsV20140515RenewDomainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Route53Domains_v20140515.RenewDomain']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.RenewDomain']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.RenewDomain']['post']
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
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.RenewDomain']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.RenewDomain']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Domains_v20140515.RenewDomain'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53DomainsV20140515ResendContactReachabilityEmailKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.ResendContactReachabilityEmail',
    '/#X-Amz-Target=Route53Domains_v20140515.ResendContactReachabilityEmail',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53DomainsV20140515ResendContactReachabilityEmail<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ResendContactReachabilityEmail']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ResendContactReachabilityEmail']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ResendContactReachabilityEmail']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ResendContactReachabilityEmail']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetRoute53DomainsV20140515ResendContactReachabilityEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ResendContactReachabilityEmail']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ResendContactReachabilityEmail']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ResendContactReachabilityEmail']['post']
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
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ResendContactReachabilityEmail']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ResendContactReachabilityEmail']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Domains_v20140515.ResendContactReachabilityEmail'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53DomainsV20140515ResendOperationAuthorizationKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.ResendOperationAuthorization',
    '/#X-Amz-Target=Route53Domains_v20140515.ResendOperationAuthorization',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53DomainsV20140515ResendOperationAuthorization<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ResendOperationAuthorization']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ResendOperationAuthorization']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ResendOperationAuthorization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ResendOperationAuthorization']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetRoute53DomainsV20140515ResendOperationAuthorizationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ResendOperationAuthorization']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ResendOperationAuthorization']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ResendOperationAuthorization']['post']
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
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ResendOperationAuthorization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ResendOperationAuthorization']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Domains_v20140515.ResendOperationAuthorization'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53DomainsV20140515RetrieveDomainAuthCodeKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.RetrieveDomainAuthCode',
    '/#X-Amz-Target=Route53Domains_v20140515.RetrieveDomainAuthCode',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53DomainsV20140515RetrieveDomainAuthCode<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.RetrieveDomainAuthCode']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.RetrieveDomainAuthCode']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.RetrieveDomainAuthCode']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.RetrieveDomainAuthCode']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53DomainsV20140515RetrieveDomainAuthCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53Domains_v20140515.RetrieveDomainAuthCode']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.RetrieveDomainAuthCode']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.RetrieveDomainAuthCode']['post']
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
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.RetrieveDomainAuthCode']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.RetrieveDomainAuthCode']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Domains_v20140515.RetrieveDomainAuthCode'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53DomainsV20140515TransferDomainKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.TransferDomain',
    '/#X-Amz-Target=Route53Domains_v20140515.TransferDomain',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53DomainsV20140515TransferDomain<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Domains_v20140515.TransferDomain']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Domains_v20140515.TransferDomain']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.TransferDomain']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.TransferDomain']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53DomainsV20140515TransferDomainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53Domains_v20140515.TransferDomain']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.TransferDomain']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.TransferDomain']['post']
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
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.TransferDomain']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.TransferDomain']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Domains_v20140515.TransferDomain'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53DomainsV20140515TransferDomainToAnotherAwsAccountKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.TransferDomainToAnotherAwsAccount',
    '/#X-Amz-Target=Route53Domains_v20140515.TransferDomainToAnotherAwsAccount',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53DomainsV20140515TransferDomainToAnotherAwsAccount<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.TransferDomainToAnotherAwsAccount']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.TransferDomainToAnotherAwsAccount']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.TransferDomainToAnotherAwsAccount']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.TransferDomainToAnotherAwsAccount']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetRoute53DomainsV20140515TransferDomainToAnotherAwsAccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53Domains_v20140515.TransferDomainToAnotherAwsAccount']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.TransferDomainToAnotherAwsAccount']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.TransferDomainToAnotherAwsAccount']['post']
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
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.TransferDomainToAnotherAwsAccount']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.TransferDomainToAnotherAwsAccount']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Domains_v20140515.TransferDomainToAnotherAwsAccount'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53DomainsV20140515UpdateDomainContactKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.UpdateDomainContact',
    '/#X-Amz-Target=Route53Domains_v20140515.UpdateDomainContact',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53DomainsV20140515UpdateDomainContact<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateDomainContact']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateDomainContact']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateDomainContact']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateDomainContact']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53DomainsV20140515UpdateDomainContactKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateDomainContact']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateDomainContact']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateDomainContact']['post']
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
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateDomainContact']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateDomainContact']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Domains_v20140515.UpdateDomainContact'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53DomainsV20140515UpdateDomainContactPrivacyKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.UpdateDomainContactPrivacy',
    '/#X-Amz-Target=Route53Domains_v20140515.UpdateDomainContactPrivacy',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53DomainsV20140515UpdateDomainContactPrivacy<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateDomainContactPrivacy']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateDomainContactPrivacy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateDomainContactPrivacy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateDomainContactPrivacy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetRoute53DomainsV20140515UpdateDomainContactPrivacyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateDomainContactPrivacy']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateDomainContactPrivacy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateDomainContactPrivacy']['post']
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
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateDomainContactPrivacy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateDomainContactPrivacy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Domains_v20140515.UpdateDomainContactPrivacy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53DomainsV20140515UpdateDomainNameserversKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.UpdateDomainNameservers',
    '/#X-Amz-Target=Route53Domains_v20140515.UpdateDomainNameservers',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53DomainsV20140515UpdateDomainNameservers<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateDomainNameservers']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateDomainNameservers']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateDomainNameservers']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateDomainNameservers']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53DomainsV20140515UpdateDomainNameserversKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateDomainNameservers']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateDomainNameservers']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateDomainNameservers']['post']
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
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateDomainNameservers']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateDomainNameservers']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Domains_v20140515.UpdateDomainNameservers'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53DomainsV20140515UpdateTagsForDomainKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.UpdateTagsForDomain',
    '/#X-Amz-Target=Route53Domains_v20140515.UpdateTagsForDomain',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53DomainsV20140515UpdateTagsForDomain<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateTagsForDomain']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateTagsForDomain']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateTagsForDomain']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateTagsForDomain']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53DomainsV20140515UpdateTagsForDomainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateTagsForDomain']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateTagsForDomain']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateTagsForDomain']['post']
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
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateTagsForDomain']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.UpdateTagsForDomain']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Domains_v20140515.UpdateTagsForDomain'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53DomainsV20140515ViewBillingKey() {
  return [
    '#X-Amz-Target=Route53Domains_v20140515.ViewBilling',
    '/#X-Amz-Target=Route53Domains_v20140515.ViewBilling',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53DomainsV20140515ViewBilling<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Domains_v20140515.ViewBilling']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Domains_v20140515.ViewBilling']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ViewBilling']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ViewBilling']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53DomainsV20140515ViewBillingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Route53Domains_v20140515.ViewBilling']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ViewBilling']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ViewBilling']['post']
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
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ViewBilling']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Domains_v20140515.ViewBilling']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Domains_v20140515.ViewBilling'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
