import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostXAmzTargetAWSPriceListServiceDescribeServicesKey() {
  return [
    '#X-Amz-Target=AWSPriceListService.DescribeServices',
    '/#X-Amz-Target=AWSPriceListService.DescribeServices',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSPriceListServiceDescribeServices<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSPriceListService.DescribeServices']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSPriceListService.DescribeServices']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSPriceListService.DescribeServices']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSPriceListService.DescribeServices']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSPriceListServiceDescribeServicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSPriceListService.DescribeServices']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSPriceListService.DescribeServices']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSPriceListService.DescribeServices']['post']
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
              (typeof client)['#X-Amz-Target=AWSPriceListService.DescribeServices']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSPriceListService.DescribeServices']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSPriceListService.DescribeServices'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSPriceListServiceGetAttributeValuesKey() {
  return [
    '#X-Amz-Target=AWSPriceListService.GetAttributeValues',
    '/#X-Amz-Target=AWSPriceListService.GetAttributeValues',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSPriceListServiceGetAttributeValues<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSPriceListService.GetAttributeValues']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSPriceListService.GetAttributeValues']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSPriceListService.GetAttributeValues']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSPriceListService.GetAttributeValues']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSPriceListServiceGetAttributeValuesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSPriceListService.GetAttributeValues']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSPriceListService.GetAttributeValues']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSPriceListService.GetAttributeValues']['post']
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
              (typeof client)['#X-Amz-Target=AWSPriceListService.GetAttributeValues']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSPriceListService.GetAttributeValues']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSPriceListService.GetAttributeValues'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSPriceListServiceGetPriceListFileUrlKey() {
  return [
    '#X-Amz-Target=AWSPriceListService.GetPriceListFileUrl',
    '/#X-Amz-Target=AWSPriceListService.GetPriceListFileUrl',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSPriceListServiceGetPriceListFileUrl<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSPriceListService.GetPriceListFileUrl']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSPriceListService.GetPriceListFileUrl']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSPriceListService.GetPriceListFileUrl']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSPriceListService.GetPriceListFileUrl']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSPriceListServiceGetPriceListFileUrlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSPriceListService.GetPriceListFileUrl']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSPriceListService.GetPriceListFileUrl']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSPriceListService.GetPriceListFileUrl']['post']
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
              (typeof client)['#X-Amz-Target=AWSPriceListService.GetPriceListFileUrl']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSPriceListService.GetPriceListFileUrl']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSPriceListService.GetPriceListFileUrl'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSPriceListServiceGetProductsKey() {
  return [
    '#X-Amz-Target=AWSPriceListService.GetProducts',
    '/#X-Amz-Target=AWSPriceListService.GetProducts',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSPriceListServiceGetProducts<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSPriceListService.GetProducts']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSPriceListService.GetProducts']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSPriceListService.GetProducts']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSPriceListService.GetProducts']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSPriceListServiceGetProductsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSPriceListService.GetProducts']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSPriceListService.GetProducts']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSPriceListService.GetProducts']['post']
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
              (typeof client)['#X-Amz-Target=AWSPriceListService.GetProducts']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSPriceListService.GetProducts']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSPriceListService.GetProducts'].post(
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

export function getPostXAmzTargetAWSPriceListServiceListPriceListsKey() {
  return [
    '#X-Amz-Target=AWSPriceListService.ListPriceLists',
    '/#X-Amz-Target=AWSPriceListService.ListPriceLists',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSPriceListServiceListPriceLists<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSPriceListService.ListPriceLists']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSPriceListService.ListPriceLists']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSPriceListService.ListPriceLists']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSPriceListService.ListPriceLists']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSPriceListServiceListPriceListsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSPriceListService.ListPriceLists']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSPriceListService.ListPriceLists']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSPriceListService.ListPriceLists']['post']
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
              (typeof client)['#X-Amz-Target=AWSPriceListService.ListPriceLists']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSPriceListService.ListPriceLists']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSPriceListService.ListPriceLists'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
