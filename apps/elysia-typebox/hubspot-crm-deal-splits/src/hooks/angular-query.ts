import { injectMutation, mutationOptions } from '@tanstack/angular-query'
import type { CreateMutationOptions } from '@tanstack/angular-query'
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

export function injectPostDealSplits202609BatchRead<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['deal-splits']['2026-09']['batch']['read']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDealSplits202609BatchReadMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostDealSplits202609BatchUpsert<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['deal-splits']['2026-09']['batch']['upsert']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['deal-splits']['2026-09']['batch']['upsert']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['deal-splits']['2026-09']['batch']['upsert']['post']>[0]
          options?: Parameters<
            (typeof client)['deal-splits']['2026-09']['batch']['upsert']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDealSplits202609BatchUpsertMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
