import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getPersonasKey() {
  return ['personas'] as const
}

export function getPlaylistsKey() {
  return ['playlists'] as const
}

export function getShowsKey() {
  return ['shows'] as const
}

export function getSpinsKey() {
  return ['spins'] as const
}

export function getPersonasQueryKey(options?: Parameters<typeof client.personas.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['personas', '/personas', keyArgs] as const
}

export function getPersonasQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.personas.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.personas.get>>['error'], null>,
>(options?: Parameters<typeof client.personas.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.personas.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPersonasQueryKey>
  >({
    queryKey: getPersonasQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.personas.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectPersonas<
  TData = Extract<Awaited<ReturnType<typeof client.personas.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.personas.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.personas.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPersonasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.personas.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPersonasQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPersonasIdQueryKey(
  params: Parameters<typeof client.personas>[0],
  options?: Parameters<ReturnType<typeof client.personas>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['personas', '/personas/{id}', params, keyArgs] as const
}

export function getPersonasIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.personas>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.personas>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.personas>[0],
  options?: Parameters<ReturnType<typeof client.personas>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.personas>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPersonasIdQueryKey>
  >({
    queryKey: getPersonasIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .personas(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectPersonasId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.personas>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.personas>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.personas>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.personas>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPersonasIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.personas>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPersonasIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPlaylistsQueryKey(options?: Parameters<typeof client.playlists.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['playlists', '/playlists', keyArgs] as const
}

export function getPlaylistsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.playlists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.playlists.get>>['error'], null>,
>(options?: Parameters<typeof client.playlists.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.playlists.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPlaylistsQueryKey>
  >({
    queryKey: getPlaylistsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.playlists.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectPlaylists<
  TData = Extract<Awaited<ReturnType<typeof client.playlists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.playlists.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.playlists.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPlaylistsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.playlists.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPlaylistsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPlaylistsIdQueryKey(
  params: Parameters<typeof client.playlists>[0],
  options?: Parameters<ReturnType<typeof client.playlists>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['playlists', '/playlists/{id}', params, keyArgs] as const
}

export function getPlaylistsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.playlists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.playlists>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.playlists>[0],
  options?: Parameters<ReturnType<typeof client.playlists>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.playlists>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlaylistsIdQueryKey>
  >({
    queryKey: getPlaylistsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .playlists(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectPlaylistsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.playlists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.playlists>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.playlists>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.playlists>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlaylistsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.playlists>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPlaylistsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getShowsQueryKey(options?: Parameters<typeof client.shows.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shows', '/shows', keyArgs] as const
}

export function getShowsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.shows.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shows.get>>['error'], null>,
>(options?: Parameters<typeof client.shows.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.shows.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getShowsQueryKey>
  >({
    queryKey: getShowsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.shows.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectShows<
  TData = Extract<Awaited<ReturnType<typeof client.shows.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shows.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.shows.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getShowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.shows.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getShowsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getShowsIdQueryKey(
  params: Parameters<typeof client.shows>[0],
  options?: Parameters<ReturnType<typeof client.shows>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shows', '/shows/{id}', params, keyArgs] as const
}

export function getShowsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.shows>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.shows>[0],
  options?: Parameters<ReturnType<typeof client.shows>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.shows>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getShowsIdQueryKey>
  >({
    queryKey: getShowsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .shows(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectShowsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.shows>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.shows>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shows>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getShowsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getSpinsQueryKey(options?: Parameters<typeof client.spins.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spins', '/spins', keyArgs] as const
}

export function getSpinsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.spins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.spins.get>>['error'], null>,
>(options?: Parameters<typeof client.spins.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.spins.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSpinsQueryKey>
  >({
    queryKey: getSpinsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.spins.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectSpins<
  TData = Extract<Awaited<ReturnType<typeof client.spins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.spins.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.spins.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSpinsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.spins.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSpinsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostSpinsMutationKey() {
  return ['spins', '/spins', 'POST'] as const
}

export function getPostSpinsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.spins.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.spins.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.spins.post>[0]
      options?: Parameters<typeof client.spins.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpinsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.spins.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostSpins<
  TError = Exclude<Awaited<ReturnType<typeof client.spins.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.spins.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.spins.post>[0]
          options?: Parameters<typeof client.spins.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSpinsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getSpinsIdQueryKey(
  params: Parameters<typeof client.spins>[0],
  options?: Parameters<ReturnType<typeof client.spins>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spins', '/spins/{id}', params, keyArgs] as const
}

export function getSpinsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spins>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.spins>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.spins>[0],
  options?: Parameters<ReturnType<typeof client.spins>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.spins>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSpinsIdQueryKey>
  >({
    queryKey: getSpinsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spins(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectSpinsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spins>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.spins>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.spins>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.spins>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSpinsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spins>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSpinsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}
