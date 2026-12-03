import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getDealSplitsKey() {
  return ['deal-splits'] as const
}

export function getPostDealSplits202609BatchReadMutationKey() {
  return ['deal-splits', '/deal-splits/2026-09/batch/read', 'POST'] as const
}

export function getPostDealSplits202609BatchReadMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['deal-splits']['2026-09']['batch']['read']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['deal-splits']['2026-09']['batch']['read']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['deal-splits']['2026-09']['batch']['read']['post']>[0]
      options?: Parameters<(typeof client)['deal-splits']['2026-09']['batch']['read']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDealSplits202609BatchReadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['deal-splits']['2026-09'].batch.read.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDealSplits202609BatchRead<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['deal-splits']['2026-09']['batch']['read']['post']>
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
            Awaited<ReturnType<(typeof client)['deal-splits']['2026-09']['batch']['read']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['deal-splits']['2026-09']['batch']['read']['post']>[0]
            options?: Parameters<
              (typeof client)['deal-splits']['2026-09']['batch']['read']['post']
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
  const mutationDefaults = getPostDealSplits202609BatchReadMutationOptions<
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

export function getPostDealSplits202609BatchUpsertMutationKey() {
  return ['deal-splits', '/deal-splits/2026-09/batch/upsert', 'POST'] as const
}

export function getPostDealSplits202609BatchUpsertMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['deal-splits']['2026-09']['batch']['upsert']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['deal-splits']['2026-09']['batch']['upsert']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['deal-splits']['2026-09']['batch']['upsert']['post']>[0]
      options?: Parameters<(typeof client)['deal-splits']['2026-09']['batch']['upsert']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDealSplits202609BatchUpsertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['deal-splits']['2026-09'].batch.upsert.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostDealSplits202609BatchUpsert<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['deal-splits']['2026-09']['batch']['upsert']['post']>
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
              ReturnType<(typeof client)['deal-splits']['2026-09']['batch']['upsert']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['deal-splits']['2026-09']['batch']['upsert']['post']
            >[0]
            options?: Parameters<
              (typeof client)['deal-splits']['2026-09']['batch']['upsert']['post']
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
  const mutationDefaults = getPostDealSplits202609BatchUpsertMutationOptions<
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
