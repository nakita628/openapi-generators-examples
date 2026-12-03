import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getXAmzTargetServiceQuotasV20190624AssociateServiceQuotaTemplateKey() {
  return ['#X-Amz-Target=ServiceQuotasV20190624.AssociateServiceQuotaTemplate'] as const
}

export function getXAmzTargetServiceQuotasV20190624DeleteServiceQuotaIncreaseRequestFromTemplateKey() {
  return [
    '#X-Amz-Target=ServiceQuotasV20190624.DeleteServiceQuotaIncreaseRequestFromTemplate',
  ] as const
}

export function getXAmzTargetServiceQuotasV20190624DisassociateServiceQuotaTemplateKey() {
  return ['#X-Amz-Target=ServiceQuotasV20190624.DisassociateServiceQuotaTemplate'] as const
}

export function getXAmzTargetServiceQuotasV20190624GetAWSDefaultServiceQuotaKey() {
  return ['#X-Amz-Target=ServiceQuotasV20190624.GetAWSDefaultServiceQuota'] as const
}

export function getXAmzTargetServiceQuotasV20190624GetAssociationForServiceQuotaTemplateKey() {
  return ['#X-Amz-Target=ServiceQuotasV20190624.GetAssociationForServiceQuotaTemplate'] as const
}

export function getXAmzTargetServiceQuotasV20190624GetRequestedServiceQuotaChangeKey() {
  return ['#X-Amz-Target=ServiceQuotasV20190624.GetRequestedServiceQuotaChange'] as const
}

export function getXAmzTargetServiceQuotasV20190624GetServiceQuotaKey() {
  return ['#X-Amz-Target=ServiceQuotasV20190624.GetServiceQuota'] as const
}

export function getXAmzTargetServiceQuotasV20190624GetServiceQuotaIncreaseRequestFromTemplateKey() {
  return [
    '#X-Amz-Target=ServiceQuotasV20190624.GetServiceQuotaIncreaseRequestFromTemplate',
  ] as const
}

export function getXAmzTargetServiceQuotasV20190624ListAWSDefaultServiceQuotasKey() {
  return ['#X-Amz-Target=ServiceQuotasV20190624.ListAWSDefaultServiceQuotas'] as const
}

export function getXAmzTargetServiceQuotasV20190624ListRequestedServiceQuotaChangeHistoryKey() {
  return ['#X-Amz-Target=ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistory'] as const
}

export function getXAmzTargetServiceQuotasV20190624ListRequestedServiceQuotaChangeHistoryByQuotaKey() {
  return [
    '#X-Amz-Target=ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistoryByQuota',
  ] as const
}

export function getXAmzTargetServiceQuotasV20190624ListServiceQuotaIncreaseRequestsInTemplateKey() {
  return [
    '#X-Amz-Target=ServiceQuotasV20190624.ListServiceQuotaIncreaseRequestsInTemplate',
  ] as const
}

export function getXAmzTargetServiceQuotasV20190624ListServiceQuotasKey() {
  return ['#X-Amz-Target=ServiceQuotasV20190624.ListServiceQuotas'] as const
}

export function getXAmzTargetServiceQuotasV20190624ListServicesKey() {
  return ['#X-Amz-Target=ServiceQuotasV20190624.ListServices'] as const
}

export function getXAmzTargetServiceQuotasV20190624ListTagsForResourceKey() {
  return ['#X-Amz-Target=ServiceQuotasV20190624.ListTagsForResource'] as const
}

export function getXAmzTargetServiceQuotasV20190624PutServiceQuotaIncreaseRequestIntoTemplateKey() {
  return [
    '#X-Amz-Target=ServiceQuotasV20190624.PutServiceQuotaIncreaseRequestIntoTemplate',
  ] as const
}

export function getXAmzTargetServiceQuotasV20190624RequestServiceQuotaIncreaseKey() {
  return ['#X-Amz-Target=ServiceQuotasV20190624.RequestServiceQuotaIncrease'] as const
}

export function getXAmzTargetServiceQuotasV20190624TagResourceKey() {
  return ['#X-Amz-Target=ServiceQuotasV20190624.TagResource'] as const
}

export function getXAmzTargetServiceQuotasV20190624UntagResourceKey() {
  return ['#X-Amz-Target=ServiceQuotasV20190624.UntagResource'] as const
}

export function getPostXAmzTargetServiceQuotasV20190624AssociateServiceQuotaTemplateKey() {
  return [
    '#X-Amz-Target=ServiceQuotasV20190624.AssociateServiceQuotaTemplate',
    '/#X-Amz-Target=ServiceQuotasV20190624.AssociateServiceQuotaTemplate',
    'POST',
  ] as const
}

export function usePostXAmzTargetServiceQuotasV20190624AssociateServiceQuotaTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.AssociateServiceQuotaTemplate']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.AssociateServiceQuotaTemplate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.AssociateServiceQuotaTemplate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.AssociateServiceQuotaTemplate']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetServiceQuotasV20190624AssociateServiceQuotaTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.AssociateServiceQuotaTemplate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.AssociateServiceQuotaTemplate']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.AssociateServiceQuotaTemplate']['post']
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
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.AssociateServiceQuotaTemplate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.AssociateServiceQuotaTemplate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ServiceQuotasV20190624.AssociateServiceQuotaTemplate'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetServiceQuotasV20190624DeleteServiceQuotaIncreaseRequestFromTemplateKey() {
  return [
    '#X-Amz-Target=ServiceQuotasV20190624.DeleteServiceQuotaIncreaseRequestFromTemplate',
    '/#X-Amz-Target=ServiceQuotasV20190624.DeleteServiceQuotaIncreaseRequestFromTemplate',
    'POST',
  ] as const
}

export function usePostXAmzTargetServiceQuotasV20190624DeleteServiceQuotaIncreaseRequestFromTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.DeleteServiceQuotaIncreaseRequestFromTemplate']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.DeleteServiceQuotaIncreaseRequestFromTemplate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.DeleteServiceQuotaIncreaseRequestFromTemplate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.DeleteServiceQuotaIncreaseRequestFromTemplate']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetServiceQuotasV20190624DeleteServiceQuotaIncreaseRequestFromTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.DeleteServiceQuotaIncreaseRequestFromTemplate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.DeleteServiceQuotaIncreaseRequestFromTemplate']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.DeleteServiceQuotaIncreaseRequestFromTemplate']['post']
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
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.DeleteServiceQuotaIncreaseRequestFromTemplate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.DeleteServiceQuotaIncreaseRequestFromTemplate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ServiceQuotasV20190624.DeleteServiceQuotaIncreaseRequestFromTemplate'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetServiceQuotasV20190624DisassociateServiceQuotaTemplateKey() {
  return [
    '#X-Amz-Target=ServiceQuotasV20190624.DisassociateServiceQuotaTemplate',
    '/#X-Amz-Target=ServiceQuotasV20190624.DisassociateServiceQuotaTemplate',
    'POST',
  ] as const
}

export function usePostXAmzTargetServiceQuotasV20190624DisassociateServiceQuotaTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.DisassociateServiceQuotaTemplate']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.DisassociateServiceQuotaTemplate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.DisassociateServiceQuotaTemplate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.DisassociateServiceQuotaTemplate']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetServiceQuotasV20190624DisassociateServiceQuotaTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.DisassociateServiceQuotaTemplate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.DisassociateServiceQuotaTemplate']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.DisassociateServiceQuotaTemplate']['post']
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
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.DisassociateServiceQuotaTemplate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.DisassociateServiceQuotaTemplate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ServiceQuotasV20190624.DisassociateServiceQuotaTemplate'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetServiceQuotasV20190624GetAWSDefaultServiceQuotaKey() {
  return [
    '#X-Amz-Target=ServiceQuotasV20190624.GetAWSDefaultServiceQuota',
    '/#X-Amz-Target=ServiceQuotasV20190624.GetAWSDefaultServiceQuota',
    'POST',
  ] as const
}

export function usePostXAmzTargetServiceQuotasV20190624GetAWSDefaultServiceQuota<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetAWSDefaultServiceQuota']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetAWSDefaultServiceQuota']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetAWSDefaultServiceQuota']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetAWSDefaultServiceQuota']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetServiceQuotasV20190624GetAWSDefaultServiceQuotaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetAWSDefaultServiceQuota']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetAWSDefaultServiceQuota']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetAWSDefaultServiceQuota']['post']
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
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetAWSDefaultServiceQuota']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetAWSDefaultServiceQuota']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ServiceQuotasV20190624.GetAWSDefaultServiceQuota'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetServiceQuotasV20190624GetAssociationForServiceQuotaTemplateKey() {
  return [
    '#X-Amz-Target=ServiceQuotasV20190624.GetAssociationForServiceQuotaTemplate',
    '/#X-Amz-Target=ServiceQuotasV20190624.GetAssociationForServiceQuotaTemplate',
    'POST',
  ] as const
}

export function usePostXAmzTargetServiceQuotasV20190624GetAssociationForServiceQuotaTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetAssociationForServiceQuotaTemplate']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetAssociationForServiceQuotaTemplate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetAssociationForServiceQuotaTemplate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetAssociationForServiceQuotaTemplate']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetServiceQuotasV20190624GetAssociationForServiceQuotaTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetAssociationForServiceQuotaTemplate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetAssociationForServiceQuotaTemplate']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetAssociationForServiceQuotaTemplate']['post']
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
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetAssociationForServiceQuotaTemplate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetAssociationForServiceQuotaTemplate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ServiceQuotasV20190624.GetAssociationForServiceQuotaTemplate'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetServiceQuotasV20190624GetRequestedServiceQuotaChangeKey() {
  return [
    '#X-Amz-Target=ServiceQuotasV20190624.GetRequestedServiceQuotaChange',
    '/#X-Amz-Target=ServiceQuotasV20190624.GetRequestedServiceQuotaChange',
    'POST',
  ] as const
}

export function usePostXAmzTargetServiceQuotasV20190624GetRequestedServiceQuotaChange<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetRequestedServiceQuotaChange']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetRequestedServiceQuotaChange']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetRequestedServiceQuotaChange']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetRequestedServiceQuotaChange']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetServiceQuotasV20190624GetRequestedServiceQuotaChangeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetRequestedServiceQuotaChange']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetRequestedServiceQuotaChange']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetRequestedServiceQuotaChange']['post']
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
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetRequestedServiceQuotaChange']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetRequestedServiceQuotaChange']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ServiceQuotasV20190624.GetRequestedServiceQuotaChange'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetServiceQuotasV20190624GetServiceQuotaKey() {
  return [
    '#X-Amz-Target=ServiceQuotasV20190624.GetServiceQuota',
    '/#X-Amz-Target=ServiceQuotasV20190624.GetServiceQuota',
    'POST',
  ] as const
}

export function usePostXAmzTargetServiceQuotasV20190624GetServiceQuota<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetServiceQuota']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetServiceQuota']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetServiceQuota']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetServiceQuota']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetServiceQuotasV20190624GetServiceQuotaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetServiceQuota']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetServiceQuota']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetServiceQuota']['post']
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
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetServiceQuota']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetServiceQuota']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ServiceQuotasV20190624.GetServiceQuota'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetServiceQuotasV20190624GetServiceQuotaIncreaseRequestFromTemplateKey() {
  return [
    '#X-Amz-Target=ServiceQuotasV20190624.GetServiceQuotaIncreaseRequestFromTemplate',
    '/#X-Amz-Target=ServiceQuotasV20190624.GetServiceQuotaIncreaseRequestFromTemplate',
    'POST',
  ] as const
}

export function usePostXAmzTargetServiceQuotasV20190624GetServiceQuotaIncreaseRequestFromTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetServiceQuotaIncreaseRequestFromTemplate']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetServiceQuotaIncreaseRequestFromTemplate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetServiceQuotaIncreaseRequestFromTemplate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetServiceQuotaIncreaseRequestFromTemplate']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetServiceQuotasV20190624GetServiceQuotaIncreaseRequestFromTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetServiceQuotaIncreaseRequestFromTemplate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetServiceQuotaIncreaseRequestFromTemplate']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetServiceQuotaIncreaseRequestFromTemplate']['post']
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
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetServiceQuotaIncreaseRequestFromTemplate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetServiceQuotaIncreaseRequestFromTemplate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ServiceQuotasV20190624.GetServiceQuotaIncreaseRequestFromTemplate'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetServiceQuotasV20190624ListAWSDefaultServiceQuotasKey() {
  return [
    '#X-Amz-Target=ServiceQuotasV20190624.ListAWSDefaultServiceQuotas',
    '/#X-Amz-Target=ServiceQuotasV20190624.ListAWSDefaultServiceQuotas',
    'POST',
  ] as const
}

export function usePostXAmzTargetServiceQuotasV20190624ListAWSDefaultServiceQuotas<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListAWSDefaultServiceQuotas']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListAWSDefaultServiceQuotas']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListAWSDefaultServiceQuotas']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListAWSDefaultServiceQuotas']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetServiceQuotasV20190624ListAWSDefaultServiceQuotasKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListAWSDefaultServiceQuotas']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListAWSDefaultServiceQuotas']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListAWSDefaultServiceQuotas']['post']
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
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListAWSDefaultServiceQuotas']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListAWSDefaultServiceQuotas']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ServiceQuotasV20190624.ListAWSDefaultServiceQuotas'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetServiceQuotasV20190624ListRequestedServiceQuotaChangeHistoryKey() {
  return [
    '#X-Amz-Target=ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistory',
    '/#X-Amz-Target=ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistory',
    'POST',
  ] as const
}

export function usePostXAmzTargetServiceQuotasV20190624ListRequestedServiceQuotaChangeHistory<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistory']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistory']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistory']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistory']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetServiceQuotasV20190624ListRequestedServiceQuotaChangeHistoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistory']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistory']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistory']['post']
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
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistory']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistory']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistory'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetServiceQuotasV20190624ListRequestedServiceQuotaChangeHistoryByQuotaKey() {
  return [
    '#X-Amz-Target=ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistoryByQuota',
    '/#X-Amz-Target=ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistoryByQuota',
    'POST',
  ] as const
}

export function usePostXAmzTargetServiceQuotasV20190624ListRequestedServiceQuotaChangeHistoryByQuota<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistoryByQuota']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistoryByQuota']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistoryByQuota']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistoryByQuota']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetServiceQuotasV20190624ListRequestedServiceQuotaChangeHistoryByQuotaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistoryByQuota']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistoryByQuota']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistoryByQuota']['post']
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
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistoryByQuota']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistoryByQuota']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistoryByQuota'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetServiceQuotasV20190624ListServiceQuotaIncreaseRequestsInTemplateKey() {
  return [
    '#X-Amz-Target=ServiceQuotasV20190624.ListServiceQuotaIncreaseRequestsInTemplate',
    '/#X-Amz-Target=ServiceQuotasV20190624.ListServiceQuotaIncreaseRequestsInTemplate',
    'POST',
  ] as const
}

export function usePostXAmzTargetServiceQuotasV20190624ListServiceQuotaIncreaseRequestsInTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListServiceQuotaIncreaseRequestsInTemplate']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListServiceQuotaIncreaseRequestsInTemplate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListServiceQuotaIncreaseRequestsInTemplate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListServiceQuotaIncreaseRequestsInTemplate']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetServiceQuotasV20190624ListServiceQuotaIncreaseRequestsInTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListServiceQuotaIncreaseRequestsInTemplate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListServiceQuotaIncreaseRequestsInTemplate']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListServiceQuotaIncreaseRequestsInTemplate']['post']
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
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListServiceQuotaIncreaseRequestsInTemplate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListServiceQuotaIncreaseRequestsInTemplate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ServiceQuotasV20190624.ListServiceQuotaIncreaseRequestsInTemplate'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetServiceQuotasV20190624ListServiceQuotasKey() {
  return [
    '#X-Amz-Target=ServiceQuotasV20190624.ListServiceQuotas',
    '/#X-Amz-Target=ServiceQuotasV20190624.ListServiceQuotas',
    'POST',
  ] as const
}

export function usePostXAmzTargetServiceQuotasV20190624ListServiceQuotas<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListServiceQuotas']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListServiceQuotas']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListServiceQuotas']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListServiceQuotas']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetServiceQuotasV20190624ListServiceQuotasKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListServiceQuotas']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListServiceQuotas']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListServiceQuotas']['post']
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
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListServiceQuotas']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListServiceQuotas']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ServiceQuotasV20190624.ListServiceQuotas'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetServiceQuotasV20190624ListServicesKey() {
  return [
    '#X-Amz-Target=ServiceQuotasV20190624.ListServices',
    '/#X-Amz-Target=ServiceQuotasV20190624.ListServices',
    'POST',
  ] as const
}

export function usePostXAmzTargetServiceQuotasV20190624ListServices<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListServices']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListServices']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListServices']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListServices']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetServiceQuotasV20190624ListServicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListServices']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListServices']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListServices']['post']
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
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListServices']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListServices']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ServiceQuotasV20190624.ListServices'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetServiceQuotasV20190624ListTagsForResourceKey() {
  return [
    '#X-Amz-Target=ServiceQuotasV20190624.ListTagsForResource',
    '/#X-Amz-Target=ServiceQuotasV20190624.ListTagsForResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetServiceQuotasV20190624ListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListTagsForResource']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListTagsForResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListTagsForResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetServiceQuotasV20190624ListTagsForResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListTagsForResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListTagsForResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListTagsForResource']['post']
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
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListTagsForResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ServiceQuotasV20190624.ListTagsForResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetServiceQuotasV20190624PutServiceQuotaIncreaseRequestIntoTemplateKey() {
  return [
    '#X-Amz-Target=ServiceQuotasV20190624.PutServiceQuotaIncreaseRequestIntoTemplate',
    '/#X-Amz-Target=ServiceQuotasV20190624.PutServiceQuotaIncreaseRequestIntoTemplate',
    'POST',
  ] as const
}

export function usePostXAmzTargetServiceQuotasV20190624PutServiceQuotaIncreaseRequestIntoTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.PutServiceQuotaIncreaseRequestIntoTemplate']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.PutServiceQuotaIncreaseRequestIntoTemplate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.PutServiceQuotaIncreaseRequestIntoTemplate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.PutServiceQuotaIncreaseRequestIntoTemplate']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetServiceQuotasV20190624PutServiceQuotaIncreaseRequestIntoTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.PutServiceQuotaIncreaseRequestIntoTemplate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.PutServiceQuotaIncreaseRequestIntoTemplate']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.PutServiceQuotaIncreaseRequestIntoTemplate']['post']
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
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.PutServiceQuotaIncreaseRequestIntoTemplate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.PutServiceQuotaIncreaseRequestIntoTemplate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ServiceQuotasV20190624.PutServiceQuotaIncreaseRequestIntoTemplate'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetServiceQuotasV20190624RequestServiceQuotaIncreaseKey() {
  return [
    '#X-Amz-Target=ServiceQuotasV20190624.RequestServiceQuotaIncrease',
    '/#X-Amz-Target=ServiceQuotasV20190624.RequestServiceQuotaIncrease',
    'POST',
  ] as const
}

export function usePostXAmzTargetServiceQuotasV20190624RequestServiceQuotaIncrease<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.RequestServiceQuotaIncrease']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.RequestServiceQuotaIncrease']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.RequestServiceQuotaIncrease']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.RequestServiceQuotaIncrease']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetServiceQuotasV20190624RequestServiceQuotaIncreaseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.RequestServiceQuotaIncrease']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.RequestServiceQuotaIncrease']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.RequestServiceQuotaIncrease']['post']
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
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.RequestServiceQuotaIncrease']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.RequestServiceQuotaIncrease']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ServiceQuotasV20190624.RequestServiceQuotaIncrease'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetServiceQuotasV20190624TagResourceKey() {
  return [
    '#X-Amz-Target=ServiceQuotasV20190624.TagResource',
    '/#X-Amz-Target=ServiceQuotasV20190624.TagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetServiceQuotasV20190624TagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ServiceQuotasV20190624.TagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=ServiceQuotasV20190624.TagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.TagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.TagResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetServiceQuotasV20190624TagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=ServiceQuotasV20190624.TagResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.TagResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.TagResource']['post']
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
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.TagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ServiceQuotasV20190624.TagResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetServiceQuotasV20190624UntagResourceKey() {
  return [
    '#X-Amz-Target=ServiceQuotasV20190624.UntagResource',
    '/#X-Amz-Target=ServiceQuotasV20190624.UntagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetServiceQuotasV20190624UntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ServiceQuotasV20190624.UntagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=ServiceQuotasV20190624.UntagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.UntagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.UntagResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetServiceQuotasV20190624UntagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=ServiceQuotasV20190624.UntagResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.UntagResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.UntagResource']['post']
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
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.UntagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ServiceQuotasV20190624.UntagResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
