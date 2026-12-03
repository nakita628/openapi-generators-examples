import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getXAmzTargetMarketplaceCommerceAnalytics20150701GenerateDataSetKey() {
  return ['#X-Amz-Target=MarketplaceCommerceAnalytics20150701.GenerateDataSet'] as const
}

export function getXAmzTargetMarketplaceCommerceAnalytics20150701StartSupportDataExportKey() {
  return ['#X-Amz-Target=MarketplaceCommerceAnalytics20150701.StartSupportDataExport'] as const
}

export function getPostXAmzTargetMarketplaceCommerceAnalytics20150701GenerateDataSetMutationKey() {
  return [
    '#X-Amz-Target=MarketplaceCommerceAnalytics20150701.GenerateDataSet',
    '/#X-Amz-Target=MarketplaceCommerceAnalytics20150701.GenerateDataSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetMarketplaceCommerceAnalytics20150701GenerateDataSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MarketplaceCommerceAnalytics20150701.GenerateDataSet']['post']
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
          (typeof client)['#X-Amz-Target=MarketplaceCommerceAnalytics20150701.GenerateDataSet']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MarketplaceCommerceAnalytics20150701.GenerateDataSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MarketplaceCommerceAnalytics20150701.GenerateDataSet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetMarketplaceCommerceAnalytics20150701GenerateDataSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=MarketplaceCommerceAnalytics20150701.GenerateDataSet'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostXAmzTargetMarketplaceCommerceAnalytics20150701GenerateDataSet<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MarketplaceCommerceAnalytics20150701.GenerateDataSet']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=MarketplaceCommerceAnalytics20150701.GenerateDataSet']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MarketplaceCommerceAnalytics20150701.GenerateDataSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MarketplaceCommerceAnalytics20150701.GenerateDataSet']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostXAmzTargetMarketplaceCommerceAnalytics20150701GenerateDataSetMutationOptions<
      TError,
      TOnMutateResult
    >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostXAmzTargetMarketplaceCommerceAnalytics20150701StartSupportDataExportMutationKey() {
  return [
    '#X-Amz-Target=MarketplaceCommerceAnalytics20150701.StartSupportDataExport',
    '/#X-Amz-Target=MarketplaceCommerceAnalytics20150701.StartSupportDataExport',
    'POST',
  ] as const
}

export function getPostXAmzTargetMarketplaceCommerceAnalytics20150701StartSupportDataExportMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MarketplaceCommerceAnalytics20150701.StartSupportDataExport']['post']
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
          (typeof client)['#X-Amz-Target=MarketplaceCommerceAnalytics20150701.StartSupportDataExport']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MarketplaceCommerceAnalytics20150701.StartSupportDataExport']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MarketplaceCommerceAnalytics20150701.StartSupportDataExport']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetMarketplaceCommerceAnalytics20150701StartSupportDataExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=MarketplaceCommerceAnalytics20150701.StartSupportDataExport'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostXAmzTargetMarketplaceCommerceAnalytics20150701StartSupportDataExport<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MarketplaceCommerceAnalytics20150701.StartSupportDataExport']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=MarketplaceCommerceAnalytics20150701.StartSupportDataExport']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MarketplaceCommerceAnalytics20150701.StartSupportDataExport']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MarketplaceCommerceAnalytics20150701.StartSupportDataExport']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostXAmzTargetMarketplaceCommerceAnalytics20150701StartSupportDataExportMutationOptions<
      TError,
      TOnMutateResult
    >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
