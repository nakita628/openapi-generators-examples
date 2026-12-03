import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getIndexPhpKey() {
  return ['index.php'] as const
}

export function getGetIndexPhpAppsOauth2AuthorizeKey(
  options: Parameters<(typeof client)['index.php']['apps']['oauth2']['authorize']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['index.php', '/index.php/apps/oauth2/authorize', keyArgs] as const
}

export function useGetIndexPhpAppsOauth2Authorize<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['index.php']['apps']['oauth2']['authorize']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['index.php']['apps']['oauth2']['authorize']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['index.php']['apps']['oauth2']['authorize']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexPhpAppsOauth2AuthorizeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['index.php']['apps']['oauth2']['authorize']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['index.php'].apps.oauth2.authorize.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndexPhpAppsOauth2Authorize<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['index.php']['apps']['oauth2']['authorize']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['index.php']['apps']['oauth2']['authorize']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['index.php']['apps']['oauth2']['authorize']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexPhpAppsOauth2AuthorizeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['index.php']['apps']['oauth2']['authorize']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['index.php'].apps.oauth2.authorize.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostIndexPhpAppsOauth2ApiV1TokenKey() {
  return ['index.php', '/index.php/apps/oauth2/api/v1/token', 'POST'] as const
}

export function usePostIndexPhpAppsOauth2ApiV1Token<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['index.php']['apps']['oauth2']['api']['v1']['token']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['index.php']['apps']['oauth2']['api']['v1']['token']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['index.php']['apps']['oauth2']['api']['v1']['token']['post']
      >[0]
      options?: Parameters<
        (typeof client)['index.php']['apps']['oauth2']['api']['v1']['token']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIndexPhpAppsOauth2ApiV1TokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['index.php']['apps']['oauth2']['api']['v1']['token']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['index.php']['apps']['oauth2']['api']['v1']['token']['post']
        >[0]
        options?: Parameters<
          (typeof client)['index.php']['apps']['oauth2']['api']['v1']['token']['post']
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
              (typeof client)['index.php']['apps']['oauth2']['api']['v1']['token']['post']
            >[0]
            options?: Parameters<
              (typeof client)['index.php']['apps']['oauth2']['api']['v1']['token']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['index.php'].apps.oauth2.api.v1.token.post(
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
