import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getDealSplitsKey() {
  return ['deal-splits'] as const
}

export function getPostDealSplits202609BatchReadKey() {
  return ['deal-splits', '/deal-splits/2026-09/batch/read', 'POST'] as const
}

export function usePostDealSplits202609BatchRead<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['deal-splits']['2026-09']['batch']['read']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['deal-splits']['2026-09']['batch']['read']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['deal-splits']['2026-09']['batch']['read']['post']>[0]
      options?: Parameters<(typeof client)['deal-splits']['2026-09']['batch']['read']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDealSplits202609BatchReadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['deal-splits']['2026-09']['batch']['read']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['deal-splits']['2026-09']['batch']['read']['post']>[0]
        options?: Parameters<(typeof client)['deal-splits']['2026-09']['batch']['read']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['deal-splits']['2026-09']['batch']['read']['post']>[0]
            options?: Parameters<
              (typeof client)['deal-splits']['2026-09']['batch']['read']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['deal-splits']['2026-09'].batch.read.post(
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

export function getPostDealSplits202609BatchUpsertKey() {
  return ['deal-splits', '/deal-splits/2026-09/batch/upsert', 'POST'] as const
}

export function usePostDealSplits202609BatchUpsert<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['deal-splits']['2026-09']['batch']['upsert']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['deal-splits']['2026-09']['batch']['upsert']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['deal-splits']['2026-09']['batch']['upsert']['post']>[0]
      options?: Parameters<(typeof client)['deal-splits']['2026-09']['batch']['upsert']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDealSplits202609BatchUpsertKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['deal-splits']['2026-09']['batch']['upsert']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['deal-splits']['2026-09']['batch']['upsert']['post']>[0]
        options?: Parameters<
          (typeof client)['deal-splits']['2026-09']['batch']['upsert']['post']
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
              (typeof client)['deal-splits']['2026-09']['batch']['upsert']['post']
            >[0]
            options?: Parameters<
              (typeof client)['deal-splits']['2026-09']['batch']['upsert']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['deal-splits']['2026-09'].batch.upsert.post(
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
