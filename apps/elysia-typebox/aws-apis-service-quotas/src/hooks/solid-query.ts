import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function getPostXAmzTargetServiceQuotasV20190624AssociateServiceQuotaTemplateMutationKey() {
  return [
    '#X-Amz-Target=ServiceQuotasV20190624.AssociateServiceQuotaTemplate',
    '/#X-Amz-Target=ServiceQuotasV20190624.AssociateServiceQuotaTemplate',
    'POST',
  ] as const
}

export function getPostXAmzTargetServiceQuotasV20190624AssociateServiceQuotaTemplateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.AssociateServiceQuotaTemplate']['post']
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
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.AssociateServiceQuotaTemplate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.AssociateServiceQuotaTemplate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.AssociateServiceQuotaTemplate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetServiceQuotasV20190624AssociateServiceQuotaTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ServiceQuotasV20190624.AssociateServiceQuotaTemplate'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetServiceQuotasV20190624AssociateServiceQuotaTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.AssociateServiceQuotaTemplate']['post']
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
                (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.AssociateServiceQuotaTemplate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.AssociateServiceQuotaTemplate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.AssociateServiceQuotaTemplate']['post']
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
      getPostXAmzTargetServiceQuotasV20190624AssociateServiceQuotaTemplateMutationOptions<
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

export function getPostXAmzTargetServiceQuotasV20190624DeleteServiceQuotaIncreaseRequestFromTemplateMutationKey() {
  return [
    '#X-Amz-Target=ServiceQuotasV20190624.DeleteServiceQuotaIncreaseRequestFromTemplate',
    '/#X-Amz-Target=ServiceQuotasV20190624.DeleteServiceQuotaIncreaseRequestFromTemplate',
    'POST',
  ] as const
}

export function getPostXAmzTargetServiceQuotasV20190624DeleteServiceQuotaIncreaseRequestFromTemplateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.DeleteServiceQuotaIncreaseRequestFromTemplate']['post']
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
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.DeleteServiceQuotaIncreaseRequestFromTemplate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.DeleteServiceQuotaIncreaseRequestFromTemplate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.DeleteServiceQuotaIncreaseRequestFromTemplate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetServiceQuotasV20190624DeleteServiceQuotaIncreaseRequestFromTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ServiceQuotasV20190624.DeleteServiceQuotaIncreaseRequestFromTemplate'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetServiceQuotasV20190624DeleteServiceQuotaIncreaseRequestFromTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.DeleteServiceQuotaIncreaseRequestFromTemplate']['post']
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
                (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.DeleteServiceQuotaIncreaseRequestFromTemplate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.DeleteServiceQuotaIncreaseRequestFromTemplate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.DeleteServiceQuotaIncreaseRequestFromTemplate']['post']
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
      getPostXAmzTargetServiceQuotasV20190624DeleteServiceQuotaIncreaseRequestFromTemplateMutationOptions<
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

export function getPostXAmzTargetServiceQuotasV20190624DisassociateServiceQuotaTemplateMutationKey() {
  return [
    '#X-Amz-Target=ServiceQuotasV20190624.DisassociateServiceQuotaTemplate',
    '/#X-Amz-Target=ServiceQuotasV20190624.DisassociateServiceQuotaTemplate',
    'POST',
  ] as const
}

export function getPostXAmzTargetServiceQuotasV20190624DisassociateServiceQuotaTemplateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.DisassociateServiceQuotaTemplate']['post']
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
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.DisassociateServiceQuotaTemplate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.DisassociateServiceQuotaTemplate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.DisassociateServiceQuotaTemplate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetServiceQuotasV20190624DisassociateServiceQuotaTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ServiceQuotasV20190624.DisassociateServiceQuotaTemplate'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetServiceQuotasV20190624DisassociateServiceQuotaTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.DisassociateServiceQuotaTemplate']['post']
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
                (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.DisassociateServiceQuotaTemplate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.DisassociateServiceQuotaTemplate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.DisassociateServiceQuotaTemplate']['post']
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
      getPostXAmzTargetServiceQuotasV20190624DisassociateServiceQuotaTemplateMutationOptions<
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

export function getPostXAmzTargetServiceQuotasV20190624GetAWSDefaultServiceQuotaMutationKey() {
  return [
    '#X-Amz-Target=ServiceQuotasV20190624.GetAWSDefaultServiceQuota',
    '/#X-Amz-Target=ServiceQuotasV20190624.GetAWSDefaultServiceQuota',
    'POST',
  ] as const
}

export function getPostXAmzTargetServiceQuotasV20190624GetAWSDefaultServiceQuotaMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetAWSDefaultServiceQuota']['post']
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
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetAWSDefaultServiceQuota']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetAWSDefaultServiceQuota']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetAWSDefaultServiceQuota']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetServiceQuotasV20190624GetAWSDefaultServiceQuotaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ServiceQuotasV20190624.GetAWSDefaultServiceQuota'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetServiceQuotasV20190624GetAWSDefaultServiceQuota<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetAWSDefaultServiceQuota']['post']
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
                (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetAWSDefaultServiceQuota']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetAWSDefaultServiceQuota']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetAWSDefaultServiceQuota']['post']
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
      getPostXAmzTargetServiceQuotasV20190624GetAWSDefaultServiceQuotaMutationOptions<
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

export function getPostXAmzTargetServiceQuotasV20190624GetAssociationForServiceQuotaTemplateMutationKey() {
  return [
    '#X-Amz-Target=ServiceQuotasV20190624.GetAssociationForServiceQuotaTemplate',
    '/#X-Amz-Target=ServiceQuotasV20190624.GetAssociationForServiceQuotaTemplate',
    'POST',
  ] as const
}

export function getPostXAmzTargetServiceQuotasV20190624GetAssociationForServiceQuotaTemplateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetAssociationForServiceQuotaTemplate']['post']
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
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetAssociationForServiceQuotaTemplate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetAssociationForServiceQuotaTemplate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetAssociationForServiceQuotaTemplate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetServiceQuotasV20190624GetAssociationForServiceQuotaTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ServiceQuotasV20190624.GetAssociationForServiceQuotaTemplate'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetServiceQuotasV20190624GetAssociationForServiceQuotaTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetAssociationForServiceQuotaTemplate']['post']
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
                (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetAssociationForServiceQuotaTemplate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetAssociationForServiceQuotaTemplate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetAssociationForServiceQuotaTemplate']['post']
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
      getPostXAmzTargetServiceQuotasV20190624GetAssociationForServiceQuotaTemplateMutationOptions<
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

export function getPostXAmzTargetServiceQuotasV20190624GetRequestedServiceQuotaChangeMutationKey() {
  return [
    '#X-Amz-Target=ServiceQuotasV20190624.GetRequestedServiceQuotaChange',
    '/#X-Amz-Target=ServiceQuotasV20190624.GetRequestedServiceQuotaChange',
    'POST',
  ] as const
}

export function getPostXAmzTargetServiceQuotasV20190624GetRequestedServiceQuotaChangeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetRequestedServiceQuotaChange']['post']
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
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetRequestedServiceQuotaChange']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetRequestedServiceQuotaChange']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetRequestedServiceQuotaChange']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetServiceQuotasV20190624GetRequestedServiceQuotaChangeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ServiceQuotasV20190624.GetRequestedServiceQuotaChange'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetServiceQuotasV20190624GetRequestedServiceQuotaChange<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetRequestedServiceQuotaChange']['post']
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
                (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetRequestedServiceQuotaChange']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetRequestedServiceQuotaChange']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetRequestedServiceQuotaChange']['post']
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
      getPostXAmzTargetServiceQuotasV20190624GetRequestedServiceQuotaChangeMutationOptions<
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

export function getPostXAmzTargetServiceQuotasV20190624GetServiceQuotaMutationKey() {
  return [
    '#X-Amz-Target=ServiceQuotasV20190624.GetServiceQuota',
    '/#X-Amz-Target=ServiceQuotasV20190624.GetServiceQuota',
    'POST',
  ] as const
}

export function getPostXAmzTargetServiceQuotasV20190624GetServiceQuotaMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetServiceQuota']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetServiceQuota']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetServiceQuota']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetServiceQuota']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetServiceQuotasV20190624GetServiceQuotaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ServiceQuotasV20190624.GetServiceQuota'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetServiceQuotasV20190624GetServiceQuota<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetServiceQuota']['post']>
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
                (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetServiceQuota']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetServiceQuota']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetServiceQuota']['post']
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
    const mutationDefaults = getPostXAmzTargetServiceQuotasV20190624GetServiceQuotaMutationOptions<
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

export function getPostXAmzTargetServiceQuotasV20190624GetServiceQuotaIncreaseRequestFromTemplateMutationKey() {
  return [
    '#X-Amz-Target=ServiceQuotasV20190624.GetServiceQuotaIncreaseRequestFromTemplate',
    '/#X-Amz-Target=ServiceQuotasV20190624.GetServiceQuotaIncreaseRequestFromTemplate',
    'POST',
  ] as const
}

export function getPostXAmzTargetServiceQuotasV20190624GetServiceQuotaIncreaseRequestFromTemplateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetServiceQuotaIncreaseRequestFromTemplate']['post']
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
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetServiceQuotaIncreaseRequestFromTemplate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetServiceQuotaIncreaseRequestFromTemplate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetServiceQuotaIncreaseRequestFromTemplate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetServiceQuotasV20190624GetServiceQuotaIncreaseRequestFromTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ServiceQuotasV20190624.GetServiceQuotaIncreaseRequestFromTemplate'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetServiceQuotasV20190624GetServiceQuotaIncreaseRequestFromTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetServiceQuotaIncreaseRequestFromTemplate']['post']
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
                (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetServiceQuotaIncreaseRequestFromTemplate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetServiceQuotaIncreaseRequestFromTemplate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.GetServiceQuotaIncreaseRequestFromTemplate']['post']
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
      getPostXAmzTargetServiceQuotasV20190624GetServiceQuotaIncreaseRequestFromTemplateMutationOptions<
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

export function getPostXAmzTargetServiceQuotasV20190624ListAWSDefaultServiceQuotasMutationKey() {
  return [
    '#X-Amz-Target=ServiceQuotasV20190624.ListAWSDefaultServiceQuotas',
    '/#X-Amz-Target=ServiceQuotasV20190624.ListAWSDefaultServiceQuotas',
    'POST',
  ] as const
}

export function getPostXAmzTargetServiceQuotasV20190624ListAWSDefaultServiceQuotasMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListAWSDefaultServiceQuotas']['post']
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
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListAWSDefaultServiceQuotas']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListAWSDefaultServiceQuotas']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListAWSDefaultServiceQuotas']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetServiceQuotasV20190624ListAWSDefaultServiceQuotasMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ServiceQuotasV20190624.ListAWSDefaultServiceQuotas'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetServiceQuotasV20190624ListAWSDefaultServiceQuotas<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListAWSDefaultServiceQuotas']['post']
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
                (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListAWSDefaultServiceQuotas']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListAWSDefaultServiceQuotas']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListAWSDefaultServiceQuotas']['post']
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
      getPostXAmzTargetServiceQuotasV20190624ListAWSDefaultServiceQuotasMutationOptions<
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

export function getPostXAmzTargetServiceQuotasV20190624ListRequestedServiceQuotaChangeHistoryMutationKey() {
  return [
    '#X-Amz-Target=ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistory',
    '/#X-Amz-Target=ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistory',
    'POST',
  ] as const
}

export function getPostXAmzTargetServiceQuotasV20190624ListRequestedServiceQuotaChangeHistoryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistory']['post']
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
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistory']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistory']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistory']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetServiceQuotasV20190624ListRequestedServiceQuotaChangeHistoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistory'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetServiceQuotasV20190624ListRequestedServiceQuotaChangeHistory<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistory']['post']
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
                (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistory']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistory']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistory']['post']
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
      getPostXAmzTargetServiceQuotasV20190624ListRequestedServiceQuotaChangeHistoryMutationOptions<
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

export function getPostXAmzTargetServiceQuotasV20190624ListRequestedServiceQuotaChangeHistoryByQuotaMutationKey() {
  return [
    '#X-Amz-Target=ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistoryByQuota',
    '/#X-Amz-Target=ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistoryByQuota',
    'POST',
  ] as const
}

export function getPostXAmzTargetServiceQuotasV20190624ListRequestedServiceQuotaChangeHistoryByQuotaMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistoryByQuota']['post']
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
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistoryByQuota']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistoryByQuota']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistoryByQuota']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetServiceQuotasV20190624ListRequestedServiceQuotaChangeHistoryByQuotaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistoryByQuota'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetServiceQuotasV20190624ListRequestedServiceQuotaChangeHistoryByQuota<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistoryByQuota']['post']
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
                (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistoryByQuota']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistoryByQuota']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistoryByQuota']['post']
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
      getPostXAmzTargetServiceQuotasV20190624ListRequestedServiceQuotaChangeHistoryByQuotaMutationOptions<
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

export function getPostXAmzTargetServiceQuotasV20190624ListServiceQuotaIncreaseRequestsInTemplateMutationKey() {
  return [
    '#X-Amz-Target=ServiceQuotasV20190624.ListServiceQuotaIncreaseRequestsInTemplate',
    '/#X-Amz-Target=ServiceQuotasV20190624.ListServiceQuotaIncreaseRequestsInTemplate',
    'POST',
  ] as const
}

export function getPostXAmzTargetServiceQuotasV20190624ListServiceQuotaIncreaseRequestsInTemplateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListServiceQuotaIncreaseRequestsInTemplate']['post']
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
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListServiceQuotaIncreaseRequestsInTemplate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListServiceQuotaIncreaseRequestsInTemplate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListServiceQuotaIncreaseRequestsInTemplate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetServiceQuotasV20190624ListServiceQuotaIncreaseRequestsInTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ServiceQuotasV20190624.ListServiceQuotaIncreaseRequestsInTemplate'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetServiceQuotasV20190624ListServiceQuotaIncreaseRequestsInTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListServiceQuotaIncreaseRequestsInTemplate']['post']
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
                (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListServiceQuotaIncreaseRequestsInTemplate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListServiceQuotaIncreaseRequestsInTemplate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListServiceQuotaIncreaseRequestsInTemplate']['post']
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
      getPostXAmzTargetServiceQuotasV20190624ListServiceQuotaIncreaseRequestsInTemplateMutationOptions<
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

export function getPostXAmzTargetServiceQuotasV20190624ListServiceQuotasMutationKey() {
  return [
    '#X-Amz-Target=ServiceQuotasV20190624.ListServiceQuotas',
    '/#X-Amz-Target=ServiceQuotasV20190624.ListServiceQuotas',
    'POST',
  ] as const
}

export function getPostXAmzTargetServiceQuotasV20190624ListServiceQuotasMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListServiceQuotas']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListServiceQuotas']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListServiceQuotas']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListServiceQuotas']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetServiceQuotasV20190624ListServiceQuotasMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ServiceQuotasV20190624.ListServiceQuotas'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetServiceQuotasV20190624ListServiceQuotas<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListServiceQuotas']['post']>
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
                (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListServiceQuotas']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListServiceQuotas']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListServiceQuotas']['post']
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
      getPostXAmzTargetServiceQuotasV20190624ListServiceQuotasMutationOptions<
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

export function getPostXAmzTargetServiceQuotasV20190624ListServicesMutationKey() {
  return [
    '#X-Amz-Target=ServiceQuotasV20190624.ListServices',
    '/#X-Amz-Target=ServiceQuotasV20190624.ListServices',
    'POST',
  ] as const
}

export function getPostXAmzTargetServiceQuotasV20190624ListServicesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListServices']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListServices']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListServices']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListServices']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetServiceQuotasV20190624ListServicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ServiceQuotasV20190624.ListServices'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetServiceQuotasV20190624ListServices<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListServices']['post']>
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
                (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListServices']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListServices']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListServices']['post']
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
    const mutationDefaults = getPostXAmzTargetServiceQuotasV20190624ListServicesMutationOptions<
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

export function getPostXAmzTargetServiceQuotasV20190624ListTagsForResourceMutationKey() {
  return [
    '#X-Amz-Target=ServiceQuotasV20190624.ListTagsForResource',
    '/#X-Amz-Target=ServiceQuotasV20190624.ListTagsForResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetServiceQuotasV20190624ListTagsForResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListTagsForResource']['post']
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
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListTagsForResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListTagsForResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetServiceQuotasV20190624ListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ServiceQuotasV20190624.ListTagsForResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetServiceQuotasV20190624ListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListTagsForResource']['post']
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
                (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListTagsForResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.ListTagsForResource']['post']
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
      getPostXAmzTargetServiceQuotasV20190624ListTagsForResourceMutationOptions<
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

export function getPostXAmzTargetServiceQuotasV20190624PutServiceQuotaIncreaseRequestIntoTemplateMutationKey() {
  return [
    '#X-Amz-Target=ServiceQuotasV20190624.PutServiceQuotaIncreaseRequestIntoTemplate',
    '/#X-Amz-Target=ServiceQuotasV20190624.PutServiceQuotaIncreaseRequestIntoTemplate',
    'POST',
  ] as const
}

export function getPostXAmzTargetServiceQuotasV20190624PutServiceQuotaIncreaseRequestIntoTemplateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.PutServiceQuotaIncreaseRequestIntoTemplate']['post']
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
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.PutServiceQuotaIncreaseRequestIntoTemplate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.PutServiceQuotaIncreaseRequestIntoTemplate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.PutServiceQuotaIncreaseRequestIntoTemplate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetServiceQuotasV20190624PutServiceQuotaIncreaseRequestIntoTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ServiceQuotasV20190624.PutServiceQuotaIncreaseRequestIntoTemplate'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetServiceQuotasV20190624PutServiceQuotaIncreaseRequestIntoTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.PutServiceQuotaIncreaseRequestIntoTemplate']['post']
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
                (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.PutServiceQuotaIncreaseRequestIntoTemplate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.PutServiceQuotaIncreaseRequestIntoTemplate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.PutServiceQuotaIncreaseRequestIntoTemplate']['post']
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
      getPostXAmzTargetServiceQuotasV20190624PutServiceQuotaIncreaseRequestIntoTemplateMutationOptions<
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

export function getPostXAmzTargetServiceQuotasV20190624RequestServiceQuotaIncreaseMutationKey() {
  return [
    '#X-Amz-Target=ServiceQuotasV20190624.RequestServiceQuotaIncrease',
    '/#X-Amz-Target=ServiceQuotasV20190624.RequestServiceQuotaIncrease',
    'POST',
  ] as const
}

export function getPostXAmzTargetServiceQuotasV20190624RequestServiceQuotaIncreaseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.RequestServiceQuotaIncrease']['post']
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
          (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.RequestServiceQuotaIncrease']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.RequestServiceQuotaIncrease']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.RequestServiceQuotaIncrease']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetServiceQuotasV20190624RequestServiceQuotaIncreaseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ServiceQuotasV20190624.RequestServiceQuotaIncrease'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetServiceQuotasV20190624RequestServiceQuotaIncrease<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.RequestServiceQuotaIncrease']['post']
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
                (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.RequestServiceQuotaIncrease']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.RequestServiceQuotaIncrease']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.RequestServiceQuotaIncrease']['post']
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
      getPostXAmzTargetServiceQuotasV20190624RequestServiceQuotaIncreaseMutationOptions<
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

export function getPostXAmzTargetServiceQuotasV20190624TagResourceMutationKey() {
  return [
    '#X-Amz-Target=ServiceQuotasV20190624.TagResource',
    '/#X-Amz-Target=ServiceQuotasV20190624.TagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetServiceQuotasV20190624TagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ServiceQuotasV20190624.TagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=ServiceQuotasV20190624.TagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.TagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.TagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetServiceQuotasV20190624TagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=ServiceQuotasV20190624.TagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetServiceQuotasV20190624TagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ServiceQuotasV20190624.TagResource']['post']>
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
                (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.TagResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.TagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetServiceQuotasV20190624TagResourceMutationOptions<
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

export function getPostXAmzTargetServiceQuotasV20190624UntagResourceMutationKey() {
  return [
    '#X-Amz-Target=ServiceQuotasV20190624.UntagResource',
    '/#X-Amz-Target=ServiceQuotasV20190624.UntagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetServiceQuotasV20190624UntagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ServiceQuotasV20190624.UntagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=ServiceQuotasV20190624.UntagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.UntagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.UntagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetServiceQuotasV20190624UntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ServiceQuotasV20190624.UntagResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetServiceQuotasV20190624UntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ServiceQuotasV20190624.UntagResource']['post']>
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
                (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.UntagResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ServiceQuotasV20190624.UntagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetServiceQuotasV20190624UntagResourceMutationOptions<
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
