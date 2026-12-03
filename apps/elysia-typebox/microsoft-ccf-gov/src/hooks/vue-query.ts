import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getGovKey() {
  return ['gov'] as const
}

export function getGovApiQueryKey() {
  return ['gov', '/gov/api'] as const
}

export function getGovApiQueryOptions(options?: Parameters<typeof client.gov.api.get>[0]) {
  return {
    queryKey: getGovApiQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gov.api.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGovApi<
  TData = Extract<Awaited<ReturnType<typeof client.gov.api.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.api.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.gov.api.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.gov.api.get>>, { error: null }>['data'],
          ReturnType<typeof getGovApiQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gov.api.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGovApiQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gov.api.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGovCommitQueryKey(options?: Parameters<typeof client.gov.commit.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gov', '/gov/commit', keyArgs] as const
}

export function getGovCommitQueryOptions(options?: Parameters<typeof client.gov.commit.get>[0]) {
  return {
    queryKey: getGovCommitQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gov.commit.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGovCommit<
  TData = Extract<Awaited<ReturnType<typeof client.gov.commit.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.commit.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.gov.commit.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.gov.commit.get>>, { error: null }>['data'],
          ReturnType<typeof getGovCommitQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gov.commit.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGovCommitQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gov.commit.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGovMembersProposalsQueryKey() {
  return ['gov', '/gov/members/proposals'] as const
}

export function getGovMembersProposalsQueryOptions(
  options?: Parameters<typeof client.gov.members.proposals.get>[0],
) {
  return {
    queryKey: getGovMembersProposalsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gov.members.proposals.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.gov.members.proposals.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.gov.members.proposals.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGovMembersProposalsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gov.members.proposals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGovMembersProposalsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gov.members.proposals.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGovMembersProposalsProposalIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.gov.members.proposals>[0]>,
) {
  return ['gov', '/gov/members/proposals/{proposalId}', toValue(params)] as const
}

export function getGovMembersProposalsProposalIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.gov.members.proposals>[0]>,
  options?: Parameters<ReturnType<typeof client.gov.members.proposals>['get']>[0],
) {
  return {
    queryKey: computed(() => getGovMembersProposalsProposalIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gov.members
        .proposals(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.gov.members.proposals>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gov.members.proposals>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gov.members.proposals>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGovMembersProposalsProposalIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getGovMembersProposalsProposalIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gov.members
          .proposals(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGovMembersProposalsProposalIdActionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.gov.members.proposals>[0]>,
) {
  return ['gov', '/gov/members/proposals/{proposalId}/actions', toValue(params)] as const
}

export function getGovMembersProposalsProposalIdActionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.gov.members.proposals>[0]>,
  options?: Parameters<ReturnType<typeof client.gov.members.proposals>['actions']['get']>[0],
) {
  return {
    queryKey: computed(() => getGovMembersProposalsProposalIdActionsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gov.members
        .proposals(toValue(params))
        .actions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.gov.members.proposals>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gov.members.proposals>['actions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gov.members.proposals>['actions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGovMembersProposalsProposalIdActionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getGovMembersProposalsProposalIdActionsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gov.members
          .proposals(toValue(params))
          .actions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGovMembersProposalsProposalIdBallotsMemberIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.gov.members.proposals>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.gov.members.proposals>['ballots']>[0]
  >,
) {
  return [
    'gov',
    '/gov/members/proposals/{proposalId}/ballots/{memberId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getGovMembersProposalsProposalIdBallotsMemberIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.gov.members.proposals>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.gov.members.proposals>['ballots']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.gov.members.proposals>['ballots']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getGovMembersProposalsProposalIdBallotsMemberIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gov.members
        .proposals(toValue(params))
        .ballots(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.gov.members.proposals>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.gov.members.proposals>['ballots']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.gov.members.proposals>['ballots']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGovMembersProposalsProposalIdBallotsMemberIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getGovMembersProposalsProposalIdBallotsMemberIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gov.members
          .proposals(toValue(params))
          .ballots(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.gov.members)['state-digests']>[0]>,
) {
  return ['gov', '/gov/members/state-digests/{memberId}', toValue(params)] as const
}

export function getGovMembersStateDigestsMemberIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.gov.members)['state-digests']>[0]>,
  options?: Parameters<ReturnType<(typeof client.gov.members)['state-digests']>['get']>[0],
) {
  return {
    queryKey: computed(() => getGovMembersStateDigestsMemberIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gov.members['state-digests'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.gov.members)['state-digests']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.gov.members)['state-digests']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.gov.members)['state-digests']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGovMembersStateDigestsMemberIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getGovMembersStateDigestsMemberIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gov.members['state-digests'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGovReceiptQueryKey(options: Parameters<typeof client.gov.receipt.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gov', '/gov/receipt', keyArgs] as const
}

export function getGovReceiptQueryOptions(options: Parameters<typeof client.gov.receipt.get>[0]) {
  return {
    queryKey: getGovReceiptQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gov.receipt.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGovReceipt<
  TData = Extract<Awaited<ReturnType<typeof client.gov.receipt.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.receipt.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.gov.receipt.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.gov.receipt.get>>, { error: null }>['data'],
          ReturnType<typeof getGovReceiptQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.gov.receipt.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGovReceiptQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gov.receipt.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGovReceiptCoseQueryKey(
  options: Parameters<typeof client.gov.receipt.cose.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gov', '/gov/receipt/cose', keyArgs] as const
}

export function getGovReceiptCoseQueryOptions(
  options: Parameters<typeof client.gov.receipt.cose.get>[0],
) {
  return {
    queryKey: getGovReceiptCoseQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gov.receipt.cose.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGovReceiptCose<
  TData = Extract<Awaited<ReturnType<typeof client.gov.receipt.cose.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.receipt.cose.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.gov.receipt.cose.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.gov.receipt.cose.get>>, { error: null }>['data'],
          ReturnType<typeof getGovReceiptCoseQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.gov.receipt.cose.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGovReceiptCoseQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gov.receipt.cose.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGovRecoveryEncryptedSharesMemberIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.gov.recovery)['encrypted-shares']>[0]>,
) {
  return ['gov', '/gov/recovery/encrypted-shares/{memberId}', toValue(params)] as const
}

export function getGovRecoveryEncryptedSharesMemberIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.gov.recovery)['encrypted-shares']>[0]>,
  options?: Parameters<ReturnType<(typeof client.gov.recovery)['encrypted-shares']>['get']>[0],
) {
  return {
    queryKey: computed(() => getGovRecoveryEncryptedSharesMemberIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gov.recovery['encrypted-shares'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.gov.recovery)['encrypted-shares']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.gov.recovery)['encrypted-shares']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.gov.recovery)['encrypted-shares']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGovRecoveryEncryptedSharesMemberIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getGovRecoveryEncryptedSharesMemberIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gov.recovery['encrypted-shares'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGovServiceConstitutionQueryKey() {
  return ['gov', '/gov/service/constitution'] as const
}

export function getGovServiceConstitutionQueryOptions(
  options?: Parameters<typeof client.gov.service.constitution.get>[0],
) {
  return {
    queryKey: getGovServiceConstitutionQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gov.service.constitution.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.gov.service.constitution.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.gov.service.constitution.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGovServiceConstitutionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gov.service.constitution.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGovServiceConstitutionQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gov.service.constitution.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGovServiceInfoQueryKey() {
  return ['gov', '/gov/service/info'] as const
}

export function getGovServiceInfoQueryOptions(
  options?: Parameters<typeof client.gov.service.info.get>[0],
) {
  return {
    queryKey: getGovServiceInfoQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gov.service.info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGovServiceInfo<
  TData = Extract<Awaited<ReturnType<typeof client.gov.service.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.service.info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.gov.service.info.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.gov.service.info.get>>, { error: null }>['data'],
          ReturnType<typeof getGovServiceInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gov.service.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGovServiceInfoQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gov.service.info.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGovServiceJavascriptAppQueryKey(
  options?: Parameters<(typeof client.gov.service)['javascript-app']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gov', '/gov/service/javascript-app', keyArgs] as const
}

export function getGovServiceJavascriptAppQueryOptions(
  options?: Parameters<(typeof client.gov.service)['javascript-app']['get']>[0],
) {
  return {
    queryKey: getGovServiceJavascriptAppQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gov.service['javascript-app'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.gov.service)['javascript-app']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.gov.service)['javascript-app']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGovServiceJavascriptAppQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.gov.service)['javascript-app']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGovServiceJavascriptAppQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gov.service['javascript-app'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGovServiceJavascriptModulesQueryKey() {
  return ['gov', '/gov/service/javascript-modules'] as const
}

export function getGovServiceJavascriptModulesQueryOptions(
  options?: Parameters<(typeof client.gov.service)['javascript-modules']['get']>[0],
) {
  return {
    queryKey: getGovServiceJavascriptModulesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gov.service['javascript-modules'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.gov.service)['javascript-modules']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.gov.service)['javascript-modules']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGovServiceJavascriptModulesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getGovServiceJavascriptModulesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gov.service['javascript-modules'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGovServiceJavascriptModulesModuleNameQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.gov.service)['javascript-modules']>[0]>,
) {
  return ['gov', '/gov/service/javascript-modules/{moduleName}', toValue(params)] as const
}

export function getGovServiceJavascriptModulesModuleNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.gov.service)['javascript-modules']>[0]>,
  options?: Parameters<ReturnType<(typeof client.gov.service)['javascript-modules']>['get']>[0],
) {
  return {
    queryKey: computed(() => getGovServiceJavascriptModulesModuleNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gov.service['javascript-modules'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.gov.service)['javascript-modules']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.gov.service)['javascript-modules']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.gov.service)['javascript-modules']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGovServiceJavascriptModulesModuleNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getGovServiceJavascriptModulesModuleNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gov.service['javascript-modules'](toValue(params)).get(
          { ...clientOptions, fetch: { ...clientOptions?.fetch, signal } },
        )
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGovServiceJoinPolicyQueryKey() {
  return ['gov', '/gov/service/join-policy'] as const
}

export function getGovServiceJoinPolicyQueryOptions(
  options?: Parameters<(typeof client.gov.service)['join-policy']['get']>[0],
) {
  return {
    queryKey: getGovServiceJoinPolicyQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gov.service['join-policy'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.gov.service)['join-policy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.gov.service)['join-policy']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGovServiceJoinPolicyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.gov.service)['join-policy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGovServiceJoinPolicyQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gov.service['join-policy'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGovServiceJwkQueryKey() {
  return ['gov', '/gov/service/jwk'] as const
}

export function getGovServiceJwkQueryOptions(
  options?: Parameters<typeof client.gov.service.jwk.get>[0],
) {
  return {
    queryKey: getGovServiceJwkQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gov.service.jwk.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGovServiceJwk<
  TData = Extract<Awaited<ReturnType<typeof client.gov.service.jwk.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.service.jwk.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.gov.service.jwk.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.gov.service.jwk.get>>, { error: null }>['data'],
          ReturnType<typeof getGovServiceJwkQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gov.service.jwk.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGovServiceJwkQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gov.service.jwk.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGovServiceMembersQueryKey() {
  return ['gov', '/gov/service/members'] as const
}

export function getGovServiceMembersQueryOptions(
  options?: Parameters<typeof client.gov.service.members.get>[0],
) {
  return {
    queryKey: getGovServiceMembersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gov.service.members.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.gov.service.members.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.gov.service.members.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGovServiceMembersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gov.service.members.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGovServiceMembersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gov.service.members.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGovServiceMembersMemberIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.gov.service.members>[0]>,
) {
  return ['gov', '/gov/service/members/{memberId}', toValue(params)] as const
}

export function getGovServiceMembersMemberIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.gov.service.members>[0]>,
  options?: Parameters<ReturnType<typeof client.gov.service.members>['get']>[0],
) {
  return {
    queryKey: computed(() => getGovServiceMembersMemberIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gov.service
        .members(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.gov.service.members>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gov.service.members>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gov.service.members>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGovServiceMembersMemberIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getGovServiceMembersMemberIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gov.service
          .members(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGovServiceNodesQueryKey() {
  return ['gov', '/gov/service/nodes'] as const
}

export function getGovServiceNodesQueryOptions(
  options?: Parameters<typeof client.gov.service.nodes.get>[0],
) {
  return {
    queryKey: getGovServiceNodesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gov.service.nodes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.gov.service.nodes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.gov.service.nodes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGovServiceNodesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gov.service.nodes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGovServiceNodesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gov.service.nodes.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGovServiceNodesNodeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.gov.service.nodes>[0]>,
) {
  return ['gov', '/gov/service/nodes/{nodeId}', toValue(params)] as const
}

export function getGovServiceNodesNodeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.gov.service.nodes>[0]>,
  options?: Parameters<ReturnType<typeof client.gov.service.nodes>['get']>[0],
) {
  return {
    queryKey: computed(() => getGovServiceNodesNodeIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gov.service
        .nodes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.gov.service.nodes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gov.service.nodes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gov.service.nodes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGovServiceNodesNodeIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getGovServiceNodesNodeIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gov.service
          .nodes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGovServiceTransactionsCommitQueryKey() {
  return ['gov', '/gov/service/transactions/commit'] as const
}

export function getGovServiceTransactionsCommitQueryOptions(
  options?: Parameters<typeof client.gov.service.transactions.commit.get>[0],
) {
  return {
    queryKey: getGovServiceTransactionsCommitQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gov.service.transactions.commit.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.gov.service.transactions.commit.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.gov.service.transactions.commit.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGovServiceTransactionsCommitQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getGovServiceTransactionsCommitQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gov.service.transactions.commit.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGovServiceTransactionsTransactionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.gov.service.transactions>[0]>,
) {
  return ['gov', '/gov/service/transactions/{transactionId}', toValue(params)] as const
}

export function getGovServiceTransactionsTransactionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.gov.service.transactions>[0]>,
  options?: Parameters<ReturnType<typeof client.gov.service.transactions>['get']>[0],
) {
  return {
    queryKey: computed(() => getGovServiceTransactionsTransactionIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gov.service
        .transactions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.gov.service.transactions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gov.service.transactions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gov.service.transactions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGovServiceTransactionsTransactionIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getGovServiceTransactionsTransactionIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gov.service
          .transactions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGovServiceUsersQueryKey() {
  return ['gov', '/gov/service/users'] as const
}

export function getGovServiceUsersQueryOptions(
  options?: Parameters<typeof client.gov.service.users.get>[0],
) {
  return {
    queryKey: getGovServiceUsersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gov.service.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.gov.service.users.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.gov.service.users.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGovServiceUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gov.service.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGovServiceUsersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gov.service.users.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGovServiceUsersUserIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.gov.service.users>[0]>,
) {
  return ['gov', '/gov/service/users/{userId}', toValue(params)] as const
}

export function getGovServiceUsersUserIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.gov.service.users>[0]>,
  options?: Parameters<ReturnType<typeof client.gov.service.users>['get']>[0],
) {
  return {
    queryKey: computed(() => getGovServiceUsersUserIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gov.service
        .users(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.gov.service.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gov.service.users>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gov.service.users>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGovServiceUsersUserIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getGovServiceUsersUserIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gov.service
          .users(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGovTxQueryKey(options: Parameters<typeof client.gov.tx.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gov', '/gov/tx', keyArgs] as const
}

export function getGovTxQueryOptions(options: Parameters<typeof client.gov.tx.get>[0]) {
  return {
    queryKey: getGovTxQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gov.tx.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGovTx<
  TData = Extract<Awaited<ReturnType<typeof client.gov.tx.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gov.tx.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.gov.tx.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.gov.tx.get>>, { error: null }>['data'],
          ReturnType<typeof getGovTxQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.gov.tx.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGovTxQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gov.tx.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
