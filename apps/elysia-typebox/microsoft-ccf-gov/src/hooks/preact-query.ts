import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
import { client } from '../lib'

export function getGovKey() {
  return ['gov'] as const
}

export function getGovApiQueryKey() {
  return ['gov', '/gov/api'] as const
}

export function getGovApiQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.gov.api.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.api.get>>['error'], null>,
>(options?: Parameters<typeof client.gov.api.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.gov.api.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGovApiQueryKey>
  >({
    queryKey: getGovApiQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gov.api.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGovApi<
  TData = Extract<Awaited<ReturnType<typeof client.gov.api.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.api.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.gov.api.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGovApiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gov.api.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGovApiQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGovApi<
  TData = Extract<Awaited<ReturnType<typeof client.gov.api.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.api.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.gov.api.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGovApiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gov.api.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGovApiQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGovCommitQueryKey(options?: Parameters<typeof client.gov.commit.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gov', '/gov/commit', keyArgs] as const
}

export function getGovCommitQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.gov.commit.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.commit.get>>['error'], null>,
>(options?: Parameters<typeof client.gov.commit.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.gov.commit.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGovCommitQueryKey>
  >({
    queryKey: getGovCommitQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gov.commit.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGovCommit<
  TData = Extract<Awaited<ReturnType<typeof client.gov.commit.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.commit.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.gov.commit.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGovCommitQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gov.commit.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGovCommitQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGovCommit<
  TData = Extract<Awaited<ReturnType<typeof client.gov.commit.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.commit.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.gov.commit.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGovCommitQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gov.commit.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGovCommitQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGovMembersProposalsQueryKey() {
  return ['gov', '/gov/members/proposals'] as const
}

export function getGovMembersProposalsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.gov.members.proposals.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.members.proposals.get>>['error'], null>,
>(options?: Parameters<typeof client.gov.members.proposals.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.gov.members.proposals.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGovMembersProposalsQueryKey>
  >({
    queryKey: getGovMembersProposalsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gov.members.proposals.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGovMembersProposals<
  TData = Extract<
    Awaited<ReturnType<typeof client.gov.members.proposals.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.members.proposals.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.gov.members.proposals.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovMembersProposalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gov.members.proposals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGovMembersProposalsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGovMembersProposals<
  TData = Extract<
    Awaited<ReturnType<typeof client.gov.members.proposals.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.members.proposals.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.gov.members.proposals.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovMembersProposalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gov.members.proposals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGovMembersProposalsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGovMembersProposalsProposalIdQueryKey(
  params: Parameters<typeof client.gov.members.proposals>[0],
) {
  return ['gov', '/gov/members/proposals/{proposalId}', params] as const
}

export function getGovMembersProposalsProposalIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gov.members.proposals>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gov.members.proposals>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gov.members.proposals>[0],
  options?: Parameters<ReturnType<typeof client.gov.members.proposals>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.gov.members.proposals>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGovMembersProposalsProposalIdQueryKey>
  >({
    queryKey: getGovMembersProposalsProposalIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gov.members
        .proposals(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGovMembersProposalsProposalId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gov.members.proposals>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gov.members.proposals>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gov.members.proposals>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.gov.members.proposals>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovMembersProposalsProposalIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.gov.members.proposals>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGovMembersProposalsProposalIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGovMembersProposalsProposalId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gov.members.proposals>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gov.members.proposals>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gov.members.proposals>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.gov.members.proposals>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovMembersProposalsProposalIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.gov.members.proposals>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGovMembersProposalsProposalIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGovMembersProposalsProposalIdActionsQueryKey(
  params: Parameters<typeof client.gov.members.proposals>[0],
) {
  return ['gov', '/gov/members/proposals/{proposalId}/actions', params] as const
}

export function getGovMembersProposalsProposalIdActionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gov.members.proposals>['actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gov.members.proposals>['actions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gov.members.proposals>[0],
  options?: Parameters<ReturnType<typeof client.gov.members.proposals>['actions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.gov.members.proposals>['actions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGovMembersProposalsProposalIdActionsQueryKey>
  >({
    queryKey: getGovMembersProposalsProposalIdActionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gov.members
        .proposals(params)
        .actions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGovMembersProposalsProposalIdActions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gov.members.proposals>['actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gov.members.proposals>['actions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gov.members.proposals>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.gov.members.proposals>['actions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovMembersProposalsProposalIdActionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.gov.members.proposals>['actions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGovMembersProposalsProposalIdActionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGovMembersProposalsProposalIdActions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gov.members.proposals>['actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gov.members.proposals>['actions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gov.members.proposals>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.gov.members.proposals>['actions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovMembersProposalsProposalIdActionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.gov.members.proposals>['actions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGovMembersProposalsProposalIdActionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGovMembersProposalsProposalIdBallotsMemberIdQueryKey(
  params: Parameters<typeof client.gov.members.proposals>[0],
  params2: Parameters<ReturnType<typeof client.gov.members.proposals>['ballots']>[0],
) {
  return ['gov', '/gov/members/proposals/{proposalId}/ballots/{memberId}', params, params2] as const
}

export function getGovMembersProposalsProposalIdBallotsMemberIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gov.members.proposals>['ballots']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gov.members.proposals>['ballots']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gov.members.proposals>[0],
  params2: Parameters<ReturnType<typeof client.gov.members.proposals>['ballots']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.gov.members.proposals>['ballots']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.gov.members.proposals>['ballots']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGovMembersProposalsProposalIdBallotsMemberIdQueryKey>
  >({
    queryKey: getGovMembersProposalsProposalIdBallotsMemberIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gov.members
        .proposals(params)
        .ballots(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGovMembersProposalsProposalIdBallotsMemberId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gov.members.proposals>['ballots']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gov.members.proposals>['ballots']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gov.members.proposals>[0],
  params2: Parameters<ReturnType<typeof client.gov.members.proposals>['ballots']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.gov.members.proposals>['ballots']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovMembersProposalsProposalIdBallotsMemberIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.gov.members.proposals>['ballots']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGovMembersProposalsProposalIdBallotsMemberIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGovMembersProposalsProposalIdBallotsMemberId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gov.members.proposals>['ballots']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gov.members.proposals>['ballots']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.gov.members.proposals>[0],
  params2: Parameters<ReturnType<typeof client.gov.members.proposals>['ballots']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.gov.members.proposals>['ballots']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovMembersProposalsProposalIdBallotsMemberIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.gov.members.proposals>['ballots']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGovMembersProposalsProposalIdBallotsMemberIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostGovMembersProposalsCreateMutationKey() {
  return ['gov', '/gov/members/proposals:create', 'POST'] as const
}

export function getPostGovMembersProposalsCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gov.members)['proposals:create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.gov.members)['proposals:create']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.gov.members)['proposals:create']['post']>[0]
      options?: Parameters<(typeof client.gov.members)['proposals:create']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGovMembersProposalsCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gov.members['proposals:create'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGovMembersProposalsCreate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gov.members)['proposals:create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.gov.members)['proposals:create']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.gov.members)['proposals:create']['post']>[0]
          options?: Parameters<(typeof client.gov.members)['proposals:create']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGovMembersProposalsCreateMutationOptions<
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

export function getGovMembersStateDigestsMemberIdQueryKey(
  params: Parameters<(typeof client.gov.members)['state-digests']>[0],
) {
  return ['gov', '/gov/members/state-digests/{memberId}', params] as const
}

export function getGovMembersStateDigestsMemberIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.gov.members)['state-digests']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.gov.members)['state-digests']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.gov.members)['state-digests']>[0],
  options?: Parameters<ReturnType<(typeof client.gov.members)['state-digests']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.gov.members)['state-digests']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGovMembersStateDigestsMemberIdQueryKey>
  >({
    queryKey: getGovMembersStateDigestsMemberIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gov.members['state-digests'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGovMembersStateDigestsMemberId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.gov.members)['state-digests']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.gov.members)['state-digests']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.gov.members)['state-digests']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.gov.members)['state-digests']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovMembersStateDigestsMemberIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.gov.members)['state-digests']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGovMembersStateDigestsMemberIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGovMembersStateDigestsMemberId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.gov.members)['state-digests']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.gov.members)['state-digests']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.gov.members)['state-digests']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.gov.members)['state-digests']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovMembersStateDigestsMemberIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.gov.members)['state-digests']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGovMembersStateDigestsMemberIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGovReceiptQueryKey(options: Parameters<typeof client.gov.receipt.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gov', '/gov/receipt', keyArgs] as const
}

export function getGovReceiptQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.gov.receipt.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.receipt.get>>['error'], null>,
>(options: Parameters<typeof client.gov.receipt.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.gov.receipt.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGovReceiptQueryKey>
  >({
    queryKey: getGovReceiptQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gov.receipt.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGovReceipt<
  TData = Extract<Awaited<ReturnType<typeof client.gov.receipt.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.receipt.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.gov.receipt.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGovReceiptQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.gov.receipt.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getGovReceiptQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGovReceipt<
  TData = Extract<Awaited<ReturnType<typeof client.gov.receipt.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.receipt.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.gov.receipt.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGovReceiptQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.gov.receipt.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getGovReceiptQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGovReceiptCoseQueryKey(
  options: Parameters<typeof client.gov.receipt.cose.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gov', '/gov/receipt/cose', keyArgs] as const
}

export function getGovReceiptCoseQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.gov.receipt.cose.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.receipt.cose.get>>['error'], null>,
>(options: Parameters<typeof client.gov.receipt.cose.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.gov.receipt.cose.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGovReceiptCoseQueryKey>
  >({
    queryKey: getGovReceiptCoseQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gov.receipt.cose.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGovReceiptCose<
  TData = Extract<Awaited<ReturnType<typeof client.gov.receipt.cose.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.receipt.cose.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.gov.receipt.cose.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGovReceiptCoseQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.gov.receipt.cose.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getGovReceiptCoseQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGovReceiptCose<
  TData = Extract<Awaited<ReturnType<typeof client.gov.receipt.cose.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.receipt.cose.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.gov.receipt.cose.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGovReceiptCoseQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.gov.receipt.cose.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getGovReceiptCoseQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGovRecoveryEncryptedSharesMemberIdQueryKey(
  params: Parameters<(typeof client.gov.recovery)['encrypted-shares']>[0],
) {
  return ['gov', '/gov/recovery/encrypted-shares/{memberId}', params] as const
}

export function getGovRecoveryEncryptedSharesMemberIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.gov.recovery)['encrypted-shares']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.gov.recovery)['encrypted-shares']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.gov.recovery)['encrypted-shares']>[0],
  options?: Parameters<ReturnType<(typeof client.gov.recovery)['encrypted-shares']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.gov.recovery)['encrypted-shares']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGovRecoveryEncryptedSharesMemberIdQueryKey>
  >({
    queryKey: getGovRecoveryEncryptedSharesMemberIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gov.recovery['encrypted-shares'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGovRecoveryEncryptedSharesMemberId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.gov.recovery)['encrypted-shares']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.gov.recovery)['encrypted-shares']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.gov.recovery)['encrypted-shares']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.gov.recovery)['encrypted-shares']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovRecoveryEncryptedSharesMemberIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.gov.recovery)['encrypted-shares']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGovRecoveryEncryptedSharesMemberIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGovRecoveryEncryptedSharesMemberId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.gov.recovery)['encrypted-shares']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.gov.recovery)['encrypted-shares']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.gov.recovery)['encrypted-shares']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.gov.recovery)['encrypted-shares']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovRecoveryEncryptedSharesMemberIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.gov.recovery)['encrypted-shares']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGovRecoveryEncryptedSharesMemberIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGovServiceConstitutionQueryKey() {
  return ['gov', '/gov/service/constitution'] as const
}

export function getGovServiceConstitutionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.gov.service.constitution.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.service.constitution.get>>['error'], null>,
>(options?: Parameters<typeof client.gov.service.constitution.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.gov.service.constitution.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGovServiceConstitutionQueryKey>
  >({
    queryKey: getGovServiceConstitutionQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gov.service.constitution.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGovServiceConstitution<
  TData = Extract<
    Awaited<ReturnType<typeof client.gov.service.constitution.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.service.constitution.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.gov.service.constitution.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovServiceConstitutionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gov.service.constitution.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGovServiceConstitutionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGovServiceConstitution<
  TData = Extract<
    Awaited<ReturnType<typeof client.gov.service.constitution.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.service.constitution.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.gov.service.constitution.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovServiceConstitutionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gov.service.constitution.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGovServiceConstitutionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGovServiceInfoQueryKey() {
  return ['gov', '/gov/service/info'] as const
}

export function getGovServiceInfoQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.gov.service.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.service.info.get>>['error'], null>,
>(options?: Parameters<typeof client.gov.service.info.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.gov.service.info.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGovServiceInfoQueryKey>
  >({
    queryKey: getGovServiceInfoQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gov.service.info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGovServiceInfo<
  TData = Extract<Awaited<ReturnType<typeof client.gov.service.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.service.info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.gov.service.info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGovServiceInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gov.service.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGovServiceInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGovServiceInfo<
  TData = Extract<Awaited<ReturnType<typeof client.gov.service.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.service.info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.gov.service.info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGovServiceInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gov.service.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGovServiceInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGovServiceJavascriptAppQueryKey(
  options?: Parameters<(typeof client.gov.service)['javascript-app']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gov', '/gov/service/javascript-app', keyArgs] as const
}

export function getGovServiceJavascriptAppQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.gov.service)['javascript-app']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gov.service)['javascript-app']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.gov.service)['javascript-app']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.gov.service)['javascript-app']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGovServiceJavascriptAppQueryKey>
  >({
    queryKey: getGovServiceJavascriptAppQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gov.service['javascript-app'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGovServiceJavascriptApp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.gov.service)['javascript-app']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gov.service)['javascript-app']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.gov.service)['javascript-app']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovServiceJavascriptAppQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.gov.service)['javascript-app']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGovServiceJavascriptAppQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGovServiceJavascriptApp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.gov.service)['javascript-app']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gov.service)['javascript-app']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.gov.service)['javascript-app']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovServiceJavascriptAppQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.gov.service)['javascript-app']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGovServiceJavascriptAppQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGovServiceJavascriptModulesQueryKey() {
  return ['gov', '/gov/service/javascript-modules'] as const
}

export function getGovServiceJavascriptModulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.gov.service)['javascript-modules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gov.service)['javascript-modules']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.gov.service)['javascript-modules']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.gov.service)['javascript-modules']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGovServiceJavascriptModulesQueryKey>
  >({
    queryKey: getGovServiceJavascriptModulesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gov.service['javascript-modules'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGovServiceJavascriptModules<
  TData = Extract<
    Awaited<ReturnType<(typeof client.gov.service)['javascript-modules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gov.service)['javascript-modules']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.gov.service)['javascript-modules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovServiceJavascriptModulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.gov.service)['javascript-modules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGovServiceJavascriptModulesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGovServiceJavascriptModules<
  TData = Extract<
    Awaited<ReturnType<(typeof client.gov.service)['javascript-modules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gov.service)['javascript-modules']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.gov.service)['javascript-modules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovServiceJavascriptModulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.gov.service)['javascript-modules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGovServiceJavascriptModulesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGovServiceJavascriptModulesModuleNameQueryKey(
  params: Parameters<(typeof client.gov.service)['javascript-modules']>[0],
) {
  return ['gov', '/gov/service/javascript-modules/{moduleName}', params] as const
}

export function getGovServiceJavascriptModulesModuleNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.gov.service)['javascript-modules']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.gov.service)['javascript-modules']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.gov.service)['javascript-modules']>[0],
  options?: Parameters<ReturnType<(typeof client.gov.service)['javascript-modules']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.gov.service)['javascript-modules']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGovServiceJavascriptModulesModuleNameQueryKey>
  >({
    queryKey: getGovServiceJavascriptModulesModuleNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gov.service['javascript-modules'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGovServiceJavascriptModulesModuleName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.gov.service)['javascript-modules']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.gov.service)['javascript-modules']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.gov.service)['javascript-modules']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.gov.service)['javascript-modules']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovServiceJavascriptModulesModuleNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.gov.service)['javascript-modules']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGovServiceJavascriptModulesModuleNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGovServiceJavascriptModulesModuleName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.gov.service)['javascript-modules']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.gov.service)['javascript-modules']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.gov.service)['javascript-modules']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.gov.service)['javascript-modules']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovServiceJavascriptModulesModuleNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.gov.service)['javascript-modules']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGovServiceJavascriptModulesModuleNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGovServiceJoinPolicyQueryKey() {
  return ['gov', '/gov/service/join-policy'] as const
}

export function getGovServiceJoinPolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.gov.service)['join-policy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gov.service)['join-policy']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.gov.service)['join-policy']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.gov.service)['join-policy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGovServiceJoinPolicyQueryKey>
  >({
    queryKey: getGovServiceJoinPolicyQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gov.service['join-policy'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGovServiceJoinPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client.gov.service)['join-policy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gov.service)['join-policy']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.gov.service)['join-policy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovServiceJoinPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.gov.service)['join-policy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGovServiceJoinPolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGovServiceJoinPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client.gov.service)['join-policy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.gov.service)['join-policy']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.gov.service)['join-policy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovServiceJoinPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.gov.service)['join-policy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGovServiceJoinPolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGovServiceJwkQueryKey() {
  return ['gov', '/gov/service/jwk'] as const
}

export function getGovServiceJwkQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.gov.service.jwk.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.service.jwk.get>>['error'], null>,
>(options?: Parameters<typeof client.gov.service.jwk.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.gov.service.jwk.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGovServiceJwkQueryKey>
  >({
    queryKey: getGovServiceJwkQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gov.service.jwk.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGovServiceJwk<
  TData = Extract<Awaited<ReturnType<typeof client.gov.service.jwk.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.service.jwk.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.gov.service.jwk.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGovServiceJwkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gov.service.jwk.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGovServiceJwkQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGovServiceJwk<
  TData = Extract<Awaited<ReturnType<typeof client.gov.service.jwk.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.service.jwk.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.gov.service.jwk.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGovServiceJwkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gov.service.jwk.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGovServiceJwkQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGovServiceMembersQueryKey() {
  return ['gov', '/gov/service/members'] as const
}

export function getGovServiceMembersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.gov.service.members.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.service.members.get>>['error'], null>,
>(options?: Parameters<typeof client.gov.service.members.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.gov.service.members.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGovServiceMembersQueryKey>
  >({
    queryKey: getGovServiceMembersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gov.service.members.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGovServiceMembers<
  TData = Extract<
    Awaited<ReturnType<typeof client.gov.service.members.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.service.members.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.gov.service.members.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovServiceMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gov.service.members.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGovServiceMembersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGovServiceMembers<
  TData = Extract<
    Awaited<ReturnType<typeof client.gov.service.members.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.service.members.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.gov.service.members.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovServiceMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gov.service.members.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGovServiceMembersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGovServiceMembersMemberIdQueryKey(
  params: Parameters<typeof client.gov.service.members>[0],
) {
  return ['gov', '/gov/service/members/{memberId}', params] as const
}

export function getGovServiceMembersMemberIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gov.service.members>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gov.service.members>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gov.service.members>[0],
  options?: Parameters<ReturnType<typeof client.gov.service.members>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.gov.service.members>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGovServiceMembersMemberIdQueryKey>
  >({
    queryKey: getGovServiceMembersMemberIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gov.service
        .members(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGovServiceMembersMemberId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gov.service.members>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gov.service.members>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gov.service.members>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.gov.service.members>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovServiceMembersMemberIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.gov.service.members>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGovServiceMembersMemberIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGovServiceMembersMemberId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gov.service.members>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gov.service.members>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gov.service.members>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.gov.service.members>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovServiceMembersMemberIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.gov.service.members>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGovServiceMembersMemberIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGovServiceNodesQueryKey() {
  return ['gov', '/gov/service/nodes'] as const
}

export function getGovServiceNodesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.gov.service.nodes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.service.nodes.get>>['error'], null>,
>(options?: Parameters<typeof client.gov.service.nodes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.gov.service.nodes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGovServiceNodesQueryKey>
  >({
    queryKey: getGovServiceNodesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gov.service.nodes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGovServiceNodes<
  TData = Extract<
    Awaited<ReturnType<typeof client.gov.service.nodes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.service.nodes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.gov.service.nodes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGovServiceNodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gov.service.nodes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGovServiceNodesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGovServiceNodes<
  TData = Extract<
    Awaited<ReturnType<typeof client.gov.service.nodes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.service.nodes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.gov.service.nodes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGovServiceNodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gov.service.nodes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGovServiceNodesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGovServiceNodesNodeIdQueryKey(
  params: Parameters<typeof client.gov.service.nodes>[0],
) {
  return ['gov', '/gov/service/nodes/{nodeId}', params] as const
}

export function getGovServiceNodesNodeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gov.service.nodes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gov.service.nodes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gov.service.nodes>[0],
  options?: Parameters<ReturnType<typeof client.gov.service.nodes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.gov.service.nodes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGovServiceNodesNodeIdQueryKey>
  >({
    queryKey: getGovServiceNodesNodeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gov.service
        .nodes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGovServiceNodesNodeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gov.service.nodes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gov.service.nodes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gov.service.nodes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.gov.service.nodes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovServiceNodesNodeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.gov.service.nodes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGovServiceNodesNodeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGovServiceNodesNodeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gov.service.nodes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gov.service.nodes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gov.service.nodes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.gov.service.nodes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovServiceNodesNodeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.gov.service.nodes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGovServiceNodesNodeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGovServiceTransactionsCommitQueryKey() {
  return ['gov', '/gov/service/transactions/commit'] as const
}

export function getGovServiceTransactionsCommitQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.gov.service.transactions.commit.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.gov.service.transactions.commit.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.gov.service.transactions.commit.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.gov.service.transactions.commit.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGovServiceTransactionsCommitQueryKey>
  >({
    queryKey: getGovServiceTransactionsCommitQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gov.service.transactions.commit.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGovServiceTransactionsCommit<
  TData = Extract<
    Awaited<ReturnType<typeof client.gov.service.transactions.commit.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.gov.service.transactions.commit.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.gov.service.transactions.commit.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovServiceTransactionsCommitQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gov.service.transactions.commit.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGovServiceTransactionsCommitQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGovServiceTransactionsCommit<
  TData = Extract<
    Awaited<ReturnType<typeof client.gov.service.transactions.commit.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.gov.service.transactions.commit.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.gov.service.transactions.commit.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovServiceTransactionsCommitQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gov.service.transactions.commit.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGovServiceTransactionsCommitQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGovServiceTransactionsTransactionIdQueryKey(
  params: Parameters<typeof client.gov.service.transactions>[0],
) {
  return ['gov', '/gov/service/transactions/{transactionId}', params] as const
}

export function getGovServiceTransactionsTransactionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gov.service.transactions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gov.service.transactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gov.service.transactions>[0],
  options?: Parameters<ReturnType<typeof client.gov.service.transactions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.gov.service.transactions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGovServiceTransactionsTransactionIdQueryKey>
  >({
    queryKey: getGovServiceTransactionsTransactionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gov.service
        .transactions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGovServiceTransactionsTransactionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gov.service.transactions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gov.service.transactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gov.service.transactions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.gov.service.transactions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovServiceTransactionsTransactionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.gov.service.transactions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGovServiceTransactionsTransactionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGovServiceTransactionsTransactionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gov.service.transactions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gov.service.transactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gov.service.transactions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.gov.service.transactions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovServiceTransactionsTransactionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.gov.service.transactions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGovServiceTransactionsTransactionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGovServiceUsersQueryKey() {
  return ['gov', '/gov/service/users'] as const
}

export function getGovServiceUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.gov.service.users.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.service.users.get>>['error'], null>,
>(options?: Parameters<typeof client.gov.service.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.gov.service.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGovServiceUsersQueryKey>
  >({
    queryKey: getGovServiceUsersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gov.service.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGovServiceUsers<
  TData = Extract<
    Awaited<ReturnType<typeof client.gov.service.users.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.service.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.gov.service.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGovServiceUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gov.service.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGovServiceUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGovServiceUsers<
  TData = Extract<
    Awaited<ReturnType<typeof client.gov.service.users.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.service.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.gov.service.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGovServiceUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gov.service.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGovServiceUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGovServiceUsersUserIdQueryKey(
  params: Parameters<typeof client.gov.service.users>[0],
) {
  return ['gov', '/gov/service/users/{userId}', params] as const
}

export function getGovServiceUsersUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gov.service.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gov.service.users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gov.service.users>[0],
  options?: Parameters<ReturnType<typeof client.gov.service.users>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.gov.service.users>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGovServiceUsersUserIdQueryKey>
  >({
    queryKey: getGovServiceUsersUserIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gov.service
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGovServiceUsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gov.service.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gov.service.users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gov.service.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.gov.service.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovServiceUsersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.gov.service.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGovServiceUsersUserIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGovServiceUsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gov.service.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gov.service.users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gov.service.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.gov.service.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGovServiceUsersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.gov.service.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGovServiceUsersUserIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGovTxQueryKey(options: Parameters<typeof client.gov.tx.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gov', '/gov/tx', keyArgs] as const
}

export function getGovTxQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.gov.tx.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.tx.get>>['error'], null>,
>(options: Parameters<typeof client.gov.tx.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.gov.tx.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGovTxQueryKey>
  >({
    queryKey: getGovTxQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gov.tx.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGovTx<
  TData = Extract<Awaited<ReturnType<typeof client.gov.tx.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.tx.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.gov.tx.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGovTxQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.gov.tx.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getGovTxQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGovTx<
  TData = Extract<Awaited<ReturnType<typeof client.gov.tx.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.tx.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.gov.tx.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGovTxQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.gov.tx.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getGovTxQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
