import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getCmsKey() {
  return ['cms'] as const
}

export function getGetCmsPages202609LandingPagesKey(
  options?: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/pages/2026-09/landing-pages', keyArgs] as const
}

export function useGetCmsPages202609LandingPages<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsPages202609LandingPagesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.cms.pages['2026-09']['landing-pages'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCmsPages202609LandingPages<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsPages202609LandingPagesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.cms.pages['2026-09']['landing-pages'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCmsPages202609LandingPagesKey() {
  return ['cms', '/cms/pages/2026-09/landing-pages', 'POST'] as const
}

export function usePostCmsPages202609LandingPages<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']['post']>[0]
      options?: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsPages202609LandingPagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']['post']>[0]
        options?: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']['post']>[0]
            options?: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.pages['2026-09']['landing-pages'].post(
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

export function getPostCmsPages202609LandingPagesAbTestCreateVariationKey() {
  return ['cms', '/cms/pages/2026-09/landing-pages/ab-test/create-variation', 'POST'] as const
}

export function usePostCmsPages202609LandingPagesAbTestCreateVariation<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.pages)['2026-09']['landing-pages']['ab-test']['create-variation']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.cms.pages)['2026-09']['landing-pages']['ab-test']['create-variation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['ab-test']['create-variation']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['ab-test']['create-variation']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsPages202609LandingPagesAbTestCreateVariationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.cms.pages)['2026-09']['landing-pages']['ab-test']['create-variation']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.cms.pages)['2026-09']['landing-pages']['ab-test']['create-variation']['post']
        >[0]
        options?: Parameters<
          (typeof client.cms.pages)['2026-09']['landing-pages']['ab-test']['create-variation']['post']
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
              (typeof client.cms.pages)['2026-09']['landing-pages']['ab-test']['create-variation']['post']
            >[0]
            options?: Parameters<
              (typeof client.cms.pages)['2026-09']['landing-pages']['ab-test']['create-variation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.pages['2026-09']['landing-pages']['ab-test'][
          'create-variation'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCmsPages202609LandingPagesAbTestEndKey() {
  return ['cms', '/cms/pages/2026-09/landing-pages/ab-test/end', 'POST'] as const
}

export function usePostCmsPages202609LandingPagesAbTestEnd<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['ab-test']['end']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['ab-test']['end']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['ab-test']['end']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['ab-test']['end']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsPages202609LandingPagesAbTestEndKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.cms.pages)['2026-09']['landing-pages']['ab-test']['end']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.cms.pages)['2026-09']['landing-pages']['ab-test']['end']['post']
        >[0]
        options?: Parameters<
          (typeof client.cms.pages)['2026-09']['landing-pages']['ab-test']['end']['post']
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
              (typeof client.cms.pages)['2026-09']['landing-pages']['ab-test']['end']['post']
            >[0]
            options?: Parameters<
              (typeof client.cms.pages)['2026-09']['landing-pages']['ab-test']['end']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.pages['2026-09']['landing-pages'][
          'ab-test'
        ].end.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCmsPages202609LandingPagesAbTestRerunKey() {
  return ['cms', '/cms/pages/2026-09/landing-pages/ab-test/rerun', 'POST'] as const
}

export function usePostCmsPages202609LandingPagesAbTestRerun<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['ab-test']['rerun']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.cms.pages)['2026-09']['landing-pages']['ab-test']['rerun']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['ab-test']['rerun']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['ab-test']['rerun']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsPages202609LandingPagesAbTestRerunKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.cms.pages)['2026-09']['landing-pages']['ab-test']['rerun']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.cms.pages)['2026-09']['landing-pages']['ab-test']['rerun']['post']
        >[0]
        options?: Parameters<
          (typeof client.cms.pages)['2026-09']['landing-pages']['ab-test']['rerun']['post']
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
              (typeof client.cms.pages)['2026-09']['landing-pages']['ab-test']['rerun']['post']
            >[0]
            options?: Parameters<
              (typeof client.cms.pages)['2026-09']['landing-pages']['ab-test']['rerun']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.pages['2026-09']['landing-pages'][
          'ab-test'
        ].rerun.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCmsPages202609LandingPagesBatchArchiveKey() {
  return ['cms', '/cms/pages/2026-09/landing-pages/batch/archive', 'POST'] as const
}

export function usePostCmsPages202609LandingPagesBatchArchive<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['batch']['archive']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.cms.pages)['2026-09']['landing-pages']['batch']['archive']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['batch']['archive']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['batch']['archive']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsPages202609LandingPagesBatchArchiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.cms.pages)['2026-09']['landing-pages']['batch']['archive']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.cms.pages)['2026-09']['landing-pages']['batch']['archive']['post']
        >[0]
        options?: Parameters<
          (typeof client.cms.pages)['2026-09']['landing-pages']['batch']['archive']['post']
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
              (typeof client.cms.pages)['2026-09']['landing-pages']['batch']['archive']['post']
            >[0]
            options?: Parameters<
              (typeof client.cms.pages)['2026-09']['landing-pages']['batch']['archive']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.pages['2026-09'][
          'landing-pages'
        ].batch.archive.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCmsPages202609LandingPagesBatchCreateKey() {
  return ['cms', '/cms/pages/2026-09/landing-pages/batch/create', 'POST'] as const
}

export function usePostCmsPages202609LandingPagesBatchCreate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['batch']['create']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['batch']['create']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['batch']['create']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['batch']['create']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsPages202609LandingPagesBatchCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.cms.pages)['2026-09']['landing-pages']['batch']['create']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.cms.pages)['2026-09']['landing-pages']['batch']['create']['post']
        >[0]
        options?: Parameters<
          (typeof client.cms.pages)['2026-09']['landing-pages']['batch']['create']['post']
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
              (typeof client.cms.pages)['2026-09']['landing-pages']['batch']['create']['post']
            >[0]
            options?: Parameters<
              (typeof client.cms.pages)['2026-09']['landing-pages']['batch']['create']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.pages['2026-09'][
          'landing-pages'
        ].batch.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCmsPages202609LandingPagesBatchReadKey() {
  return ['cms', '/cms/pages/2026-09/landing-pages/batch/read', 'POST'] as const
}

export function usePostCmsPages202609LandingPagesBatchRead<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['batch']['read']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['batch']['read']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['batch']['read']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['batch']['read']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsPages202609LandingPagesBatchReadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['batch']['read']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.cms.pages)['2026-09']['landing-pages']['batch']['read']['post']
        >[0]
        options?: Parameters<
          (typeof client.cms.pages)['2026-09']['landing-pages']['batch']['read']['post']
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
              (typeof client.cms.pages)['2026-09']['landing-pages']['batch']['read']['post']
            >[0]
            options?: Parameters<
              (typeof client.cms.pages)['2026-09']['landing-pages']['batch']['read']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.pages['2026-09']['landing-pages'].batch.read.post(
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

export function getPostCmsPages202609LandingPagesBatchUpdateKey() {
  return ['cms', '/cms/pages/2026-09/landing-pages/batch/update', 'POST'] as const
}

export function usePostCmsPages202609LandingPagesBatchUpdate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['batch']['update']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['batch']['update']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['batch']['update']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['batch']['update']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsPages202609LandingPagesBatchUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.cms.pages)['2026-09']['landing-pages']['batch']['update']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.cms.pages)['2026-09']['landing-pages']['batch']['update']['post']
        >[0]
        options?: Parameters<
          (typeof client.cms.pages)['2026-09']['landing-pages']['batch']['update']['post']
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
              (typeof client.cms.pages)['2026-09']['landing-pages']['batch']['update']['post']
            >[0]
            options?: Parameters<
              (typeof client.cms.pages)['2026-09']['landing-pages']['batch']['update']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.pages['2026-09'][
          'landing-pages'
        ].batch.update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCmsPages202609LandingPagesCloneKey() {
  return ['cms', '/cms/pages/2026-09/landing-pages/clone', 'POST'] as const
}

export function usePostCmsPages202609LandingPagesClone<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['clone']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['clone']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']['clone']['post']>[0]
      options?: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['clone']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsPages202609LandingPagesCloneKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['clone']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']['clone']['post']>[0]
        options?: Parameters<
          (typeof client.cms.pages)['2026-09']['landing-pages']['clone']['post']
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
              (typeof client.cms.pages)['2026-09']['landing-pages']['clone']['post']
            >[0]
            options?: Parameters<
              (typeof client.cms.pages)['2026-09']['landing-pages']['clone']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.pages['2026-09']['landing-pages'].clone.post(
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

export function getGetCmsPages202609LandingPagesFoldersKey(
  options?: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/pages/2026-09/landing-pages/folders', keyArgs] as const
}

export function useGetCmsPages202609LandingPagesFolders<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsPages202609LandingPagesFoldersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.cms.pages['2026-09']['landing-pages'].folders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCmsPages202609LandingPagesFolders<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsPages202609LandingPagesFoldersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.cms.pages['2026-09']['landing-pages'].folders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCmsPages202609LandingPagesFoldersKey() {
  return ['cms', '/cms/pages/2026-09/landing-pages/folders', 'POST'] as const
}

export function usePostCmsPages202609LandingPagesFolders<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']['post']>[0]
      options?: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsPages202609LandingPagesFoldersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['post']
        >[0]
        options?: Parameters<
          (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['post']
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
              (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['post']
            >[0]
            options?: Parameters<
              (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.pages['2026-09']['landing-pages'].folders.post(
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

export function getPostCmsPages202609LandingPagesFoldersBatchArchiveKey() {
  return ['cms', '/cms/pages/2026-09/landing-pages/folders/batch/archive', 'POST'] as const
}

export function usePostCmsPages202609LandingPagesFoldersBatchArchive<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['archive']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['archive']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['archive']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['archive']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsPages202609LandingPagesFoldersBatchArchiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['archive']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['archive']['post']
        >[0]
        options?: Parameters<
          (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['archive']['post']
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
              (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['archive']['post']
            >[0]
            options?: Parameters<
              (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['archive']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.pages['2026-09'][
          'landing-pages'
        ].folders.batch.archive.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCmsPages202609LandingPagesFoldersBatchCreateKey() {
  return ['cms', '/cms/pages/2026-09/landing-pages/folders/batch/create', 'POST'] as const
}

export function usePostCmsPages202609LandingPagesFoldersBatchCreate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['create']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['create']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['create']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['create']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsPages202609LandingPagesFoldersBatchCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['create']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['create']['post']
        >[0]
        options?: Parameters<
          (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['create']['post']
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
              (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['create']['post']
            >[0]
            options?: Parameters<
              (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['create']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.pages['2026-09'][
          'landing-pages'
        ].folders.batch.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCmsPages202609LandingPagesFoldersBatchReadKey() {
  return ['cms', '/cms/pages/2026-09/landing-pages/folders/batch/read', 'POST'] as const
}

export function usePostCmsPages202609LandingPagesFoldersBatchRead<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['read']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['read']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['read']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['read']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsPages202609LandingPagesFoldersBatchReadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['read']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['read']['post']
        >[0]
        options?: Parameters<
          (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['read']['post']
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
              (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['read']['post']
            >[0]
            options?: Parameters<
              (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['read']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.pages['2026-09'][
          'landing-pages'
        ].folders.batch.read.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCmsPages202609LandingPagesFoldersBatchUpdateKey() {
  return ['cms', '/cms/pages/2026-09/landing-pages/folders/batch/update', 'POST'] as const
}

export function usePostCmsPages202609LandingPagesFoldersBatchUpdate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['update']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['update']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['update']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['update']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsPages202609LandingPagesFoldersBatchUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['update']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['update']['post']
        >[0]
        options?: Parameters<
          (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['update']['post']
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
              (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['update']['post']
            >[0]
            options?: Parameters<
              (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['update']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.pages['2026-09'][
          'landing-pages'
        ].folders.batch.update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCmsPages202609LandingPagesFoldersObjectIdKey(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>[0],
  options?: Parameters<
    ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/pages/2026-09/landing-pages/folders/{objectId}', params, keyArgs] as const
}

export function useGetCmsPages202609LandingPagesFoldersObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsPages202609LandingPagesFoldersObjectIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms.pages['2026-09']['landing-pages']
          .folders(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCmsPages202609LandingPagesFoldersObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsPages202609LandingPagesFoldersObjectIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms.pages['2026-09']['landing-pages']
          .folders(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteCmsPages202609LandingPagesFoldersObjectIdKey() {
  return ['cms', '/cms/pages/2026-09/landing-pages/folders/{objectId}', 'DELETE'] as const
}

export function useDeleteCmsPages202609LandingPagesFoldersObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCmsPages202609LandingPagesFoldersObjectIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['delete']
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
            body?: Parameters<
              ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.pages['2026-09']['landing-pages']
          .folders(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchCmsPages202609LandingPagesFoldersObjectIdKey() {
  return ['cms', '/cms/pages/2026-09/landing-pages/folders/{objectId}', 'PATCH'] as const
}

export function usePatchCmsPages202609LandingPagesFoldersObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCmsPages202609LandingPagesFoldersObjectIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['patch']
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
              ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.pages['2026-09']['landing-pages']
          .folders(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCmsPages202609LandingPagesFoldersObjectIdRevisionsKey(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>[0],
  options?: Parameters<
    ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['revisions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'cms',
    '/cms/pages/2026-09/landing-pages/folders/{objectId}/revisions',
    params,
    keyArgs,
  ] as const
}

export function useGetCmsPages202609LandingPagesFoldersObjectIdRevisions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.cms.pages)['2026-09']['landing-pages']['folders']
        >['revisions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.cms.pages)['2026-09']['landing-pages']['folders']
            >['revisions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.cms.pages)['2026-09']['landing-pages']['folders']
      >['revisions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsPages202609LandingPagesFoldersObjectIdRevisionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.cms.pages)['2026-09']['landing-pages']['folders']
            >['revisions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms.pages['2026-09']['landing-pages']
          .folders(params)
          .revisions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCmsPages202609LandingPagesFoldersObjectIdRevisions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.cms.pages)['2026-09']['landing-pages']['folders']
        >['revisions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.cms.pages)['2026-09']['landing-pages']['folders']
            >['revisions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.cms.pages)['2026-09']['landing-pages']['folders']
      >['revisions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsPages202609LandingPagesFoldersObjectIdRevisionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.cms.pages)['2026-09']['landing-pages']['folders']
            >['revisions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms.pages['2026-09']['landing-pages']
          .folders(params)
          .revisions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCmsPages202609LandingPagesFoldersObjectIdRevisionsRevisionIdKey(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>[0],
  params2: Parameters<
    ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['revisions']
  >[0],
) {
  return [
    'cms',
    '/cms/pages/2026-09/landing-pages/folders/{objectId}/revisions/{revisionId}',
    params,
    params2,
  ] as const
}

export function useGetCmsPages202609LandingPagesFoldersObjectIdRevisionsRevisionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['revisions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>[0],
  params2: Parameters<
    ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['revisions']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.cms.pages)['2026-09']['landing-pages']['folders']
              >['revisions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['revisions']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsPages202609LandingPagesFoldersObjectIdRevisionsRevisionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.cms.pages)['2026-09']['landing-pages']['folders']
              >['revisions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms.pages['2026-09']['landing-pages']
          .folders(params)
          .revisions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCmsPages202609LandingPagesFoldersObjectIdRevisionsRevisionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['revisions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>[0],
  params2: Parameters<
    ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['revisions']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.cms.pages)['2026-09']['landing-pages']['folders']
              >['revisions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['revisions']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsPages202609LandingPagesFoldersObjectIdRevisionsRevisionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.cms.pages)['2026-09']['landing-pages']['folders']
              >['revisions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms.pages['2026-09']['landing-pages']
          .folders(params)
          .revisions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCmsPages202609LandingPagesFoldersObjectIdRevisionsRevisionIdRestoreKey() {
  return [
    'cms',
    '/cms/pages/2026-09/landing-pages/folders/{objectId}/revisions/{revisionId}/restore',
    'POST',
  ] as const
}

export function usePostCmsPages202609LandingPagesFoldersObjectIdRevisionsRevisionIdRestore<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['revisions']
        >['restore']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>[0],
  params2: Parameters<
    ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['revisions']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.cms.pages)['2026-09']['landing-pages']['folders']
              >['revisions']
            >['restore']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.cms.pages)['2026-09']['landing-pages']['folders']
            >['revisions']
          >['restore']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.cms.pages)['2026-09']['landing-pages']['folders']
            >['revisions']
          >['restore']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostCmsPages202609LandingPagesFoldersObjectIdRevisionsRevisionIdRestoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.cms.pages)['2026-09']['landing-pages']['folders']
              >['revisions']
            >['restore']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.cms.pages)['2026-09']['landing-pages']['folders']
            >['revisions']
          >['restore']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.cms.pages)['2026-09']['landing-pages']['folders']
            >['revisions']
          >['restore']['post']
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
            body?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.cms.pages)['2026-09']['landing-pages']['folders']
                >['revisions']
              >['restore']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.cms.pages)['2026-09']['landing-pages']['folders']
                >['revisions']
              >['restore']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.pages['2026-09']['landing-pages']
          .folders(params)
          .revisions(params2)
          .restore.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCmsPages202609LandingPagesMultiLanguageAttachToLangGroupKey() {
  return [
    'cms',
    '/cms/pages/2026-09/landing-pages/multi-language/attach-to-lang-group',
    'POST',
  ] as const
}

export function usePostCmsPages202609LandingPagesMultiLanguageAttachToLangGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['attach-to-lang-group']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['attach-to-lang-group']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['attach-to-lang-group']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['attach-to-lang-group']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsPages202609LandingPagesMultiLanguageAttachToLangGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['attach-to-lang-group']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['attach-to-lang-group']['post']
        >[0]
        options?: Parameters<
          (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['attach-to-lang-group']['post']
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
              (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['attach-to-lang-group']['post']
            >[0]
            options?: Parameters<
              (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['attach-to-lang-group']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.pages['2026-09']['landing-pages'][
          'multi-language'
        ]['attach-to-lang-group'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCmsPages202609LandingPagesMultiLanguageCreateLanguageVariationKey() {
  return [
    'cms',
    '/cms/pages/2026-09/landing-pages/multi-language/create-language-variation',
    'POST',
  ] as const
}

export function usePostCmsPages202609LandingPagesMultiLanguageCreateLanguageVariation<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['create-language-variation']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['create-language-variation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['create-language-variation']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['create-language-variation']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostCmsPages202609LandingPagesMultiLanguageCreateLanguageVariationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['create-language-variation']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['create-language-variation']['post']
        >[0]
        options?: Parameters<
          (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['create-language-variation']['post']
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
              (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['create-language-variation']['post']
            >[0]
            options?: Parameters<
              (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['create-language-variation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.pages['2026-09']['landing-pages'][
          'multi-language'
        ]['create-language-variation'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCmsPages202609LandingPagesMultiLanguageDetachFromLangGroupKey() {
  return [
    'cms',
    '/cms/pages/2026-09/landing-pages/multi-language/detach-from-lang-group',
    'POST',
  ] as const
}

export function usePostCmsPages202609LandingPagesMultiLanguageDetachFromLangGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['detach-from-lang-group']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['detach-from-lang-group']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['detach-from-lang-group']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['detach-from-lang-group']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsPages202609LandingPagesMultiLanguageDetachFromLangGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['detach-from-lang-group']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['detach-from-lang-group']['post']
        >[0]
        options?: Parameters<
          (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['detach-from-lang-group']['post']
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
              (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['detach-from-lang-group']['post']
            >[0]
            options?: Parameters<
              (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['detach-from-lang-group']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.pages['2026-09']['landing-pages'][
          'multi-language'
        ]['detach-from-lang-group'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutCmsPages202609LandingPagesMultiLanguageSetNewLangPrimaryKey() {
  return [
    'cms',
    '/cms/pages/2026-09/landing-pages/multi-language/set-new-lang-primary',
    'PUT',
  ] as const
}

export function usePutCmsPages202609LandingPagesMultiLanguageSetNewLangPrimary<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['set-new-lang-primary']['put']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['set-new-lang-primary']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['set-new-lang-primary']['put']
      >[0]
      options?: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['set-new-lang-primary']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCmsPages202609LandingPagesMultiLanguageSetNewLangPrimaryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['set-new-lang-primary']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['set-new-lang-primary']['put']
        >[0]
        options?: Parameters<
          (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['set-new-lang-primary']['put']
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
              (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['set-new-lang-primary']['put']
            >[0]
            options?: Parameters<
              (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['set-new-lang-primary']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.pages['2026-09']['landing-pages'][
          'multi-language'
        ]['set-new-lang-primary'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCmsPages202609LandingPagesMultiLanguageUpdateLanguagesKey() {
  return [
    'cms',
    '/cms/pages/2026-09/landing-pages/multi-language/update-languages',
    'POST',
  ] as const
}

export function usePostCmsPages202609LandingPagesMultiLanguageUpdateLanguages<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['update-languages']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['update-languages']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['update-languages']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['update-languages']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsPages202609LandingPagesMultiLanguageUpdateLanguagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['update-languages']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['update-languages']['post']
        >[0]
        options?: Parameters<
          (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['update-languages']['post']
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
              (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['update-languages']['post']
            >[0]
            options?: Parameters<
              (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['update-languages']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.pages['2026-09']['landing-pages'][
          'multi-language'
        ]['update-languages'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCmsPages202609LandingPagesScheduleKey() {
  return ['cms', '/cms/pages/2026-09/landing-pages/schedule', 'POST'] as const
}

export function usePostCmsPages202609LandingPagesSchedule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['schedule']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['schedule']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']['schedule']['post']>[0]
      options?: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['schedule']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsPages202609LandingPagesScheduleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['schedule']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.cms.pages)['2026-09']['landing-pages']['schedule']['post']
        >[0]
        options?: Parameters<
          (typeof client.cms.pages)['2026-09']['landing-pages']['schedule']['post']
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
              (typeof client.cms.pages)['2026-09']['landing-pages']['schedule']['post']
            >[0]
            options?: Parameters<
              (typeof client.cms.pages)['2026-09']['landing-pages']['schedule']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.pages['2026-09']['landing-pages'].schedule.post(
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

export function getGetCmsPages202609LandingPagesObjectIdKey(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']>[0],
  options?: Parameters<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/pages/2026-09/landing-pages/{objectId}', params, keyArgs] as const
}

export function useGetCmsPages202609LandingPagesObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsPages202609LandingPagesObjectIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms.pages['2026-09']
          ['landing-pages'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCmsPages202609LandingPagesObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsPages202609LandingPagesObjectIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms.pages['2026-09']
          ['landing-pages'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteCmsPages202609LandingPagesObjectIdKey() {
  return ['cms', '/cms/pages/2026-09/landing-pages/{objectId}', 'DELETE'] as const
}

export function useDeleteCmsPages202609LandingPagesObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCmsPages202609LandingPagesObjectIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['delete']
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
            body?: Parameters<
              ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.pages['2026-09']
          ['landing-pages'](params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchCmsPages202609LandingPagesObjectIdKey() {
  return ['cms', '/cms/pages/2026-09/landing-pages/{objectId}', 'PATCH'] as const
}

export function usePatchCmsPages202609LandingPagesObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCmsPages202609LandingPagesObjectIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['patch']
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
              ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.pages['2026-09']
          ['landing-pages'](params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCmsPages202609LandingPagesObjectIdDraftKey(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']>[0],
) {
  return ['cms', '/cms/pages/2026-09/landing-pages/{objectId}/draft', params] as const
}

export function useGetCmsPages202609LandingPagesObjectIdDraft<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['draft']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['draft']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['draft']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsPages202609LandingPagesObjectIdDraftKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['draft']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms.pages['2026-09']
          ['landing-pages'](params)
          .draft.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCmsPages202609LandingPagesObjectIdDraft<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['draft']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['draft']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['draft']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsPages202609LandingPagesObjectIdDraftKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['draft']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms.pages['2026-09']
          ['landing-pages'](params)
          .draft.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchCmsPages202609LandingPagesObjectIdDraftKey() {
  return ['cms', '/cms/pages/2026-09/landing-pages/{objectId}/draft', 'PATCH'] as const
}

export function usePatchCmsPages202609LandingPagesObjectIdDraft<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['draft']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['draft']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['draft']['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['draft']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCmsPages202609LandingPagesObjectIdDraftKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['draft']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['draft']['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['draft']['patch']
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
              ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['draft']['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['draft']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.pages['2026-09']
          ['landing-pages'](params)
          .draft.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCmsPages202609LandingPagesObjectIdDraftPushLiveKey() {
  return ['cms', '/cms/pages/2026-09/landing-pages/{objectId}/draft/push-live', 'POST'] as const
}

export function usePostCmsPages202609LandingPagesObjectIdDraftPushLive<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.cms.pages)['2026-09']['landing-pages']
        >['draft']['push-live']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.cms.pages)['2026-09']['landing-pages']
            >['draft']['push-live']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client.cms.pages)['2026-09']['landing-pages']
          >['draft']['push-live']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.cms.pages)['2026-09']['landing-pages']
          >['draft']['push-live']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsPages202609LandingPagesObjectIdDraftPushLiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.cms.pages)['2026-09']['landing-pages']
            >['draft']['push-live']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client.cms.pages)['2026-09']['landing-pages']
          >['draft']['push-live']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.cms.pages)['2026-09']['landing-pages']
          >['draft']['push-live']['post']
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
            body?: Parameters<
              ReturnType<
                (typeof client.cms.pages)['2026-09']['landing-pages']
              >['draft']['push-live']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.cms.pages)['2026-09']['landing-pages']
              >['draft']['push-live']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.pages['2026-09']
          ['landing-pages'](params)
          .draft['push-live'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCmsPages202609LandingPagesObjectIdDraftResetKey() {
  return ['cms', '/cms/pages/2026-09/landing-pages/{objectId}/draft/reset', 'POST'] as const
}

export function usePostCmsPages202609LandingPagesObjectIdDraftReset<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['draft']['reset']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.cms.pages)['2026-09']['landing-pages']
            >['draft']['reset']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client.cms.pages)['2026-09']['landing-pages']
          >['draft']['reset']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.cms.pages)['2026-09']['landing-pages']
          >['draft']['reset']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsPages202609LandingPagesObjectIdDraftResetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.cms.pages)['2026-09']['landing-pages']
            >['draft']['reset']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client.cms.pages)['2026-09']['landing-pages']
          >['draft']['reset']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.cms.pages)['2026-09']['landing-pages']
          >['draft']['reset']['post']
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
            body?: Parameters<
              ReturnType<
                (typeof client.cms.pages)['2026-09']['landing-pages']
              >['draft']['reset']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.cms.pages)['2026-09']['landing-pages']
              >['draft']['reset']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.pages['2026-09']
          ['landing-pages'](params)
          .draft.reset.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCmsPages202609LandingPagesObjectIdRevisionsKey(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']>[0],
  options?: Parameters<
    ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/pages/2026-09/landing-pages/{objectId}/revisions', params, keyArgs] as const
}

export function useGetCmsPages202609LandingPagesObjectIdRevisions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsPages202609LandingPagesObjectIdRevisionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms.pages['2026-09']
          ['landing-pages'](params)
          .revisions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCmsPages202609LandingPagesObjectIdRevisions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsPages202609LandingPagesObjectIdRevisionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms.pages['2026-09']
          ['landing-pages'](params)
          .revisions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCmsPages202609LandingPagesObjectIdRevisionsRevisionIdKey(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']>[0],
  params2: Parameters<
    ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
  >[0],
) {
  return [
    'cms',
    '/cms/pages/2026-09/landing-pages/{objectId}/revisions/{revisionId}',
    params,
    params2,
  ] as const
}

export function useGetCmsPages202609LandingPagesObjectIdRevisionsRevisionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']>[0],
  params2: Parameters<
    ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsPages202609LandingPagesObjectIdRevisionsRevisionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms.pages['2026-09']
          ['landing-pages'](params)
          .revisions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCmsPages202609LandingPagesObjectIdRevisionsRevisionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']>[0],
  params2: Parameters<
    ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsPages202609LandingPagesObjectIdRevisionsRevisionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms.pages['2026-09']
          ['landing-pages'](params)
          .revisions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCmsPages202609LandingPagesObjectIdRevisionsRevisionIdRestoreKey() {
  return [
    'cms',
    '/cms/pages/2026-09/landing-pages/{objectId}/revisions/{revisionId}/restore',
    'POST',
  ] as const
}

export function usePostCmsPages202609LandingPagesObjectIdRevisionsRevisionIdRestore<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
        >['restore']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']>[0],
  params2: Parameters<
    ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
            >['restore']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
          >['restore']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
          >['restore']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostCmsPages202609LandingPagesObjectIdRevisionsRevisionIdRestoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
            >['restore']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
          >['restore']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
          >['restore']['post']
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
            body?: Parameters<
              ReturnType<
                ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
              >['restore']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
              >['restore']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.pages['2026-09']
          ['landing-pages'](params)
          .revisions(params2)
          .restore.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCmsPages202609LandingPagesObjectIdRevisionsRevisionIdRestoreToDraftKey() {
  return [
    'cms',
    '/cms/pages/2026-09/landing-pages/{objectId}/revisions/{revisionId}/restore-to-draft',
    'POST',
  ] as const
}

export function usePostCmsPages202609LandingPagesObjectIdRevisionsRevisionIdRestoreToDraft<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
        >['restore-to-draft']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']>[0],
  params2: Parameters<
    ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
            >['restore-to-draft']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
          >['restore-to-draft']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
          >['restore-to-draft']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostCmsPages202609LandingPagesObjectIdRevisionsRevisionIdRestoreToDraftKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
            >['restore-to-draft']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
          >['restore-to-draft']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
          >['restore-to-draft']['post']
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
            body?: Parameters<
              ReturnType<
                ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
              >['restore-to-draft']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
              >['restore-to-draft']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.pages['2026-09']
          ['landing-pages'](params)
          .revisions(params2)
          ['restore-to-draft'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCmsPages202609SitePagesKey(
  options?: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/pages/2026-09/site-pages', keyArgs] as const
}

export function useGetCmsPages202609SitePages<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsPages202609SitePagesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms.pages['2026-09']['site-pages'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCmsPages202609SitePages<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsPages202609SitePagesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms.pages['2026-09']['site-pages'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCmsPages202609SitePagesKey() {
  return ['cms', '/cms/pages/2026-09/site-pages', 'POST'] as const
}

export function usePostCmsPages202609SitePages<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']['post']>[0]
      options?: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsPages202609SitePagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']['post']>[0]
        options?: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']['post']>[0]
            options?: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.pages['2026-09']['site-pages'].post(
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

export function getPostCmsPages202609SitePagesAbTestCreateVariationKey() {
  return ['cms', '/cms/pages/2026-09/site-pages/ab-test/create-variation', 'POST'] as const
}

export function usePostCmsPages202609SitePagesAbTestCreateVariation<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.pages)['2026-09']['site-pages']['ab-test']['create-variation']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.cms.pages)['2026-09']['site-pages']['ab-test']['create-variation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.cms.pages)['2026-09']['site-pages']['ab-test']['create-variation']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.pages)['2026-09']['site-pages']['ab-test']['create-variation']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsPages202609SitePagesAbTestCreateVariationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.cms.pages)['2026-09']['site-pages']['ab-test']['create-variation']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.cms.pages)['2026-09']['site-pages']['ab-test']['create-variation']['post']
        >[0]
        options?: Parameters<
          (typeof client.cms.pages)['2026-09']['site-pages']['ab-test']['create-variation']['post']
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
              (typeof client.cms.pages)['2026-09']['site-pages']['ab-test']['create-variation']['post']
            >[0]
            options?: Parameters<
              (typeof client.cms.pages)['2026-09']['site-pages']['ab-test']['create-variation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.pages['2026-09']['site-pages']['ab-test'][
          'create-variation'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCmsPages202609SitePagesAbTestEndKey() {
  return ['cms', '/cms/pages/2026-09/site-pages/ab-test/end', 'POST'] as const
}

export function usePostCmsPages202609SitePagesAbTestEnd<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['ab-test']['end']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['ab-test']['end']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.cms.pages)['2026-09']['site-pages']['ab-test']['end']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.pages)['2026-09']['site-pages']['ab-test']['end']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsPages202609SitePagesAbTestEndKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['ab-test']['end']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.cms.pages)['2026-09']['site-pages']['ab-test']['end']['post']
        >[0]
        options?: Parameters<
          (typeof client.cms.pages)['2026-09']['site-pages']['ab-test']['end']['post']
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
              (typeof client.cms.pages)['2026-09']['site-pages']['ab-test']['end']['post']
            >[0]
            options?: Parameters<
              (typeof client.cms.pages)['2026-09']['site-pages']['ab-test']['end']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.pages['2026-09']['site-pages']['ab-test'].end.post(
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

export function getPostCmsPages202609SitePagesAbTestRerunKey() {
  return ['cms', '/cms/pages/2026-09/site-pages/ab-test/rerun', 'POST'] as const
}

export function usePostCmsPages202609SitePagesAbTestRerun<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['ab-test']['rerun']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['ab-test']['rerun']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.cms.pages)['2026-09']['site-pages']['ab-test']['rerun']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.pages)['2026-09']['site-pages']['ab-test']['rerun']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsPages202609SitePagesAbTestRerunKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['ab-test']['rerun']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.cms.pages)['2026-09']['site-pages']['ab-test']['rerun']['post']
        >[0]
        options?: Parameters<
          (typeof client.cms.pages)['2026-09']['site-pages']['ab-test']['rerun']['post']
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
              (typeof client.cms.pages)['2026-09']['site-pages']['ab-test']['rerun']['post']
            >[0]
            options?: Parameters<
              (typeof client.cms.pages)['2026-09']['site-pages']['ab-test']['rerun']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.pages['2026-09']['site-pages'][
          'ab-test'
        ].rerun.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCmsPages202609SitePagesBatchArchiveKey() {
  return ['cms', '/cms/pages/2026-09/site-pages/batch/archive', 'POST'] as const
}

export function usePostCmsPages202609SitePagesBatchArchive<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['batch']['archive']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['batch']['archive']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.cms.pages)['2026-09']['site-pages']['batch']['archive']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.pages)['2026-09']['site-pages']['batch']['archive']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsPages202609SitePagesBatchArchiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['batch']['archive']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.cms.pages)['2026-09']['site-pages']['batch']['archive']['post']
        >[0]
        options?: Parameters<
          (typeof client.cms.pages)['2026-09']['site-pages']['batch']['archive']['post']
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
              (typeof client.cms.pages)['2026-09']['site-pages']['batch']['archive']['post']
            >[0]
            options?: Parameters<
              (typeof client.cms.pages)['2026-09']['site-pages']['batch']['archive']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.pages['2026-09']['site-pages'].batch.archive.post(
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

export function getPostCmsPages202609SitePagesBatchCreateKey() {
  return ['cms', '/cms/pages/2026-09/site-pages/batch/create', 'POST'] as const
}

export function usePostCmsPages202609SitePagesBatchCreate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['batch']['create']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['batch']['create']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.cms.pages)['2026-09']['site-pages']['batch']['create']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.pages)['2026-09']['site-pages']['batch']['create']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsPages202609SitePagesBatchCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['batch']['create']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.cms.pages)['2026-09']['site-pages']['batch']['create']['post']
        >[0]
        options?: Parameters<
          (typeof client.cms.pages)['2026-09']['site-pages']['batch']['create']['post']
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
              (typeof client.cms.pages)['2026-09']['site-pages']['batch']['create']['post']
            >[0]
            options?: Parameters<
              (typeof client.cms.pages)['2026-09']['site-pages']['batch']['create']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.pages['2026-09']['site-pages'].batch.create.post(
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

export function getPostCmsPages202609SitePagesBatchReadKey() {
  return ['cms', '/cms/pages/2026-09/site-pages/batch/read', 'POST'] as const
}

export function usePostCmsPages202609SitePagesBatchRead<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['batch']['read']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['batch']['read']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.cms.pages)['2026-09']['site-pages']['batch']['read']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.pages)['2026-09']['site-pages']['batch']['read']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsPages202609SitePagesBatchReadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['batch']['read']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.cms.pages)['2026-09']['site-pages']['batch']['read']['post']
        >[0]
        options?: Parameters<
          (typeof client.cms.pages)['2026-09']['site-pages']['batch']['read']['post']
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
              (typeof client.cms.pages)['2026-09']['site-pages']['batch']['read']['post']
            >[0]
            options?: Parameters<
              (typeof client.cms.pages)['2026-09']['site-pages']['batch']['read']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.pages['2026-09']['site-pages'].batch.read.post(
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

export function getPostCmsPages202609SitePagesBatchUpdateKey() {
  return ['cms', '/cms/pages/2026-09/site-pages/batch/update', 'POST'] as const
}

export function usePostCmsPages202609SitePagesBatchUpdate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['batch']['update']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['batch']['update']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.cms.pages)['2026-09']['site-pages']['batch']['update']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.pages)['2026-09']['site-pages']['batch']['update']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsPages202609SitePagesBatchUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['batch']['update']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.cms.pages)['2026-09']['site-pages']['batch']['update']['post']
        >[0]
        options?: Parameters<
          (typeof client.cms.pages)['2026-09']['site-pages']['batch']['update']['post']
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
              (typeof client.cms.pages)['2026-09']['site-pages']['batch']['update']['post']
            >[0]
            options?: Parameters<
              (typeof client.cms.pages)['2026-09']['site-pages']['batch']['update']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.pages['2026-09']['site-pages'].batch.update.post(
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

export function getPostCmsPages202609SitePagesCloneKey() {
  return ['cms', '/cms/pages/2026-09/site-pages/clone', 'POST'] as const
}

export function usePostCmsPages202609SitePagesClone<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['clone']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['clone']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']['clone']['post']>[0]
      options?: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']['clone']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsPages202609SitePagesCloneKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['clone']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']['clone']['post']>[0]
        options?: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']['clone']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']['clone']['post']>[0]
            options?: Parameters<
              (typeof client.cms.pages)['2026-09']['site-pages']['clone']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.pages['2026-09']['site-pages'].clone.post(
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

export function getPostCmsPages202609SitePagesMultiLanguageAttachToLangGroupKey() {
  return [
    'cms',
    '/cms/pages/2026-09/site-pages/multi-language/attach-to-lang-group',
    'POST',
  ] as const
}

export function usePostCmsPages202609SitePagesMultiLanguageAttachToLangGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['attach-to-lang-group']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['attach-to-lang-group']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['attach-to-lang-group']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['attach-to-lang-group']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsPages202609SitePagesMultiLanguageAttachToLangGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['attach-to-lang-group']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['attach-to-lang-group']['post']
        >[0]
        options?: Parameters<
          (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['attach-to-lang-group']['post']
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
              (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['attach-to-lang-group']['post']
            >[0]
            options?: Parameters<
              (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['attach-to-lang-group']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.pages['2026-09']['site-pages']['multi-language'][
          'attach-to-lang-group'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCmsPages202609SitePagesMultiLanguageCreateLanguageVariationKey() {
  return [
    'cms',
    '/cms/pages/2026-09/site-pages/multi-language/create-language-variation',
    'POST',
  ] as const
}

export function usePostCmsPages202609SitePagesMultiLanguageCreateLanguageVariation<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['create-language-variation']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['create-language-variation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['create-language-variation']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['create-language-variation']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostCmsPages202609SitePagesMultiLanguageCreateLanguageVariationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['create-language-variation']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['create-language-variation']['post']
        >[0]
        options?: Parameters<
          (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['create-language-variation']['post']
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
              (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['create-language-variation']['post']
            >[0]
            options?: Parameters<
              (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['create-language-variation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.pages['2026-09']['site-pages']['multi-language'][
          'create-language-variation'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCmsPages202609SitePagesMultiLanguageDetachFromLangGroupKey() {
  return [
    'cms',
    '/cms/pages/2026-09/site-pages/multi-language/detach-from-lang-group',
    'POST',
  ] as const
}

export function usePostCmsPages202609SitePagesMultiLanguageDetachFromLangGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['detach-from-lang-group']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['detach-from-lang-group']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['detach-from-lang-group']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['detach-from-lang-group']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsPages202609SitePagesMultiLanguageDetachFromLangGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['detach-from-lang-group']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['detach-from-lang-group']['post']
        >[0]
        options?: Parameters<
          (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['detach-from-lang-group']['post']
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
              (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['detach-from-lang-group']['post']
            >[0]
            options?: Parameters<
              (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['detach-from-lang-group']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.pages['2026-09']['site-pages']['multi-language'][
          'detach-from-lang-group'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutCmsPages202609SitePagesMultiLanguageSetNewLangPrimaryKey() {
  return [
    'cms',
    '/cms/pages/2026-09/site-pages/multi-language/set-new-lang-primary',
    'PUT',
  ] as const
}

export function usePutCmsPages202609SitePagesMultiLanguageSetNewLangPrimary<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['set-new-lang-primary']['put']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['set-new-lang-primary']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['set-new-lang-primary']['put']
      >[0]
      options?: Parameters<
        (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['set-new-lang-primary']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCmsPages202609SitePagesMultiLanguageSetNewLangPrimaryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['set-new-lang-primary']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['set-new-lang-primary']['put']
        >[0]
        options?: Parameters<
          (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['set-new-lang-primary']['put']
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
              (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['set-new-lang-primary']['put']
            >[0]
            options?: Parameters<
              (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['set-new-lang-primary']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.pages['2026-09']['site-pages']['multi-language'][
          'set-new-lang-primary'
        ].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCmsPages202609SitePagesMultiLanguageUpdateLanguagesKey() {
  return ['cms', '/cms/pages/2026-09/site-pages/multi-language/update-languages', 'POST'] as const
}

export function usePostCmsPages202609SitePagesMultiLanguageUpdateLanguages<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['update-languages']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['update-languages']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['update-languages']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['update-languages']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsPages202609SitePagesMultiLanguageUpdateLanguagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['update-languages']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['update-languages']['post']
        >[0]
        options?: Parameters<
          (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['update-languages']['post']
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
              (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['update-languages']['post']
            >[0]
            options?: Parameters<
              (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['update-languages']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.pages['2026-09']['site-pages']['multi-language'][
          'update-languages'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCmsPages202609SitePagesScheduleKey() {
  return ['cms', '/cms/pages/2026-09/site-pages/schedule', 'POST'] as const
}

export function usePostCmsPages202609SitePagesSchedule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['schedule']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['schedule']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']['schedule']['post']>[0]
      options?: Parameters<
        (typeof client.cms.pages)['2026-09']['site-pages']['schedule']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsPages202609SitePagesScheduleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['schedule']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']['schedule']['post']>[0]
        options?: Parameters<
          (typeof client.cms.pages)['2026-09']['site-pages']['schedule']['post']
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
              (typeof client.cms.pages)['2026-09']['site-pages']['schedule']['post']
            >[0]
            options?: Parameters<
              (typeof client.cms.pages)['2026-09']['site-pages']['schedule']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.pages['2026-09']['site-pages'].schedule.post(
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

export function getGetCmsPages202609SitePagesObjectIdKey(
  params: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']>[0],
  options?: Parameters<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/pages/2026-09/site-pages/{objectId}', params, keyArgs] as const
}

export function useGetCmsPages202609SitePagesObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsPages202609SitePagesObjectIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms.pages['2026-09']
          ['site-pages'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCmsPages202609SitePagesObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsPages202609SitePagesObjectIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms.pages['2026-09']
          ['site-pages'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteCmsPages202609SitePagesObjectIdKey() {
  return ['cms', '/cms/pages/2026-09/site-pages/{objectId}', 'DELETE'] as const
}

export function useDeleteCmsPages202609SitePagesObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCmsPages202609SitePagesObjectIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['delete']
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
            body?: Parameters<
              ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.pages['2026-09']
          ['site-pages'](params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchCmsPages202609SitePagesObjectIdKey() {
  return ['cms', '/cms/pages/2026-09/site-pages/{objectId}', 'PATCH'] as const
}

export function usePatchCmsPages202609SitePagesObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['patch']>[0]
        options?: Parameters<
          ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCmsPages202609SitePagesObjectIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['patch']>[0]
        options?: Parameters<
          ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['patch']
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
              ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.pages['2026-09']
          ['site-pages'](params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCmsPages202609SitePagesObjectIdDraftKey(
  params: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']>[0],
) {
  return ['cms', '/cms/pages/2026-09/site-pages/{objectId}/draft', params] as const
}

export function useGetCmsPages202609SitePagesObjectIdDraft<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['draft']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['draft']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['draft']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsPages202609SitePagesObjectIdDraftKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['draft']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms.pages['2026-09']
          ['site-pages'](params)
          .draft.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCmsPages202609SitePagesObjectIdDraft<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['draft']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['draft']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['draft']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsPages202609SitePagesObjectIdDraftKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['draft']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms.pages['2026-09']
          ['site-pages'](params)
          .draft.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchCmsPages202609SitePagesObjectIdDraftKey() {
  return ['cms', '/cms/pages/2026-09/site-pages/{objectId}/draft', 'PATCH'] as const
}

export function usePatchCmsPages202609SitePagesObjectIdDraft<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['draft']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['draft']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['draft']['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['draft']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCmsPages202609SitePagesObjectIdDraftKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['draft']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['draft']['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['draft']['patch']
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
              ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['draft']['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['draft']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.pages['2026-09']
          ['site-pages'](params)
          .draft.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCmsPages202609SitePagesObjectIdDraftPushLiveKey() {
  return ['cms', '/cms/pages/2026-09/site-pages/{objectId}/draft/push-live', 'POST'] as const
}

export function usePostCmsPages202609SitePagesObjectIdDraftPushLive<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['draft']['push-live']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.cms.pages)['2026-09']['site-pages']
            >['draft']['push-live']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client.cms.pages)['2026-09']['site-pages']
          >['draft']['push-live']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.cms.pages)['2026-09']['site-pages']
          >['draft']['push-live']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsPages202609SitePagesObjectIdDraftPushLiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.cms.pages)['2026-09']['site-pages']
            >['draft']['push-live']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client.cms.pages)['2026-09']['site-pages']
          >['draft']['push-live']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.cms.pages)['2026-09']['site-pages']
          >['draft']['push-live']['post']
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
            body?: Parameters<
              ReturnType<
                (typeof client.cms.pages)['2026-09']['site-pages']
              >['draft']['push-live']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.cms.pages)['2026-09']['site-pages']
              >['draft']['push-live']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.pages['2026-09']
          ['site-pages'](params)
          .draft['push-live'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCmsPages202609SitePagesObjectIdDraftResetKey() {
  return ['cms', '/cms/pages/2026-09/site-pages/{objectId}/draft/reset', 'POST'] as const
}

export function usePostCmsPages202609SitePagesObjectIdDraftReset<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['draft']['reset']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['draft']['reset']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['draft']['reset']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['draft']['reset']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsPages202609SitePagesObjectIdDraftResetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['draft']['reset']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['draft']['reset']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['draft']['reset']['post']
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
            body?: Parameters<
              ReturnType<
                (typeof client.cms.pages)['2026-09']['site-pages']
              >['draft']['reset']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.cms.pages)['2026-09']['site-pages']
              >['draft']['reset']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.pages['2026-09']
          ['site-pages'](params)
          .draft.reset.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCmsPages202609SitePagesObjectIdRevisionsKey(
  params: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']>[0],
  options?: Parameters<
    ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/pages/2026-09/site-pages/{objectId}/revisions', params, keyArgs] as const
}

export function useGetCmsPages202609SitePagesObjectIdRevisions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsPages202609SitePagesObjectIdRevisionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms.pages['2026-09']
          ['site-pages'](params)
          .revisions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCmsPages202609SitePagesObjectIdRevisions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsPages202609SitePagesObjectIdRevisionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms.pages['2026-09']
          ['site-pages'](params)
          .revisions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCmsPages202609SitePagesObjectIdRevisionsRevisionIdKey(
  params: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']>[0],
  params2: Parameters<
    ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']
  >[0],
) {
  return [
    'cms',
    '/cms/pages/2026-09/site-pages/{objectId}/revisions/{revisionId}',
    params,
    params2,
  ] as const
}

export function useGetCmsPages202609SitePagesObjectIdRevisionsRevisionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']>[0],
  params2: Parameters<
    ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsPages202609SitePagesObjectIdRevisionsRevisionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms.pages['2026-09']
          ['site-pages'](params)
          .revisions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCmsPages202609SitePagesObjectIdRevisionsRevisionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']>[0],
  params2: Parameters<
    ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsPages202609SitePagesObjectIdRevisionsRevisionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms.pages['2026-09']
          ['site-pages'](params)
          .revisions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCmsPages202609SitePagesObjectIdRevisionsRevisionIdRestoreKey() {
  return [
    'cms',
    '/cms/pages/2026-09/site-pages/{objectId}/revisions/{revisionId}/restore',
    'POST',
  ] as const
}

export function usePostCmsPages202609SitePagesObjectIdRevisionsRevisionIdRestore<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']
        >['restore']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']>[0],
  params2: Parameters<
    ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']
            >['restore']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']
          >['restore']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']
          >['restore']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsPages202609SitePagesObjectIdRevisionsRevisionIdRestoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']
            >['restore']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']
          >['restore']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']
          >['restore']['post']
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
            body?: Parameters<
              ReturnType<
                ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']
              >['restore']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']
              >['restore']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.pages['2026-09']
          ['site-pages'](params)
          .revisions(params2)
          .restore.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCmsPages202609SitePagesObjectIdRevisionsRevisionIdRestoreToDraftKey() {
  return [
    'cms',
    '/cms/pages/2026-09/site-pages/{objectId}/revisions/{revisionId}/restore-to-draft',
    'POST',
  ] as const
}

export function usePostCmsPages202609SitePagesObjectIdRevisionsRevisionIdRestoreToDraft<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']
        >['restore-to-draft']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']>[0],
  params2: Parameters<
    ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']
            >['restore-to-draft']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']
          >['restore-to-draft']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']
          >['restore-to-draft']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostCmsPages202609SitePagesObjectIdRevisionsRevisionIdRestoreToDraftKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']
            >['restore-to-draft']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']
          >['restore-to-draft']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']
          >['restore-to-draft']['post']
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
            body?: Parameters<
              ReturnType<
                ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']
              >['restore-to-draft']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']
              >['restore-to-draft']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.pages['2026-09']
          ['site-pages'](params)
          .revisions(params2)
          ['restore-to-draft'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
