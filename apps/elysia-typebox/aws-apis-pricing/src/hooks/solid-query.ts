import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getXAmzTargetAWSPriceListServiceDescribeServicesKey() {
  return ['#X-Amz-Target=AWSPriceListService.DescribeServices'] as const
}

export function getXAmzTargetAWSPriceListServiceGetAttributeValuesKey() {
  return ['#X-Amz-Target=AWSPriceListService.GetAttributeValues'] as const
}

export function getXAmzTargetAWSPriceListServiceGetPriceListFileUrlKey() {
  return ['#X-Amz-Target=AWSPriceListService.GetPriceListFileUrl'] as const
}

export function getXAmzTargetAWSPriceListServiceGetProductsKey() {
  return ['#X-Amz-Target=AWSPriceListService.GetProducts'] as const
}

export function getXAmzTargetAWSPriceListServiceListPriceListsKey() {
  return ['#X-Amz-Target=AWSPriceListService.ListPriceLists'] as const
}

export function getPostXAmzTargetAWSPriceListServiceDescribeServicesMutationKey() {
  return [
    '#X-Amz-Target=AWSPriceListService.DescribeServices',
    '/#X-Amz-Target=AWSPriceListService.DescribeServices',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSPriceListServiceDescribeServicesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSPriceListService.DescribeServices']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSPriceListService.DescribeServices']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSPriceListService.DescribeServices']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSPriceListService.DescribeServices']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSPriceListServiceDescribeServicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSPriceListService.DescribeServices'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSPriceListServiceDescribeServices<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSPriceListService.DescribeServices']['post']>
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
                (typeof client)['#X-Amz-Target=AWSPriceListService.DescribeServices']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSPriceListService.DescribeServices']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSPriceListService.DescribeServices']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSPriceListServiceDescribeServicesMutationOptions<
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

export function getPostXAmzTargetAWSPriceListServiceGetAttributeValuesMutationKey() {
  return [
    '#X-Amz-Target=AWSPriceListService.GetAttributeValues',
    '/#X-Amz-Target=AWSPriceListService.GetAttributeValues',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSPriceListServiceGetAttributeValuesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSPriceListService.GetAttributeValues']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSPriceListService.GetAttributeValues']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSPriceListService.GetAttributeValues']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSPriceListService.GetAttributeValues']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSPriceListServiceGetAttributeValuesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSPriceListService.GetAttributeValues'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSPriceListServiceGetAttributeValues<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSPriceListService.GetAttributeValues']['post']>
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
                (typeof client)['#X-Amz-Target=AWSPriceListService.GetAttributeValues']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSPriceListService.GetAttributeValues']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSPriceListService.GetAttributeValues']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSPriceListServiceGetAttributeValuesMutationOptions<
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

export function getPostXAmzTargetAWSPriceListServiceGetPriceListFileUrlMutationKey() {
  return [
    '#X-Amz-Target=AWSPriceListService.GetPriceListFileUrl',
    '/#X-Amz-Target=AWSPriceListService.GetPriceListFileUrl',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSPriceListServiceGetPriceListFileUrlMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSPriceListService.GetPriceListFileUrl']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSPriceListService.GetPriceListFileUrl']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSPriceListService.GetPriceListFileUrl']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSPriceListService.GetPriceListFileUrl']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSPriceListServiceGetPriceListFileUrlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSPriceListService.GetPriceListFileUrl'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSPriceListServiceGetPriceListFileUrl<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSPriceListService.GetPriceListFileUrl']['post']>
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
                (typeof client)['#X-Amz-Target=AWSPriceListService.GetPriceListFileUrl']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSPriceListService.GetPriceListFileUrl']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSPriceListService.GetPriceListFileUrl']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSPriceListServiceGetPriceListFileUrlMutationOptions<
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

export function getPostXAmzTargetAWSPriceListServiceGetProductsMutationKey() {
  return [
    '#X-Amz-Target=AWSPriceListService.GetProducts',
    '/#X-Amz-Target=AWSPriceListService.GetProducts',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSPriceListServiceGetProductsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSPriceListService.GetProducts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSPriceListService.GetProducts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSPriceListService.GetProducts']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSPriceListService.GetProducts']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSPriceListServiceGetProductsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSPriceListService.GetProducts'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSPriceListServiceGetProducts<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSPriceListService.GetProducts']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSPriceListService.GetProducts']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSPriceListService.GetProducts']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSPriceListService.GetProducts']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSPriceListServiceGetProductsMutationOptions<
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

export function getPostXAmzTargetAWSPriceListServiceListPriceListsMutationKey() {
  return [
    '#X-Amz-Target=AWSPriceListService.ListPriceLists',
    '/#X-Amz-Target=AWSPriceListService.ListPriceLists',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSPriceListServiceListPriceListsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSPriceListService.ListPriceLists']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSPriceListService.ListPriceLists']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSPriceListService.ListPriceLists']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSPriceListService.ListPriceLists']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSPriceListServiceListPriceListsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSPriceListService.ListPriceLists'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSPriceListServiceListPriceLists<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSPriceListService.ListPriceLists']['post']>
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
                (typeof client)['#X-Amz-Target=AWSPriceListService.ListPriceLists']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSPriceListService.ListPriceLists']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSPriceListService.ListPriceLists']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSPriceListServiceListPriceListsMutationOptions<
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
